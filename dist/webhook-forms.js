import { readFields } from "./form-fields.js";
import { isHmacType } from "./webhook-hmac.js";
const headerPattern = "^[a-zA-Z0-9_-]{1,100}$";
const propertyPath = "^[A-Za-z0-9_-]+(?:\\.[A-Za-z0-9_-]+)*$";
const prefixPattern = "^[\\x20-\\x7A|~]{1,80}$";
const tolerance = {
    id: "timestamp_tolerance",
    label: "Timestamp tolerance in seconds",
    placeholder: "300",
    pattern: "^[0-9]{1,5}$",
};
const metadata = [
    { id: "id", label: "Identifier", required: true, pattern: "^[a-z][a-z0-9-]*$" },
    { id: "name", label: "Name", required: true },
    { id: "domain", label: "Sender domain", required: true, pattern: "^[a-zA-Z0-9][a-zA-Z0-9.-]*$" },
    { id: "event_path", label: "Event name in the JSON body", placeholder: "data.event", pattern: propertyPath },
    { id: "id_path", label: "Delivery ID in the JSON body", placeholder: "data.id", pattern: propertyPath },
];
const signingSecret = { id: "secret", label: "Signing secret", secret: true };
export const forms = {
    webhook: {
        standard_webhooks: { fields: [...metadata, tolerance], credential: signingSecret },
        hmac_header: {
            fields: [
                ...metadata,
                { id: "signature_header", label: "Signature header", required: true, pattern: headerPattern },
                {
                    id: "algorithm",
                    label: "HMAC algorithm",
                    required: true,
                    options: [
                        { value: "hmac_sha256", label: "HMAC-SHA256" },
                        { value: "hmac_sha1", label: "HMAC-SHA1" },
                        { value: "hmac_sha512", label: "HMAC-SHA512" },
                    ],
                },
                {
                    id: "encoding",
                    label: "Signature encoding",
                    required: true,
                    options: [
                        { value: "hex", label: "Hexadecimal" },
                        { value: "base64", label: "Base64" },
                    ],
                },
                {
                    id: "key_encoding",
                    label: "Signing key encoding",
                    options: [
                        { value: "text", label: "UTF-8 text" },
                        { value: "hex", label: "Hexadecimal" },
                    ],
                },
                { id: "signature_prefix", label: "Text before the signature", placeholder: "sha256=", pattern: prefixPattern },
                { id: "timestamp_header", label: "Separate timestamp header", pattern: headerPattern },
                {
                    id: "timestamp_prefix",
                    label: "Signed text before the timestamp",
                    placeholder: "v0:",
                    pattern: prefixPattern,
                },
                {
                    id: "timestamp_separator",
                    label: "Separator after the timestamp",
                    options: [
                        { value: ".", label: "Period" },
                        { value: ":", label: "Colon" },
                    ],
                },
                tolerance,
            ],
            credential: signingSecret,
        },
        shared_token: {
            fields: [
                ...metadata,
                { id: "token_header", label: "Token header", required: true, pattern: headerPattern },
                { id: "token_max_length", label: "Maximum token length", placeholder: "512", pattern: "^[0-9]{1,3}$" },
            ],
            credential: { id: "secret", label: "Shared token", secret: true },
        },
    },
};
function verifier(kind, values) {
    if (kind === "standard_webhooks") {
        return { type: kind, tolerance_seconds: Number(values.timestamp_tolerance ?? 300) };
    }
    if (kind === "shared_token") {
        return {
            type: "token",
            header: values.token_header,
            ...(values.token_max_length === undefined ? {} : { token_max_length: Number(values.token_max_length) }),
        };
    }
    const { signature_header, algorithm, encoding, key_encoding, signature_prefix = "", timestamp_header } = values;
    if (!isHmacType(algorithm))
        throw new Error("algorithm: enter a supported value");
    const base = {
        type: algorithm,
        encoding: encoding,
        header: signature_header,
        header_format: signature_prefix + "{signature}",
        ...(key_encoding === "hex" ? { secret: { decode: key_encoding } } : {}),
    };
    const { timestamp_prefix, timestamp_separator, timestamp_tolerance } = values;
    if (timestamp_header === undefined) {
        if ([timestamp_prefix, timestamp_separator, timestamp_tolerance].some(value => value !== undefined)) {
            throw new Error("timestamp_header: enter the header to configure timestamp verification");
        }
        return { ...base, signed_content: "{body}" };
    }
    if (timestamp_header.toLowerCase() === signature_header.toLowerCase()) {
        throw new Error("timestamp_header: use a header separate from the signature");
    }
    return {
        ...base,
        signed_content: (timestamp_prefix ?? "") + "{timestamp}" + (timestamp_separator ?? ".") + "{body}",
        timestamp: {
            value: `{header.${timestamp_header}}`,
            unit: "s",
            tolerance_seconds: Number(timestamp_tolerance ?? 300),
        },
    };
}
export function webhookFromForm(kind, input) {
    if (!Object.hasOwn(forms.webhook, kind))
        throw new Error("kind: unknown webhook form");
    const values = readFields(forms.webhook[kind].fields, input);
    const { id, name, domain, event_path, id_path } = values;
    const credential = forms.webhook[kind].credential;
    const event_id = id_path === undefined ? (kind === "standard_webhooks" ? "{header.webhook-id}" : undefined) : `{body.${id_path}}`;
    return {
        format: 1,
        id: id,
        name: name,
        reference: {
            domain: domain,
            categories: [],
            sources: {},
            credentials: { signing: { type: "secret", label: credential.label, fields: [credential] } },
            surfaces: {
                events: {
                    verify: verifier(kind, values),
                    ...(event_path === undefined ? {} : { event_type: `{body.${event_path}}` }),
                    ...(event_id === undefined ? {} : { event_id }),
                },
            },
        },
        surfaces: { webhook: { setup: "import" } },
    };
}
