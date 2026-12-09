import { webhooks } from "./generated/webhooks.js";
import { decodeStandardSigningSecret, encodeBase64, signHmacSha256, signedBytes, standardSignatureLimit, verifyStandardDelivery } from "./signatures.js";
import { webhookPlan } from "./webhook-plan.js";
import { hmacKeyBytes, isHmacType, sortedFormSignedContent, verifyHmac } from "./webhook-hmac.js";
import { verifyEd25519 } from "./webhook-ed25519.js";
import { verifySharedToken, verifyToken } from "./webhook-token.js";
import { verifyJwt } from "./webhook-jwt.js";
import { bodyValue, digestWebhookBody, isOpaqueId, isPositiveInt64, isRecord, nonempty, normalizedUuid, parsePayload, positiveInt64Value, readValue, renderValue } from "./webhook-values.js";
export { webhookExceptions } from "./webhook-exceptions.js";
export { webhooks };
const unclaimed = Object.freeze({ event: null, id: null });
const encoder = new TextEncoder();
function getWebhook(source) {
    if (typeof source === "string") {
        return Object.hasOwn(webhooks, source) ? webhooks[source] : undefined;
    }
    try {
        return webhookPlan(source.id, source) ?? undefined;
    }
    catch {
        return undefined;
    }
}
function boundWebhookPoll(plan, binding) {
    if (!isOpaqueId(binding.id))
        return null;
    const entries = [];
    for (const rule of plan.inputs) {
        const { input, pattern } = rule;
        const value = "fromReceipt" in rule && rule.fromReceipt ? binding.id :
            Object.hasOwn(binding.inputs, input) ? binding.inputs[input] : undefined;
        if (typeof value !== "string" || !isOpaqueId(value) || (pattern !== undefined && !new RegExp(pattern, "u").test(value))) {
            return null;
        }
        entries.push([input, value]);
    }
    return { poll: plan.poll, inputs: Object.fromEntries(entries) };
}
/** Resolve the poll from an existing managed registration, using only saved registration values. */
export function webhookPoll(source, binding) {
    const plan = getWebhook(source)?.notificationPoll;
    return plan === undefined ? null : boundWebhookPoll(plan, binding);
}
/** The event name exposed to authors for this managed notification's payload stream. */
export function webhookPollEvent(source) {
    return getWebhook(source)?.notificationPoll?.event ?? null;
}
/** The maximum time to keep checking an idle feed after an authenticated wake. */
export function webhookPollCatchUpSeconds(source) {
    const plan = getWebhook(source)?.notificationPoll;
    return plan?.registrationToken === true ? plan.catchUpSeconds ?? null : null;
}
/** Authenticate a wake for the saved registration. Only the poll supplies delivery data. */
export async function verifyWebhookPoll(source, request, secrets, binding, options = {}) {
    const definition = getWebhook(source);
    const plan = definition?.notificationPoll;
    if (plan === undefined)
        return null;
    const prepared = boundWebhookPoll(plan, binding);
    if (prepared === null)
        return null;
    if (plan.registrationToken === true) {
        const token = definition?.sharedToken;
        if (token === undefined)
            return null;
        const proof = await withSecrets(secrets, key => verifySharedToken(token, request.headers, {}, key));
        return typeof proof === "string" ? null : prepared;
    }
    const proof = await verifyWebhook(source, request, secrets, options);
    return proof.ok && proof.proof === "signature" &&
        plan.inputs.every(({ input, field }) => bodyValue(proof.payload, field) === prepared.inputs[input]) ? prepared : null;
}
const standardHeaders = ["webhook-id", "webhook-timestamp", "webhook-signature"];
const headersIn = (template) => Array.from(template?.matchAll(/\{header\.([a-z0-9_-]+)\}/giu) ?? [], match => match[1]);
function verificationHeaders(definition) {
    const names = definition.verify.flatMap(spec => spec.type === "standard_webhooks"
        ? standardHeaders : [spec.header, ...headersIn(spec.signed_content), ...headersIn(spec.timestamp?.value)]);
    const tokenHeader = definition.jwt?.header ?? definition.sharedToken?.header;
    if (tokenHeader !== undefined)
        names.push(tokenHeader);
    return names;
}
export function webhookHeaders(source) {
    if (source === "webhook")
        return [...standardHeaders];
    const definition = getWebhook(source);
    if (definition === undefined)
        return [];
    return [...new Set([
            ...verificationHeaders(definition), ...Object.values(definition.fields).flatMap(headersIn),
        ].map(name => name.toLowerCase()))];
}
/** Describe where the host can fetch the verifier's signing keys and how long to keep them. */
export function webhookKeysUrl(source) {
    const plan = getWebhook(source)?.jwt;
    return plan === undefined ? null : { url: plan.url, maxAgeSeconds: plan.maxAgeSeconds };
}
export const allWebhookHeaders = Object.freeze([...new Set(["webhook", ...Object.keys(webhooks)].flatMap(webhookHeaders))]);
export function setupSteps(source, { url }) {
    return getWebhook(source)?.instructions?.map(step => step.replaceAll("{events_url}", () => url)) ?? [];
}
function captureValue(field, data) {
    if (!isRecord(data) || Object.keys(data).length !== 1 || !Object.hasOwn(data, field))
        return null;
    const token = data[field];
    return typeof token === "string" && /^[A-Za-z0-9_-]{20,512}$/u.test(token) ? token : null;
}
export async function webhookHandshake(source, request, secrets = [], options = {}) {
    const plan = getWebhook(source)?.handshake;
    if (plan === undefined)
        return null;
    if (plan.kind === "head") {
        return request.method === "HEAD" && request.body.byteLength === 0
            ? { respond: { status: 200, headers: {}, body: "" } }
            : null;
    }
    if (plan.kind === "query") {
        const { query } = request;
        if (request.method !== "GET" || query === undefined || request.body.byteLength !== 0)
            return null;
        const read = (name) => {
            const values = query.getAll(name);
            return values.length === 1 ? values[0] : null;
        };
        const challenge = read(plan.field);
        if (challenge === null || !/^[!-~]{1,512}$/u.test(challenge) ||
            Object.entries(plan.values).some(([field, expected]) => read(field) !== expected))
            return null;
        const proof = await verifyToken(read(plan.token), options.challengeToken ?? "", 512);
        return typeof proof === "string" ? null : { respond: { ...plan.response, body: challenge } };
    }
    if (request.method !== "POST")
        return null;
    const payload = parsePayload(request.body);
    if (plan.kind === "capture") {
        if (webhookHeaders(source).some(name => request.headers.has(name)))
            return null;
        const secret = captureValue(plan.field, payload);
        return secret === null ? null : { secret };
    }
    if (!isRecord(payload))
        return null;
    const challenge = plan.field === undefined ? "" :
        nonempty(Object.hasOwn(payload, plan.field) ? payload[plan.field] : undefined);
    if (challenge === null || Object.entries(plan.values).some(([key, expected]) => renderValue(key, field => nonempty(readValue(field, request.headers, payload))) !== expected))
        return null;
    const verified = await verifyWebhook(source, request, secrets, options);
    return verified.ok && verified.proof === "signature" ? { respond: { ...plan.response, body: challenge } } : null;
}
function matchesSecret(definition, secret) {
    const prefixes = definition.secretPrefixes;
    return prefixes !== undefined && /^[!-~]{16,512}$/u.test(secret) &&
        prefixes.some(prefix => secret.startsWith(prefix)) &&
        definition.verify.every(spec => {
            if (spec.secret?.decode === "base64")
                return decodeStandardSigningSecret(secret) !== null;
            if (spec.secret?.decode === "hex" && isHmacType(spec.type))
                return hmacKeyBytes(spec, secret) !== null;
            return true;
        });
}
export function isWebhookEndpointSecret(source, secret) {
    const definition = getWebhook(source);
    return definition !== undefined && matchesSecret(definition, secret);
}
async function authenticateStandard({ body, headers }, key, nowMs, tolerance) {
    return verifyStandardDelivery(body, {
        id: headers.get("webhook-id"),
        timestamp: headers.get("webhook-timestamp"),
        signatures: headers.get("webhook-signature"),
    }, key, nowMs, tolerance);
}
async function authenticateNative(definition, request, secret, timing) {
    const { nowMs } = timing;
    const id = definition.fields.id;
    if (id?.startsWith("{header.") && definition.fieldFormats?.id === "opaque_id") {
        const delivery = renderValue(id, name => nonempty(readValue(name, request.headers, null)));
        if (delivery === null || !isOpaqueId(delivery))
            return "signature";
    }
    let failure = "secret";
    for (const spec of definition.verify) {
        if (spec.type === "standard_webhooks") {
            const key = secret.startsWith("whsec_") ? decodeStandardSigningSecret(secret) : null;
            if (key === null)
                continue;
            const result = await authenticateStandard(request, key, nowMs, typeof spec.tolerance_seconds === "number" ? spec.tolerance_seconds : 300);
            if (result === null)
                return { signature: null };
            if (result === "timestamp")
                return result;
            failure = result;
            continue;
        }
        const result = spec.type === "ed25519"
            ? await verifyEd25519(request.body, request.headers.get(spec.timestampHeader), request.headers.get(spec.header), secret, spec.toleranceSeconds, nowMs, spec)
            : await verifyHmac(spec, request, secret, timing);
        if (typeof result !== "string" || result === "timestamp")
            return result;
        if (result === "signature")
            failure = result;
    }
    return failure;
}
async function withSecrets(secrets, authenticate) {
    let failure = "secret";
    for (const secret of typeof secrets === "string" ? [secrets] : secrets) {
        const result = await authenticate(secret);
        if (typeof result !== "string")
            return result;
        if (result === "timestamp" || (failure === "secret" && result === "signature"))
            failure = result;
    }
    return failure;
}
function formatField(value, format) {
    if (format === "uuid")
        return normalizedUuid(value);
    if (format === "opaque_id" && value !== null && !isOpaqueId(value))
        return null;
    return value;
}
export async function signStandardWebhook({ id, timestampSeconds, payload, secrets }) {
    if (id.trim() !== id || id === "" || /[.\r\n\0]/u.test(id))
        throw new Error("Invalid webhook delivery id.");
    if (!Number.isSafeInteger(timestampSeconds) || timestampSeconds < 0)
        throw new Error("Invalid webhook timestamp.");
    const content = signedBytes(`${id}.${timestampSeconds}.`, typeof payload === "string" ? encoder.encode(payload) : payload);
    const signatures = [];
    for (const secret of typeof secrets === "string" ? [secrets] : secrets) {
        const key = decodeStandardSigningSecret(secret);
        if (key === null)
            throw new Error("Invalid webhook signing secret.");
        signatures.push("v1," + encodeBase64(await signHmacSha256(key, content)));
    }
    const header = signatures.join(" ");
    if (header === "" || header.length > standardSignatureLimit)
        throw new Error("Invalid number of webhook signing secrets.");
    return header;
}
export function generateWebhookSecret() {
    return "whsec_" + encodeBase64(crypto.getRandomValues(new Uint8Array(32)));
}
/** Verify a Standard Webhooks delivery, including its signed opaque id. */
export async function verifyStandardWebhook(request, secrets, { nowMs = Date.now() } = {}) {
    const authenticated = await withSecrets(secrets, async (secret) => {
        const key = decodeStandardSigningSecret(secret);
        if (key === null)
            return "secret";
        return await authenticateStandard(request, key, nowMs, 300) ?? { signature: null };
    });
    if (typeof authenticated === "string")
        return { ok: false, reason: authenticated };
    return {
        ok: true, proof: "signature", id: request.headers.get("webhook-id"), account: null, event: null,
        claimed: unclaimed, payload: parsePayload(request.body),
    };
}
function claimedValue(definition, field, headers, payload) {
    const template = definition.fields[field];
    return template === undefined ? null : renderValue(template, name => {
        const value = readValue(name, headers, payload);
        return typeof value === "number" && Number.isSafeInteger(value) ? String(value) : nonempty(value);
    });
}
function batchItems({ outer, inner }, payload) {
    const entries = outer === "" ? payload : bodyValue(payload, outer);
    if (!Array.isArray(entries) || !entries.every(isRecord))
        return null;
    if (inner === undefined)
        return entries;
    const items = [];
    for (const entry of entries) {
        const children = bodyValue(entry, inner);
        if (!Array.isArray(children) || !children.every(isRecord))
            return null;
        for (const child of children)
            items.push(child);
    }
    return items;
}
function eventFromKeys(payload, keys) {
    const matches = keys?.filter(key => Object.hasOwn(payload, key));
    return matches?.length === 1 ? matches[0] ?? null : null;
}
/** Verify a delivery proof. Only fields covered by the proof are returned as trusted metadata. */
export async function verifyWebhook(source, request, secrets, { nowMs = Date.now(), jwt, ...timing } = {}) {
    if (source === "webhook")
        return verifyStandardWebhook(request, secrets, { nowMs });
    const definition = getWebhook(source);
    if (definition === undefined)
        return { ok: false, reason: "unknown_source" };
    if (definition.jwt !== undefined) {
        const payload = parsePayload(request.body);
        if (!isRecord(payload))
            return { ok: false, reason: "malformed" };
        const failure = await verifyJwt(definition.jwt, request.headers, payload, jwt, nowMs);
        if (failure !== null)
            return { ok: false, reason: failure };
        return {
            ok: true, proof: "jwt", payload, event: null, id: null, account: null,
            claimed: {
                id: claimedValue(definition, "claimedId", request.headers, payload),
                event: claimedValue(definition, "claimedEvent", request.headers, payload)
                    ?? claimedValue(definition, "claimedEventFallback", request.headers, payload),
            },
        };
    }
    const token = definition.sharedToken;
    if (token !== undefined) {
        const payload = parsePayload(request.body);
        if (!isRecord(payload))
            return { ok: false, reason: "malformed" };
        const authenticated = await withSecrets(secrets, secret => verifySharedToken(token, request.headers, payload, secret));
        if (typeof authenticated === "string")
            return { ok: false, reason: authenticated };
        const { bodyField } = token;
        const cleanPayload = bodyField === undefined ? payload :
            Object.fromEntries(Object.entries(payload).filter(([key]) => key !== bodyField));
        return {
            ok: true, proof: "shared_token", payload: cleanPayload, id: null, event: null, account: null,
            claimed: {
                id: claimedValue(definition, "claimedId", request.headers, cleanPayload),
                event: eventFromKeys(cleanPayload, definition.claimedEventKeys)
                    ?? claimedValue(definition, "claimedEvent", request.headers, cleanPayload)
                    ?? claimedValue(definition, "claimedEventFallback", request.headers, cleanPayload),
            },
        };
    }
    const authenticated = await withSecrets(secrets, async (secret) => definition.secretPrefixes !== undefined && !matchesSecret(definition, secret)
        ? "secret"
        : authenticateNative(definition, request, secret, { ...timing, nowMs }));
    if (typeof authenticated === "string")
        return { ok: false, reason: authenticated };
    if (definition.verify[0]?.signed_content === sortedFormSignedContent) {
        // Concatenation without delimiters allows different form fields to produce the same signed string.
        return { ok: true, proof: "signature", payload: null, id: null, event: null, account: null, claimed: unclaimed };
    }
    const formats = definition.fieldFormats;
    const integers = [formats?.account, formats?.id].some(format => format === "positive_int64" || format === "positive_int64_or_string")
        ? new WeakMap() : undefined;
    const payload = parsePayload(request.body, definition.bodyFormats?.includes("form"), integers);
    if (definition.equalFields?.some(([left, right]) => {
        const value = nonempty(readValue(left, request.headers, payload));
        return value === null || value !== readValue(right, request.headers, payload);
    }))
        return { ok: false, reason: "claims" };
    const read = (field, item) => {
        const template = definition.fields[field];
        if (template === undefined)
            return null;
        const format = field === "account" || field === "id" ? definition.fieldFormats?.[field] : undefined;
        const value = renderValue(template, name => {
            const fromItem = name.startsWith("event.");
            const raw = fromItem ? bodyValue(item, name.slice("event.".length)) : readValue(name, request.headers, payload);
            if ((format === "positive_int64" || format === "positive_int64_or_string") && integers !== undefined) {
                if (!fromItem && !name.startsWith("body."))
                    return null;
                if (format === "positive_int64_or_string" && typeof raw === "string" && isPositiveInt64(raw))
                    return raw;
                return positiveInt64Value(integers, fromItem ? item : payload, name.slice(name.indexOf(".") + 1));
            }
            if (format === "positive_integer") {
                return typeof raw === "number" && Number.isSafeInteger(raw) && raw > 0 ? String(raw) : null;
            }
            return nonempty(raw);
        });
        return formatField(value, format);
    };
    const readEvent = (item) => read("event", item) ?? read("eventFallback", item);
    if (definition.batch !== undefined) {
        const items = batchItems(definition.batch, payload);
        if (items === null)
            return { ok: false, reason: "malformed" };
        return {
            ok: true, proof: "signature", payload, event: null, id: null,
            account: read("account"),
            claimed: { event: read("claimedEvent") ?? read("claimedEventFallback"), id: read("claimedId") },
            events: items.map(item => ({
                payload: item,
                id: read("id", item),
                account: read("account", item),
                event: readEvent(item) ?? eventFromKeys(item, definition.signedEventKeys),
            })),
        };
    }
    if (!isRecord(payload))
        return { ok: false, reason: "malformed" };
    const shape = definition.eventShapes?.find(rule => rule.objects.every(field => Object.hasOwn(payload, field) && isRecord(payload[field])) &&
        !rule.absent?.some(field => Object.hasOwn(payload, field)) &&
        Object.entries(rule.when ?? {}).every(([field, choices]) => {
            const value = Object.hasOwn(payload, field) ? payload[field] : undefined;
            return typeof value === "string" && choices.includes(value);
        }));
    const event = shape === undefined ? readEvent() :
        renderValue(shape.value, name => nonempty(readValue(name, request.headers, payload)));
    let id = read("id");
    if (definition.idFromSignature === true)
        id = authenticated.signature;
    else if (definition.idBodyTimestamp !== undefined)
        id = await digestWebhookBody(payload, definition.idBodyTimestamp);
    return {
        ok: true, proof: "signature", payload,
        id,
        account: read("account"),
        event,
        claimed: { event: read("claimedEvent") ?? read("claimedEventFallback"), id: read("claimedId") },
    };
}
/** Describe what verification considers without returning the contents of any request field. */
export async function explain(source, request, secrets, options = {}) {
    const definition = getWebhook(source);
    if (definition === undefined && source !== "webhook") {
        return [{ kind: "result", ok: false, reason: "unknown_source" }];
    }
    const schemes = definition === undefined ? ["standard_webhooks"]
        : definition.jwt !== undefined ? ["jwt"]
            : definition.sharedToken !== undefined ? ["shared_token"]
                : [...new Set(definition.verify.map(spec => spec.type))];
    const names = definition === undefined ? standardHeaders : verificationHeaders(definition);
    const keyFragments = (typeof secrets === "string" ? [secrets] : secrets)
        .filter(secret => secret.length > 0).map(secret => secret.toLowerCase());
    const headers = [...new Set(names.map(name => name.toLowerCase()))]
        .filter(name => keyFragments.every(fragment => !name.includes(fragment)))
        .map(name => ({ name, present: request.headers.has(name) }));
    const verified = await verifyWebhook(source, request, secrets, options);
    return [
        { kind: "scheme", schemes },
        { kind: "inputs", bodyBytes: request.body.byteLength, headers },
        verified.ok ? { kind: "result", ok: true, proof: verified.proof }
            : { kind: "result", ok: false, reason: verified.reason },
    ];
}
