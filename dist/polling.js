import { readJson } from "./json-response.js";
import { apiRequest } from "./api.js";
import { polling } from "./generated/polling.js";
import { settingNames } from "./templates.js";
const OPAQUE_TOKEN_LIMIT = 2048;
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
function validTime(value) {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 &&
        Number.isFinite(new Date(value).getTime());
}
function decode(cursor, nowMs, precision) {
    if (cursor === null) {
        if (!validTime(nowMs))
            throw new Error("Invalid poll time.");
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
function validOpaqueToken(value) {
    return typeof value === "string" && value.length <= OPAQUE_TOKEN_LIMIT && /^[!-~]+$/u.test(value);
}
function decodeOpaque(cursor, nowMs) {
    if (cursor === null) {
        if (!validTime(nowMs))
            throw new Error("Invalid poll time.");
        return { activation: nowMs, token: null };
    }
    let value;
    try {
        if (cursor.length > OPAQUE_TOKEN_LIMIT * 2 + 64)
            throw new Error();
        value = JSON.parse(cursor);
    }
    catch {
        throw new Error("Invalid poll cursor.");
    }
    if (!isRecord(value) || !validTime(value.activation) || (value.token !== null && !validOpaqueToken(value.token))) {
        throw new Error("Invalid poll cursor.");
    }
    return { activation: value.activation, token: value.token };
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
    if (id === "" || id.length > 256 || !validTime(time))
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
    const position = poll.cursor;
    const pageParameter = position.kind === "opaque" ? position.initial_parameter : position.page_parameter;
    if (parameter === undefined || typeof defaultSize !== "number" || !Number.isSafeInteger(defaultSize) ||
        defaultSize < 1 || defaultSize > 100 || parameter === position.parameter || parameter === pageParameter ||
        !Number.isSafeInteger(limit) || limit < 1 || limit > 100)
        throw new Error("Invalid catalog poll page size.");
    return { parameter, value: Math.min(defaultSize, limit) };
}
function positionQuery(poll, options) {
    const position = poll.cursor;
    const nowMs = options.nowMs ?? Date.now();
    if (position.kind === "opaque") {
        const { initial_parameter: initial, parameter, initial_delay_seconds: delay } = position;
        if (parameter === initial || Object.hasOwn(poll.query ?? {}, initial) || Object.hasOwn(poll.query ?? {}, parameter)) {
            throw new Error("Invalid catalog poll cursor query.");
        }
        const { activation, token } = decodeOpaque(options.cursor, nowMs);
        return token === null ? { [initial]: Math.max(0, Math.floor(activation / 1000) - delay) } : { [parameter]: token };
    }
    const cursor = decode(options.cursor, nowMs, position.precision_ms);
    const after = new Date(Math.max(0, cursor.baseline.at - position.precision_ms));
    const watermark = position.precision_ms >= 1000 ? after.toISOString().replace(/\.\d{3}Z$/u, "Z") : after.toISOString();
    return {
        [position.parameter]: watermark,
        ...(cursor.page > 1 ? { [position.page_parameter]: cursor.page } : {}),
    };
}
export function pollRequest(source, id, options) {
    const poll = definition(source, id);
    const size = pageSize(poll, options.maxPageSize);
    const query = positionQuery(poll, options);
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
    return apiRequest(source, {
        method, path: target,
        query: {
            ...poll.query,
            ...(size === undefined ? {} : { [size.parameter]: size.value }),
            ...query,
        },
    }, options.settings);
}
function readOpaquePage(poll, position, payload, page, options) {
    const { activation, token } = decodeOpaque(options.cursor, options.nowMs ?? Date.now());
    const end = field(payload, position.end_field);
    if (typeof end !== "boolean")
        throw new Error("Invalid catalog poll page.");
    const next = field(payload, position.token_field);
    if (next != null && !validOpaqueToken(next))
        throw new Error("Invalid catalog poll cursor.");
    const items = [];
    for (const value of page) {
        const { time, item } = itemOf(value, poll);
        if (time > activation && !items.some(row => row.id === item.id && row.occurredAt === item.occurredAt))
            items.push(item);
    }
    if ((next == null || next === token) && (!end || items.length > 0)) {
        throw new Error("Catalog poll cursor did not advance.");
    }
    if (options.cursor === null && items.length > 0) {
        return { items: [], cursor: JSON.stringify({ activation, token }) };
    }
    return { items, cursor: JSON.stringify({ activation, token: next ?? token }) };
}
export function readPollPage(source, id, payload, headers, options) {
    const poll = definition(source, id);
    const page = field(payload, poll.items);
    if (!Array.isArray(page) || page.length > (pageSize(poll, options.maxPageSize)?.value ?? 100)) {
        throw new Error("Invalid catalog poll page.");
    }
    if (poll.cursor.kind === "opaque")
        return readOpaquePage(poll, poll.cursor, payload, page, options);
    const current = decode(options.cursor, options.nowMs ?? Date.now(), poll.cursor.precision_ms);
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
