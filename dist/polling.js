import { readJson } from "./json-response.js";
import { apiRequest } from "./api.js";
import { polling } from "./generated/polling.js";
import { settingNames } from "./templates.js";
function serviceOf(source) {
    if (typeof source === "string") {
        return Object.hasOwn(polling, source) ? polling[source] : undefined;
    }
    const { api, poll: polls } = source.reference.surfaces;
    if (polls === undefined)
        return undefined;
    const names = settingNames(api?.base_url ?? "");
    return { polls, settings: source.reference.settings?.filter(({ id }) => names.has(id)) ?? [] };
}
export function pollSetups(source) {
    const service = serviceOf(source);
    if (service === undefined)
        return [];
    const settings = service.settings ?? [];
    return service.polls.map(({ id, summary, credential, inputs = [] }) => ({
        id, summary, credential, inputs, settings,
    }));
}
function definition(source, id) {
    const poll = serviceOf(source)?.polls.find(entry => entry.id === id);
    if (poll === undefined)
        throw new Error("Unknown catalog poll.");
    return poll;
}
function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isWindow(value) {
    return isRecord(value) && typeof value.at === "number" && Number.isSafeInteger(value.at) && value.at >= 0 &&
        Array.isArray(value.seen) && value.seen.every(id => typeof id === "string" && id.length > 0 && id.length <= 256);
}
function decode(cursor, nowMs, precision) {
    if (cursor === null) {
        if (!Number.isSafeInteger(nowMs) || nowMs < 0 || !Number.isFinite(new Date(nowMs).getTime())) {
            throw new Error("Invalid poll time.");
        }
        const initial = { at: Math.floor(nowMs / precision) * precision, seen: [] };
        return { baseline: initial, latest: initial, page: 1 };
    }
    let value;
    try {
        if (cursor.length > 131_072)
            throw new Error();
        value = JSON.parse(cursor);
    }
    catch {
        throw new Error("Invalid poll cursor.");
    }
    if (!isRecord(value) || !isWindow(value.baseline) || !isWindow(value.latest) ||
        value.latest.at < value.baseline.at || typeof value.page !== "number" ||
        !Number.isSafeInteger(value.page) || value.page < 1)
        throw new Error("Invalid poll cursor.");
    return { baseline: value.baseline, latest: value.latest, page: value.page };
}
function field(value, name) {
    if (name === "")
        return value;
    if (!isRecord(value))
        return undefined;
    let current = value;
    for (const part of name.split(".")) {
        if (!isRecord(current) || !Object.hasOwn(current, part))
            return undefined;
        current = current[part];
    }
    return current;
}
function itemOf(value, poll) {
    const identity = field(value, poll.item_id);
    const timestamp = field(value, poll.occurred_at.value);
    const id = typeof identity === "string" ? identity
        : typeof identity === "number" && Number.isSafeInteger(identity) ? String(identity) : "";
    const time = typeof timestamp === "string" && poll.occurred_at.unit === "iso" &&
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/u.test(timestamp)
        ? Date.parse(timestamp)
        : typeof timestamp === "number" && poll.occurred_at.unit !== "iso"
            ? timestamp * (poll.occurred_at.unit === "s" ? 1000 : 1) : NaN;
    if (id === "" || id.length > 256 || !Number.isSafeInteger(time) || time < 0 ||
        !Number.isFinite(new Date(time).getTime()))
        throw new Error("Invalid catalog poll item.");
    return { time, item: { id, occurredAt: new Date(time).toISOString(), payload: value } };
}
function nextPage(headers, parameter, current) {
    const links = headers.get("link");
    const next = links?.match(/<([^>]+)>\s*;\s*rel="?next"?(?:\s*(?:;|,)|$)/iu)?.[1];
    if (next === undefined)
        return null;
    const raw = URL.parse(next)?.searchParams.get(parameter);
    const page = Number(raw);
    if (typeof raw !== "string" || !/^\d{1,8}$/u.test(raw) || page !== current + 1) {
        throw new Error("Invalid catalog poll page.");
    }
    return page;
}
function pageSize(poll, limit) {
    if (limit === undefined)
        return undefined;
    const parameter = poll.page_size_parameter;
    const defaultSize = parameter === undefined ? undefined : poll.query?.[parameter];
    if (parameter === undefined || typeof defaultSize !== "number" || !Number.isSafeInteger(defaultSize) ||
        defaultSize < 1 || defaultSize > 100 || parameter === poll.cursor.parameter || parameter === poll.cursor.page_parameter ||
        !Number.isSafeInteger(limit) || limit < 1 || limit > 100)
        throw new Error("Invalid catalog poll page size.");
    return { parameter, value: Math.min(defaultSize, limit) };
}
export function pollRequest(source, id, options) {
    const poll = definition(source, id);
    const size = pageSize(poll, options.maxPageSize);
    const cursor = decode(options.cursor, options.nowMs ?? Date.now(), poll.cursor.precision_ms);
    const [method, path] = poll.request.split(" ");
    if (method !== "GET" || path === undefined)
        throw new Error("Invalid catalog poll request.");
    const target = path.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/gu, (_, name) => {
        const rule = poll.inputs?.find(input => input.id === name);
        const value = options.inputs?.[name];
        if (rule === undefined || typeof value !== "string" || value === "" ||
            (rule.pattern !== undefined && !new RegExp(rule.pattern, "u").test(value)))
            throw new Error(`Invalid poll input: ${name}`);
        return encodeURIComponent(value);
    });
    const after = new Date(Math.max(0, cursor.baseline.at - poll.cursor.precision_ms));
    const watermark = poll.cursor.precision_ms >= 1000 ? after.toISOString().replace(/\.\d{3}Z$/u, "Z") : after.toISOString();
    return apiRequest(source, {
        method, path: target,
        query: {
            ...poll.query,
            ...(size === undefined ? {} : { [size.parameter]: size.value }),
            [poll.cursor.parameter]: watermark,
            ...(cursor.page > 1 ? { [poll.cursor.page_parameter]: cursor.page } : {}),
        },
    }, options.settings);
}
export function readPollPage(source, id, payload, headers, options) {
    const poll = definition(source, id);
    const current = decode(options.cursor, options.nowMs ?? Date.now(), poll.cursor.precision_ms);
    const page = field(payload, poll.items);
    if (!Array.isArray(page) || page.length > (pageSize(poll, options.maxPageSize)?.value ?? 100)) {
        throw new Error("Invalid catalog poll page.");
    }
    const items = [];
    let latestAt = current.latest.at;
    let seen = new Set(current.latest.seen);
    let previousTime = 0;
    for (const value of page) {
        const { time, item } = itemOf(value, poll);
        if (time < previousTime)
            throw new Error("Catalog poll items arrived out of order.");
        previousTime = time;
        const seenAt = time === latestAt && seen.has(item.id);
        if (options.cursor !== null && time >= current.latest.at && !seenAt &&
            !items.some(row => row.id === item.id && row.occurredAt === item.occurredAt))
            items.push(item);
        if (options.cursor === null && time !== latestAt)
            continue;
        if (time > latestAt) {
            latestAt = time;
            seen = new Set();
        }
        if (time === latestAt)
            seen.add(item.id);
    }
    const latest = { at: latestAt, seen: [...seen].sort() };
    const next = options.cursor === null ? null : nextPage(headers, poll.cursor.page_parameter, current.page);
    const cursor = JSON.stringify({ baseline: next === null ? latest : current.baseline, latest, page: next ?? 1 });
    if (cursor.length > 131_072)
        throw new Error("Catalog poll cursor is too large.");
    return { items, cursor };
}
export async function readPoll(source, id, response, options) {
    if (!response.ok || response.redirected) {
        await response.body?.cancel().catch(() => undefined);
        throw new Error("Invalid catalog poll response.");
    }
    const payload = await readJson(response, 512 * 1024);
    return readPollPage(source, id, payload, response.headers, options);
}
