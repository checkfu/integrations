import { apiRequest, checkRequest } from "./api.js";
import { channelAdmission, channelCoordinate, channelInstallation, matchesJsonFields } from "./channel-admission.js";
import { channelFiles } from "./channel-files.js";
import { channels } from "./generated/channels.js";
import { readJson } from "./json-response.js";
import { bodyValue, isRecord, nonempty, readValue, renderValue } from "./webhook-values.js";
import { verifyWebhook } from "./webhooks.js";
function definition(source) {
    if (typeof source !== "string") {
        const channel = source.surfaces?.channel;
        const rules = source.reference.surfaces.channel;
        if (channel?.protocol !== "catalog" || rules === undefined ||
            !Number.isSafeInteger(channel.maxReplyCharacters) || channel.maxReplyCharacters < 1)
            return null;
        return { rules, maxReplyCharacters: channel.maxReplyCharacters };
    }
    const entry = Object.hasOwn(channels, source) ? channels[source] : undefined;
    return entry?.channel.protocol === "catalog" && entry.surface !== undefined
        ? { rules: entry.surface, maxReplyCharacters: entry.channel.maxReplyCharacters } : null;
}
function textValue(value) {
    return typeof value === "number" && Number.isSafeInteger(value) ? String(value) : nonempty(value);
}
function conditionsMatch(conditions, render) {
    return conditions === undefined || Object.entries(conditions).every(([key, value]) => ["string", "number", "boolean"].includes(typeof value) && render(key) === String(value));
}
/** Authenticate the delivery before interpreting the configured message. */
export async function receiveChannel(source, request, secrets, options = {}) {
    const channel = definition(source);
    if (channel === null)
        return null;
    const verified = await verifyWebhook(source, request, secrets, options);
    if (!verified.ok || verified.proof === "jwt")
        return null;
    const event = verified.proof === "signature" ? verified.event : verified.claimed.event;
    const readBody = (name) => name.startsWith("body.") ? bodyValue(verified.payload, name.slice(5)) : undefined;
    const render = (template) => renderValue(template, name => textValue(readBody(name)));
    const account = channel.rules.route !== undefined && verified.proof === "signature" ? render(channel.rules.route) : null;
    const delivery = { proof: verified.proof, ...(account === null ? {} : { account }) };
    if (channel.rules.route !== undefined && account === null)
        return { ...delivery, messages: [] };
    const rule = channel.rules.messages.find(rule => rule.event === event && conditionsMatch(rule.when, render) &&
        !rule.skip_if?.some(template => render(template) !== null));
    if (rule === undefined)
        return { ...delivery, messages: [] };
    const space = render(rule.space);
    const sender = render(rule.sender);
    const id = render(rule.id);
    const text = render(rule.text);
    const thread = rule.thread?.map(render).find(part => part !== null) ?? null;
    if (space === null || sender === null || id === null)
        return { ...delivery, messages: [] };
    const files = verified.proof === "signature" && rule.files !== undefined ? channelFiles(rule.files, verified.payload) : [];
    if (text === null && files.length === 0)
        return { ...delivery, messages: [] };
    const messages = [{ kind: rule.kind, space, thread, id, sender, text: text ?? "",
            ...(files.length === 0 ? {} : { files }) }];
    const admission = verified.proof === "signature" && rule.kind === "direct" && rule.admission !== undefined
        ? channelAdmission(rule.admission, verified.payload, verified.id, {
            account: channel.rules.route === undefined ? null :
                renderValue(channel.rules.route, name => channelCoordinate(readBody(name))),
            space,
            sender,
        })
        : null;
    return { ...delivery, messages, ...(admission === null ? {} : { admission }) };
}
/** Prepare the configured credential check for the channel's reply credential. */
export function channelCredentialCheckRequest(source) {
    const rules = definition(source)?.rules;
    if (rules?.credential_check === undefined)
        return null;
    const { credential } = rules.reply;
    return { credential, request: checkRequest(source, credential) };
}
/** Read the credential identity from the host's direct response to its configured check. */
export async function readChannelCredentialCheck(source, response) {
    const check = definition(source)?.rules.credential_check;
    if (check === undefined || response.status !== 200 || response.redirected) {
        await response.body?.cancel().catch(() => undefined);
        return null;
    }
    const body = await readJson(response, 16 * 1024);
    if (check.required.some(path => channelCoordinate(bodyValue(body, path)) === null))
        return null;
    return channelInstallation(check, body);
}
/** Prepare the bot identity read and a read of the configured private conversation. */
export function channelPrivateConversationChecks(source, space) {
    const rules = definition(source)?.rules;
    const conversation = rules?.private_conversation_check?.conversation;
    if (conversation === undefined || rules === undefined || channelCoordinate(space) === null)
        return null;
    const { credential } = rules.reply;
    return {
        credential,
        identity: checkRequest(source, credential),
        conversation: apiRequest(source, {
            method: "GET", path: conversation.path, query: { [conversation.parameter]: space },
        }),
    };
}
async function readPrivateCoordinate(check, response) {
    if (check === undefined || response.status !== 200 || response.redirected) {
        await response.body?.cancel().catch(() => undefined);
        return null;
    }
    const body = await readJson(response, 16 * 1024);
    if (!isRecord(body) || !matchesJsonFields(body, check.when, false))
        return null;
    return channelCoordinate(textValue(bodyValue(body, check.id)));
}
/** Read the vendor-issued identity bound to the credential. */
export function readChannelPrivateIdentity(source, response) {
    return readPrivateCoordinate(definition(source)?.rules.private_conversation_check?.identity, response);
}
/** Read the address from a successful private conversation check. */
export function readChannelPrivateConversation(source, response) {
    return readPrivateCoordinate(definition(source)?.rules.private_conversation_check?.conversation, response);
}
/** Accept a direct file response. The host decides how many bytes to consume. */
export async function readChannelFile(response) {
    if (response.status === 200 && !response.redirected)
        return response.body;
    await response.body?.cancel().catch(() => undefined);
    return null;
}
/** Split a reply at the channel's length limit, preferring paragraph and line breaks. */
export function splitText(source, text) {
    const discord = source === "discord";
    const limit = discord ? channels.discord.channel.maxReplyCharacters : definition(source)?.maxReplyCharacters;
    if (limit === undefined)
        throw new Error("Unknown catalog channel.");
    const chunks = [];
    let start = 0;
    while (start < text.length) {
        let end = start;
        let characters = 0;
        while (end < text.length && characters < limit) {
            const width = (text.codePointAt(end) ?? 0) > 0xffff ? 2 : 1;
            const units = discord ? width : 1;
            if (characters + units > limit)
                break;
            end += width;
            characters += units;
        }
        if (end === text.length) {
            chunks.push(text.slice(start));
            break;
        }
        if (end - start > 1 && text[end - 1] === "\r" && text[end] === "\n")
            end--;
        const chunk = text.slice(start, end);
        const unix = chunk.lastIndexOf("\n\n");
        const windows = chunk.lastIndexOf("\r\n\r\n");
        const paragraphEnd = Math.max(unix < 0 ? 0 : unix + 2, windows < 0 ? 0 : windows + 4);
        const lineEnd = chunk.lastIndexOf("\n") + 1;
        const boundary = paragraphEnd || lineEnd || chunk.length;
        chunks.push(chunk.slice(0, boundary));
        start += boundary;
    }
    return chunks;
}
function validAddress({ space, thread }) {
    return space !== "" && space.length <= 256 && (thread?.length ?? 0) <= 256;
}
function prepareChannelRequest(source, rule, address, text) {
    const [method, path] = rule.request.split(" ");
    if (method === undefined || path === undefined)
        throw new Error("Invalid channel request definition.");
    const values = {
        "address.space": address.space, "address.thread": address.thread, text,
    };
    const body = Object.fromEntries(Object.entries(rule.body).flatMap(([key, template]) => {
        const value = typeof template === "string"
            ? renderValue(template, name => Object.hasOwn(values, name) ? values[name] ?? null : null)
            : template;
        return value === null ? [] : [[key, value]];
    }));
    return { credential: rule.credential, request: apiRequest(source, { method, path, body }) };
}
/** Prepare a reply and report the credential that the host must attach when sending it. */
export function channelReplyRequest(source, address, text) {
    const channel = definition(source);
    if (channel === null)
        throw new Error("Unknown catalog channel.");
    if (!validAddress(address) || text === "" || text.length > channel.maxReplyCharacters * 2 ||
        [...text].length > channel.maxReplyCharacters)
        throw new Error("Invalid channel reply.");
    return prepareChannelRequest(source, channel.rules.reply, address, text);
}
/** Prepare a typing indication for the authorized conversation when the channel defines one. */
export function channelTypingRequest(source, address) {
    const rule = definition(source)?.rules.typing;
    if (rule === undefined)
        return null;
    if (!validAddress(address))
        throw new Error("Invalid channel typing address.");
    return prepareChannelRequest(source, rule, address, null);
}
async function readChannelReceipt(rule, response) {
    if (rule === undefined || !response.ok || response.redirected) {
        await response.body?.cancel().catch(() => undefined);
        return { ok: false, id: null };
    }
    const payload = await readJson(response, 128 * 1024);
    if (!isRecord(payload) || Object.entries(rule.expect ?? {}).some(([field, value]) => bodyValue(payload, field) !== value)) {
        return { ok: false, id: null };
    }
    const id = rule.id === undefined ? null :
        renderValue(rule.id, name => textValue(readValue(name, response.headers, payload)));
    return { ok: rule.id === undefined || id !== null, id };
}
export async function readChannelReply(source, response) {
    const channel = definition(source);
    if (channel === null)
        throw new Error("Unknown catalog channel.");
    return readChannelReceipt(channel.rules.reply, response);
}
export async function readChannelTyping(source, response) {
    return (await readChannelReceipt(definition(source)?.rules.typing, response)).ok;
}
