import { isHmacType, sortedFormSignedContent, timestampSuffixSignedContent } from "./webhook-hmac.js";
import { isMapping } from "./validation.js";
import { ed25519Plan } from "./webhook-ed25519.js";
import { jwtPlan } from "./webhook-jwt.js";
import { hasExactValue, isSubscriptionLookup, subscriptionPath, subscriptionResponseFieldPattern } from "./subscription-template.js";
const references = /\{([^{}]+)\}/gu;
function inputs(template) {
    return Array.from(template?.matchAll(references) ?? [], match => (match[1] ?? "").toLowerCase());
}
function signedInputs(spec) {
    const signed = spec.type === "standard_webhooks"
        ? ["header.webhook-id", "header.webhook-timestamp", "body"]
        : inputs(spec.signed_content);
    return new Set(signed);
}
function isCovered(value, proof) {
    return proof.has(value) || (value.startsWith("body.") && proof.has("body"));
}
const proofField = /^\{(header\.[A-Za-z0-9_-]+|body\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*)\}$/u;
function eventShapesPlan(shapes, coverage) {
    if (shapes === undefined)
        return undefined;
    const field = /^[A-Za-z][A-Za-z0-9_-]*$/u;
    const bodyField = /^body\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*$/u;
    const fields = (items) => Array.isArray(items) && Array.from(items).every(item => typeof item === "string" && field.test(item));
    const allowedStrings = (value) => isMapping(value) && Object.keys(value).length > 0 &&
        Object.entries(value).every(([name, choices]) => field.test(name) && Array.isArray(choices) &&
            choices.length > 0 && Array.from(choices).every(choice => typeof choice === "string" && choice.trim() !== ""));
    if (!Array.isArray(shapes) || shapes.length === 0 || coverage.length === 0 ||
        coverage.some(proof => !proof.has("body")) || Array.from(shapes).some(shape => {
        if (!isMapping(shape))
            return true;
        const { value, objects, absent, when } = shape;
        return typeof value !== "string" || value.trim() === "" || /[{}]/u.test(value.replace(references, "")) ||
            Array.from(value.matchAll(references)).some(match => !bodyField.test(match[1] ?? "")) ||
            !fields(objects) || objects.length === 0 ||
            (absent !== undefined && (!fields(absent) || objects.some(name => absent.includes(name)))) ||
            (when !== undefined && !allowedStrings(when));
    })) {
        throw new Error("Webhook event shapes require a signed JSON body and explicit field predicates");
    }
    return shapes;
}
function equalityPlan(pairs, coverage) {
    if (pairs === undefined)
        return undefined;
    if (!Array.isArray(pairs) || pairs.length === 0 || coverage.length === 0) {
        throw new Error("Webhook field equality requires a delivery signature");
    }
    return pairs.map(pair => {
        if (!Array.isArray(pair) || pair.length !== 2)
            throw new Error("Webhook field equality requires two fields");
        const [left, right] = pair.map(field => typeof field === "string" ? proofField.exec(field)?.[1] : undefined);
        if (left === undefined || right === undefined || coverage.some(proof => !isCovered(left.toLowerCase(), proof) || !isCovered(right.toLowerCase(), proof))) {
            throw new Error("Every delivery proof must cover both equality fields");
        }
        return [left, right];
    });
}
function batchPlan(selector) {
    if (selector === undefined)
        return undefined;
    const match = typeof selector === "string" && selector.length <= 256
        ? /^body(?:\.([a-z0-9_-]+(?:\.[a-z0-9_-]+)*)(?:\.\*\.([a-z0-9_-]+(?:\.[a-z0-9_-]+)*))?)?$/iu.exec(selector)
        : null;
    if (match === null)
        throw new Error("Webhook batch needs a JSON body array path with at most one wildcard");
    const [, outer = "", inner] = match;
    return inner === undefined ? { outer } : { outer, inner };
}
function executableVerifier(spec) {
    const { type, encoding, header, header_format, signed_content } = spec;
    if (type === "standard_webhooks")
        return { ...spec, type };
    if (type === "ed25519")
        return ed25519Plan(spec);
    if (!isHmacType(type)) {
        throw new Error(`Unsupported verifier: ${spec.type}`);
    }
    const format = inputs(header_format);
    if (typeof header !== "string" || !/^[a-z0-9_-]+$/iu.test(header) || typeof header_format !== "string" || format.filter(value => value === "signature").length !== 1 ||
        format.filter(value => value === "timestamp").length > 1 ||
        format.some(value => value !== "timestamp" && value !== "signature")) {
        throw new Error("HMAC needs a signature header and format");
    }
    if (encoding !== "hex" && encoding !== "base64")
        throw new Error("Unsupported HMAC signature encoding");
    const additionalHeaders = spec.more_headers;
    if (additionalHeaders !== undefined &&
        (!Array.isArray(additionalHeaders) || additionalHeaders.length === 0 || additionalHeaders.length > 99 ||
            additionalHeaders.some(name => typeof name !== "string" || !/^[a-z0-9_-]+$/iu.test(name)) ||
            new Set([header, ...additionalHeaders].map(name => name.toLowerCase())).size !== additionalHeaders.length + 1 ||
            header_format !== "{signature}" || spec.header_separator !== undefined || spec.timestamp !== undefined)) {
        throw new Error("Alternate HMAC headers must be distinct names containing only a signature");
    }
    const signed = inputs(signed_content);
    if (typeof signed_content !== "string" || (signed_content !== sortedFormSignedContent &&
        signed_content !== timestampSuffixSignedContent &&
        (signed.filter(value => value === "body").length !== 1 || !signed_content.endsWith("{body}")))) {
        throw new Error("HMAC signed content must end in the exact body bytes");
    }
    const executable = { ...spec, type, encoding, header, header_format, signed_content };
    if (signed_content === sortedFormSignedContent) {
        if (spec.timestamp !== undefined || spec.signing_id !== undefined || format.includes("timestamp")) {
            throw new Error("Sorted form proof cannot carry a signed timestamp or delivery ID");
        }
        const rejectedParameter = spec.reject_url_query_parameter;
        if (rejectedParameter !== undefined &&
            (typeof rejectedParameter !== "string" || !/^[A-Za-z0-9._~-]+$/u.test(rejectedParameter))) {
            throw new Error("Expected one rejected URL query parameter name");
        }
        return executable;
    }
    const proof = signedInputs(executable);
    const hasTimestamp = header_format.includes("{timestamp}");
    if (signed_content === timestampSuffixSignedContent) {
        const timestamp = spec.timestamp;
        const input = timestamp?.value;
        const hasSignedHeader = input === undefined ? hasTimestamp
            : !hasTimestamp && /^\{header\.[A-Za-z0-9_-]+\}$/u.test(input);
        if (timestamp === undefined || !hasSignedHeader) {
            throw new Error("A timestamp after the body must come from one signed header and declare a freshness limit");
        }
    }
    if (signed.some(value => value !== "body" && !(value === "url" && signed_content === "{url}{body}") &&
        !(value === "timestamp" && (hasTimestamp || spec.timestamp?.value !== undefined)) &&
        !/^header\.[a-z0-9_-]+$/u.test(value))) {
        throw new Error("Unsupported HMAC signed input");
    }
    if (spec.timestamp !== undefined) {
        const { unit } = spec.timestamp;
        if (unit !== "s" && unit !== "ms" && unit !== "iso")
            throw new Error("Unsupported timestamp unit");
        const [timestamp] = inputs(spec.timestamp.value);
        if (spec.timestamp.value !== undefined && !/^\{(?:header|body)\.[a-z0-9_.-]+\}$/iu.test(spec.timestamp.value)) {
            throw new Error("Timestamp must read one value");
        }
        const tolerance = spec.timestamp.tolerance_seconds;
        const acceptableTolerance = tolerance === "host" ||
            (typeof tolerance === "number" && Number.isFinite(tolerance) && tolerance >= 0);
        const signed = timestamp === undefined ? hasTimestamp && proof.has("timestamp")
            : isCovered(timestamp, proof) || proof.has("timestamp");
        if (!acceptableTolerance || !signed)
            throw new Error("Timestamp must be covered by the proof and have a freshness limit");
    }
    return executable;
}
function challengeResponseHeaders(value) {
    const fields = value ?? {};
    if (!isMapping(fields))
        throw new Error("Expected webhook challenge response headers");
    const headers = {};
    for (const [key, content] of Object.entries(fields)) {
        if (key.toLowerCase() !== "content-type" || content !== "text/plain") {
            throw new Error("Expected a text/plain webhook challenge");
        }
        headers[key] = content;
    }
    return headers;
}
function queryChallenge(spec) {
    const { when, capture, verify, respond } = spec;
    const { query, token_query: token, values: conditions = {} } = when;
    const parameterName = /^[a-z][a-z0-9_.-]{0,127}$/iu;
    if (typeof query !== "string" || !parameterName.test(query) || typeof token !== "string" ||
        !parameterName.test(token) || query === token || capture !== undefined || verify !== undefined ||
        when.body_field !== undefined || !isMapping(conditions) ||
        respond?.status !== 200 || respond.body !== `{query.${query}}`) {
        throw new Error("Expected a query challenge with separate token and challenge parameters");
    }
    const values = {};
    for (const [key, value] of Object.entries(conditions)) {
        const parameter = /^\{query\.([a-z][a-z0-9_.-]{0,127})\}$/iu.exec(key)?.[1];
        if (parameter === undefined || parameter === query || parameter === token || typeof value !== "string" || value === "") {
            throw new Error("Expected fixed query challenge conditions on separate parameters");
        }
        values[parameter] = value;
    }
    const fields = challengeResponseHeaders(respond.headers);
    const headers = Object.keys(fields).length === 0 ? { "Content-Type": "text/plain" } : fields;
    return { kind: "query", field: query, token, values, response: { status: 200, headers } };
}
function handshakePlan(spec) {
    if (spec === undefined)
        return undefined;
    const { when, capture, respond, verify } = spec;
    if (when.method === "GET")
        return queryChallenge(spec);
    if (when.method === "HEAD") {
        if (Object.keys(when).length !== 1 || capture !== undefined || verify !== undefined ||
            respond?.status !== 200 || Object.keys(respond).length !== 1) {
            throw new Error("Expected a HEAD webhook probe with an empty 200 response");
        }
        return { kind: "head" };
    }
    const field = when.body_field;
    const conditions = when.values ?? {};
    if (when.method !== "POST" || !isMapping(conditions)) {
        throw new Error("Expected a POST webhook challenge with JSON body conditions");
    }
    const values = {};
    for (const [key, value] of Object.entries(conditions)) {
        if (!/^\{body\.[a-z0-9_.-]+\}$/iu.test(key) || typeof value !== "string") {
            throw new Error("Expected a POST webhook challenge with JSON body conditions");
        }
        values[key] = value;
    }
    if (field === undefined && capture === undefined && verify === true && Object.keys(when).length === 2 &&
        Object.keys(values).length > 0 && Object.values(values).every(value => value !== "") &&
        respond?.status === 200 && Object.keys(respond).length === 1) {
        return { kind: "response", values, response: { status: 200, headers: {} } };
    }
    if (typeof field !== "string" || !/^[a-z][a-z0-9_]*$/u.test(field)) {
        throw new Error("Expected a POST webhook challenge with a body field or signed acknowledgement conditions");
    }
    if (capture !== undefined && respond === undefined && when.exact_body === true && verify !== true &&
        capture.value === `{body.${field}}`) {
        return { kind: "capture", field };
    }
    if (capture === undefined && respond !== undefined && verify === true &&
        respond.status === 200 && respond.body === `{body.${field}}`) {
        const headers = challengeResponseHeaders(respond.headers);
        return { kind: "response", field, values, response: { status: 200, headers } };
    }
    throw new Error("An unsigned challenge can only capture a single field. An echo requires a signature.");
}
function sharedTokenPlan(spec) {
    const { header, body_field, token_max_length = 512 } = spec;
    const headerType = typeof header === "string" && /^[a-z0-9_-]+$/iu.test(header);
    const bodyType = typeof body_field === "string" && /^[a-z][a-z0-9_]*$/u.test(body_field);
    if (Number.isInteger(token_max_length) && token_max_length >= 1 && token_max_length <= 512) {
        if (headerType && body_field === undefined)
            return { header, maxLength: token_max_length };
        if (bodyType && header === undefined)
            return { bodyField: body_field, maxLength: token_max_length };
    }
    throw new Error("Expected one shared-token header or JSON field and a supported length");
}
function subscriptionInputTemplate(subscribe, kind) {
    const input = subscribe[kind];
    if (typeof input !== "string" || !/^[A-Za-z][A-Za-z0-9_]*$/u.test(input) ||
        ["events_url", "types", "secret", "expires_at", "subscription_id"].includes(input)) {
        throw new Error(`subscribe.${kind} needs a plain subscription input name`);
    }
    const fields = Array.isArray(subscribe.inputs)
        ? subscribe.inputs.filter(field => isMapping(field) && field.id === input) : [];
    const [field] = fields;
    if (!isMapping(field) || fields.length !== 1 || typeof field.label !== "string" || field.label.trim() === "" ||
        (field.secret !== undefined && field.secret !== false) || (field.required !== undefined && field.required !== true)) {
        throw new Error(`subscribe.${kind} must identify one required non-secret subscription input`);
    }
    return `{${input}}`;
}
function requireSubscriptionInputBindings(reference, account) {
    const { api, events } = reference.surfaces;
    const subscribe = events?.subscribe;
    if (subscribe === undefined)
        return;
    if ((subscribe.account_check !== undefined && (subscribe.account_check !== true || subscribe.response_account === undefined)) ||
        (subscribe.response_account !== undefined && (subscribe.account_input === undefined ||
            typeof subscribe.response_account !== "string" ||
            !subscriptionResponseFieldPattern.test(`{${subscribe.response_account}}`)))) {
        throw new Error("A subscription account check requires an account receipt, which must bind a declared account input");
    }
    const path = subscriptionPath(subscribe.request);
    if (subscribe.account_via_signing_key !== undefined &&
        (subscribe.account_via_signing_key !== true || subscribe.account_input === undefined ||
            subscribe.account_check !== undefined || subscribe.response_account !== undefined ||
            api?.base_url === undefined || path === undefined || events?.verify === undefined ||
            !isHmacType(events.verify.type) || (events.more_verify ?? []).some(rule => !isHmacType(rule.type)) ||
            !isSubscriptionLookup(subscribe.secret?.retrieve?.request) ||
            typeof subscribe.id !== "string" || !subscriptionResponseFieldPattern.test(subscribe.id) ||
            typeof subscribe.response_callback_url !== "string" || typeof subscribe.response_events !== "string" ||
            subscribe.activate === undefined || !subscriptionPath(subscribe.unsubscribe)?.includes("{subscription_id}"))) {
        throw new Error("subscribe.account_via_signing_key requires a removable staged HMAC registration with a key lookup by receipt ID");
    }
    if (subscribe.account_input !== undefined) {
        if (account === undefined)
            throw new Error("subscribe.account_input requires a verified webhook account field");
        const template = subscriptionInputTemplate(subscribe, "account_input");
        if (subscribe.account_check === true) {
            const check = api?.check;
            const send = api?.accepts?.find(entry => entry.credential === subscribe.credential)?.send;
            if (api?.base_url === undefined || path === undefined ||
                typeof check?.request !== "string" || !/^GET \/[^/{}#?\s][^{}#?\s]*$/u.test(check.request) ||
                check.body !== undefined || typeof check.account !== "string" ||
                !subscriptionResponseFieldPattern.test(check.account) || !isMapping(send) || "body" in send) {
                throw new Error("subscribe.account_check requires a fixed credentialed GET with an account receipt");
            }
        }
        else if (subscribe.account_via_signing_key !== true &&
            (api?.base_url === undefined || path === undefined || (!path.includes(template) && !hasExactValue(subscribe.body, template)))) {
            throw new Error("subscribe.account_input must be used directly in the create request path or body");
        }
    }
    if (subscribe.endpoint_input !== undefined) {
        if (subscribe.endpoint_input === subscribe.account_input)
            throw new Error("subscribe.endpoint_input must differ from account_input");
        const template = subscriptionInputTemplate(subscribe, "endpoint_input");
        if (api?.base_url === undefined || !path?.includes(template)) {
            throw new Error("subscribe.endpoint_input must be an entire segment of the create request path");
        }
        const receipt = typeof subscribe.id === "string" ? subscriptionResponseFieldPattern.exec(subscribe.id)?.[1] : undefined;
        if (receipt === undefined || receipt.split(".").includes("") || !subscriptionPath(subscribe.unsubscribe)?.includes("{subscription_id}")) {
            throw new Error("subscribe.endpoint_input requires a response id field and an unsubscribe path with a subscription_id segment");
        }
    }
}
function notificationPollPlan(reference, coverage, sharedToken) {
    const { api, events, poll: polls } = reference.surfaces;
    const rule = events?.notification_poll;
    if (rule === undefined)
        return undefined;
    const registration = events?.subscribe;
    const poll = isMapping(rule) ? polls?.find(entry => entry.id === rule.poll) : undefined;
    const event = events?.types?.length === 1 ? events.types[0]?.type : undefined;
    if (api?.base_url === undefined || poll === undefined || registration === undefined ||
        poll.credential !== registration.credential || typeof registration.id !== "string" ||
        !subscriptionResponseFieldPattern.test(registration.id) ||
        !subscriptionPath(registration.unsubscribe)?.includes("{subscription_id}") ||
        typeof event !== "string" || event.length === 0 ||
        events?.batch !== undefined ||
        events?.body_formats?.includes("form") || events?.event_type !== undefined || events?.event_id !== undefined ||
        events?.event_id_from !== undefined ||
        events?.event_shapes !== undefined || events?.handshake !== undefined || events?.type_from_key !== undefined) {
        throw new Error("A notification poll requires a removable registration, one event, and the same poll credential without callback event claims");
    }
    const inputs = poll.inputs ?? [];
    const pollPath = poll.request.split(" ", 2)[1]?.split("?", 1)[0]?.split("/");
    const createPath = subscriptionPath(registration.request);
    const boundInput = (id, template) => registration.inputs?.some(input => input.id === id && input.secret !== true) === true &&
        (createPath?.includes(template) === true || hasExactValue(registration.body, template));
    if (rule.auth === "registration_token") {
        const generate = registration.secret.generate;
        const catchUpSeconds = rule.catch_up_seconds;
        if (Object.keys(rule).some(key => !["poll", "auth", "catch_up_seconds"].includes(key)) ||
            (catchUpSeconds !== undefined && (!Number.isSafeInteger(catchUpSeconds) || catchUpSeconds < 1 || catchUpSeconds > 300)) ||
            sharedToken?.header === undefined ||
            (generate !== true && !isMapping(generate)) ||
            typeof registration.response_callback_url !== "string" || !hasExactValue(registration.body, "{secret}") ||
            events?.event_type_fallback !== undefined || events?.event_account !== undefined || events?.occurred_at !== undefined ||
            poll.cursor.kind !== "opaque" || poll.cursor.stream_link_header !== "link") {
            throw new Error("A registration-token notification poll requires a generated callback key and a bound stream with at most 300 seconds of catch-up");
        }
        return {
            event, poll: poll.id, registrationToken: true,
            ...(catchUpSeconds === undefined ? {} : { catchUpSeconds }),
            inputs: inputs.map(({ id, pattern }) => {
                const template = `{${id}}`;
                if (!pollPath?.includes(template) || !boundInput(id, template)) {
                    throw new Error("A notification poll must use saved public registration inputs in the request path");
                }
                return { input: id, ...(pattern === undefined ? {} : { pattern }) };
            }),
        };
    }
    if (rule.auth !== undefined || Object.hasOwn(rule, "catch_up_seconds") || poll.cursor.kind !== "sequence" || coverage.length === 0 ||
        coverage.some(proof => !proof.has("body"))) {
        throw new Error("A notification poll requires a signed JSON notification and a sequence poll");
    }
    const { subscription_input: receiptInput, subscription_field: receiptField, input_fields: fieldMap } = rule;
    const path = (value) => typeof value === "string" && value.length <= 128 &&
        /^[a-z0-9_-]+(?:\.[a-z0-9_-]+)*$/iu.test(value);
    if (typeof receiptInput !== "string" || !path(receiptField) || !isMapping(fieldMap) ||
        !inputs.some(input => input.id === receiptInput) || Object.hasOwn(fieldMap, receiptInput) ||
        Object.keys(fieldMap).length + 1 !== inputs.length ||
        new Set([receiptField, ...Object.values(fieldMap)]).size !== inputs.length) {
        throw new Error("A notification poll must bind each poll input to a distinct signed JSON field");
    }
    return {
        event,
        poll: poll.id,
        inputs: inputs.map(({ id, pattern }) => {
            const fromReceipt = id === receiptInput;
            const field = fromReceipt ? receiptField : fieldMap[id];
            const template = `{${id}}`;
            if (!path(field) || !pollPath?.includes(template) || (!fromReceipt && !boundInput(id, template))) {
                throw new Error("A notification poll must use the registration ID and its bound public inputs in the request path");
            }
            return { input: id, field, ...(fromReceipt ? { fromReceipt: true } : {}), ...(pattern === undefined ? {} : { pattern }) };
        }),
    };
}
export function webhookPlan(id, { name, reference, surfaces }) {
    const adapter = surfaces?.webhook;
    const resourceConversation = reference.surfaces.channel?.signed_conversation?.request !== undefined ||
        reference.surfaces.channel?.shared_conversation !== undefined;
    try {
        if (adapter === undefined) {
            if (resourceConversation)
                throw new Error("A resource conversation requires a signature over the raw JSON body");
            if (reference.surfaces.events?.notification_poll !== undefined) {
                throw new Error("A notification poll requires an executable webhook adapter");
            }
            requireSubscriptionInputBindings(reference);
            return null;
        }
        if (!isMapping(adapter) || !["generate", "import", "challenge"].includes(adapter.setup) ||
            (adapter.secretPrefixes !== undefined && (!Array.isArray(adapter.secretPrefixes) ||
                adapter.secretPrefixes.some(prefix => typeof prefix !== "string" || prefix.length === 0)))) {
            throw new Error("Expected webhook setup and valid secret prefixes");
        }
        const events = reference.surfaces.events;
        if (events === undefined)
            throw new Error("Expected an events definition");
        const { verify: primary, more_verify = [], event_type, event_type_fallback, event_shapes, event_id, event_id_from, event_account, field_formats, body_formats, batch: selector, handshake, require_equal, setup, type_from_key, } = events;
        const sharedToken = primary.type === "token" ? sharedTokenPlan(primary) : undefined;
        const jwt = primary.type === "jwt" ? jwtPlan(primary) : undefined;
        const tokenProof = sharedToken !== undefined || jwt !== undefined;
        if (tokenProof && (more_verify.length > 0 || handshake !== undefined ||
            (body_formats ?? []).some(format => format !== "json"))) {
            throw new Error("Tokens require one JSON delivery proof with no challenge");
        }
        if (jwt !== undefined && (adapter.secretPrefixes !== undefined || type_from_key !== undefined)) {
            throw new Error("JWT uses a key set and explicit event fields");
        }
        const definitions = [primary, ...more_verify];
        if (definitions.some(spec => spec.signed_content === sortedFormSignedContent || spec.reject_url_query_parameter !== undefined)) {
            if (!isHmacType(primary.type) || primary.signed_content !== sortedFormSignedContent ||
                more_verify.length > 0 || handshake !== undefined) {
                throw new Error("Sorted form proof requires one HMAC verifier without a handshake");
            }
            if ([event_type, event_type_fallback, event_shapes, event_id, event_id_from, event_account, events.occurred_at, type_from_key].some(value => value !== undefined)) {
                throw new Error("Sorted form proof cannot route webhook metadata");
            }
        }
        const verify = tokenProof ? [] : definitions.map(executableVerifier);
        const fields = {};
        const coverage = verify.map(signedInputs);
        const notificationPoll = notificationPollPlan(reference, coverage, sharedToken);
        const batch = batchPlan(selector);
        const equalFields = equalityPlan(require_equal, coverage);
        if (resourceConversation && (tokenProof || coverage.some(proof => !proof.has("body")) || body_formats?.includes("form"))) {
            throw new Error("A resource conversation requires a signature over the raw JSON body");
        }
        if (batch !== undefined && (tokenProof || coverage.some(proof => !proof.has("body")) || body_formats?.includes("form"))) {
            throw new Error("A webhook batch requires a signature over the raw JSON body");
        }
        if (batch?.outer === "" && verify.some(spec => spec.timestamp?.value?.startsWith("{body."))) {
            throw new Error("A root array cannot supply a signed body timestamp");
        }
        for (const [field, value] of [
            ["event", event_type], ["eventFallback", event_type_fallback], ["id", event_id], ["account", event_account],
        ]) {
            if (value === undefined)
                continue;
            const tokens = inputs(value);
            if (tokens.length === 0 || tokens.some(token => !/^(body|header)\.[a-z0-9_.-]+$/u.test(token) &&
                !(batch !== undefined && /^event\.[a-z0-9_.-]+$/u.test(token)))) {
                throw new Error(`Invalid ${field} extraction template`);
            }
            const tokenHeader = jwt?.header ?? sharedToken?.header;
            if (tokenProof && tokens.some(token => token === `header.${tokenHeader?.toLowerCase()}` || token === `body.${sharedToken?.bodyField}`)) {
                throw new Error("Webhook metadata must exclude the token");
            }
            if (!tokenProof && coverage.every(proof => tokens.every(token => token.startsWith("event.") ? proof.has("body") : isCovered(token, proof)))) {
                if (batch !== undefined && field === "id" && !tokens.some(token => token.startsWith("event."))) {
                    throw new Error("A signed batch delivery ID must come from the event item");
                }
                fields[field] = value;
            }
            else {
                if (field === "eventFallback")
                    fields.claimedEventFallback = value;
                if (field === "event")
                    fields.claimedEvent = value;
                if (field === "id")
                    fields.claimedId = value;
            }
        }
        if (event_shapes !== undefined && (batch !== undefined || fields.event !== undefined || body_formats?.includes("form"))) {
            throw new Error("Webhook event shapes require one JSON object without a separate signed event field");
        }
        const eventShapes = eventShapesPlan(event_shapes, coverage);
        if ((fields.eventFallback !== undefined && fields.event === undefined) ||
            (fields.claimedEventFallback !== undefined && fields.claimedEvent === undefined)) {
            throw new Error("Webhook event fallback must have the same proof coverage as the primary field");
        }
        for (const field of ["id", "account"]) {
            const format = field_formats?.[field];
            if ((format === "positive_integer" || format === "positive_int64" || format === "positive_int64_or_string") &&
                (tokenProof || body_formats?.includes("form") ||
                    !/^\{(?:body|event)\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\}$/u.test(fields[field] ?? ""))) {
                throw new Error("Integer webhook metadata requires one fully signed JSON field");
            }
        }
        let idBodyTimestamp;
        if (event_id_from !== undefined) {
            if (fields.id !== undefined || field_formats?.id !== undefined) {
                throw new Error("Delivery ID derivation conflicts with a signed delivery ID or ID format");
            }
            if (event_id_from !== "signed_body_without_timestamp" && event_id_from !== "authenticated_signature") {
                throw new Error("Unknown delivery ID derivation");
            }
        }
        if (event_id_from === "authenticated_signature" &&
            (verify.length !== 1 || !isHmacType(verify[0]?.type) || verify[0]?.signed_content !== "{body}" ||
                batch !== undefined || body_formats?.includes("form"))) {
            throw new Error("A signature-derived delivery ID requires one raw JSON body HMAC verifier");
        }
        if (event_id_from === "signed_body_without_timestamp") {
            const timestamp = verify[0]?.timestamp?.value;
            idBodyTimestamp = /^\{body\.([A-Za-z0-9_-]+)\}$/u.exec(timestamp ?? "")?.[1];
            if (idBodyTimestamp === undefined || batch !== undefined || body_formats?.includes("form") ||
                verify.some(spec => !isHmacType(spec.type) || spec.timestamp?.value !== timestamp)) {
                throw new Error("Body-derived delivery ID requires the same top-level body timestamp checked by every JSON HMAC verifier");
            }
        }
        requireSubscriptionInputBindings(reference, fields.account);
        const claimedEventKeys = sharedToken === undefined ? undefined : type_from_key?.keys;
        if (sharedToken !== undefined && type_from_key !== undefined &&
            (event_type !== undefined || type_from_key.in !== "body" || !Array.isArray(claimedEventKeys) ||
                claimedEventKeys.some(key => typeof key !== "string" ||
                    !/^[A-Za-z][A-Za-z0-9_-]*$/u.test(key) || key === sharedToken.bodyField))) {
            throw new Error("Token-authenticated event keys must come from the JSON body and exclude the token");
        }
        const signedEventKeys = sharedToken === undefined ? type_from_key?.keys : undefined;
        if (sharedToken === undefined && type_from_key !== undefined &&
            (batch === undefined || tokenProof || event_type !== undefined || type_from_key.in !== "event" ||
                !Array.isArray(signedEventKeys) || signedEventKeys.length === 0 ||
                new Set(signedEventKeys).size !== signedEventKeys.length ||
                signedEventKeys.some(key => typeof key !== "string" || !/^[A-Za-z][A-Za-z0-9_-]*$/u.test(key)))) {
            throw new Error("Signed event keys require distinct field names in a signed batch item");
        }
        for (const spec of verify) {
            if (spec.type === "standard_webhooks" || spec.type === "ed25519")
                continue;
            const definedId = fields.id?.toLowerCase();
            const routedId = field_formats?.id === "opaque_id" && /^\{header\.[a-z0-9_-]+\}$/u.test(definedId ?? "")
                ? definedId
                : undefined;
            const signingId = spec.signing_id?.toLowerCase();
            const allowedId = signingId ?? routedId;
            const time = spec.timestamp?.value?.toLowerCase();
            const allowed = [allowedId, time].filter(Boolean);
            const template = spec.signed_content.toLowerCase();
            const headers = inputs(template).filter(name => name.startsWith("header."));
            if (signingId !== undefined && (!/^\{header\.[a-z0-9_-]+\}$/u.test(signingId) ||
                !/^\{header\.[a-z0-9_-]+\}$/u.test(time ?? "") || signingId === time ||
                template !== `${signingId}.${time}.{body}`)) {
                throw new Error("A signing ID needs a delimited signed prefix containing the ID and timestamp before the raw body");
            }
            if (headers.some(name => !allowed.includes(`{${name}}`))) {
                throw new Error("A signed header needs a constrained delivery ID or timestamp format");
            }
            if (allowedId !== undefined && headers.includes(allowedId.slice(1, -1)) && !template.includes(allowedId + ".")) {
                throw new Error("A signed delivery ID must use a delimiter outside its allowed character set");
            }
        }
        const challenge = handshakePlan(handshake);
        if (challenge?.kind === "response" && challenge.field === undefined &&
            (coverage.some(proof => !proof.has("body")) || body_formats?.includes("form"))) {
            throw new Error("A provisioning acknowledgement requires a signature over the raw JSON body");
        }
        return {
            name, ...adapter, verify, fields,
            ...(notificationPoll === undefined ? {} : { notificationPoll }),
            ...(event_id_from === "authenticated_signature" ? { idFromSignature: true } : {}),
            ...(idBodyTimestamp === undefined ? {} : { idBodyTimestamp }),
            ...(eventShapes === undefined ? {} : { eventShapes }),
            ...(batch === undefined ? {} : { batch }),
            ...(equalFields === undefined ? {} : { equalFields }),
            ...(field_formats === undefined ? {} : { fieldFormats: field_formats }),
            ...(body_formats === undefined ? {} : { bodyFormats: body_formats }),
            ...(challenge === undefined ? {} : { handshake: challenge }),
            ...(setup === undefined ? {} : { instructions: setup }),
            ...(sharedToken === undefined ? {} : { sharedToken }),
            ...(jwt === undefined ? {} : { jwt }),
            ...(claimedEventKeys === undefined ? {} : { claimedEventKeys }),
            ...(signedEventKeys === undefined ? {} : { signedEventKeys }),
        };
    }
    catch (error) {
        throw new Error(`Invalid executable webhook plan for ${id}: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
    }
}
