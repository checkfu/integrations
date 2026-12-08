import { safePath } from "./api-document.js";
import { readFields } from "./form-fields.js";
const token = { id: "token", label: "Bearer token", secret: true };
const fieldPath = "^[A-Za-z0-9_-]+(?:\\.[A-Za-z0-9_-]+)*$";
const parameterName = "^[a-zA-Z][a-zA-Z0-9_.-]*$";
const fields = [
    { id: "id", label: "Identifier", required: true, pattern: "^[a-z][a-z0-9-]*$" },
    { id: "name", label: "Name", required: true },
    {
        id: "url",
        label: "Polling endpoint",
        required: true,
        placeholder: "https://tickets.example.com/v1/items",
        help: "Use a GET endpoint that returns records in ascending timestamp order. Include only fixed, non-secret query parameters.",
    },
    {
        id: "items",
        label: "Item list in the response",
        placeholder: "data.items",
        pattern: fieldPath,
        help: "Leave empty when the response itself is a list.",
    },
    { id: "item_id", label: "ID in each item", required: true, placeholder: "id", pattern: fieldPath },
    { id: "timestamp", label: "Timestamp in each item", required: true, placeholder: "updated_at", pattern: fieldPath },
    {
        id: "timestamp_unit",
        label: "Response timestamp format",
        required: true,
        options: [
            { value: "iso", label: "ISO 8601" },
            { value: "s", label: "Unix seconds" },
            { value: "ms", label: "Unix milliseconds" },
        ],
    },
    {
        id: "cursor_parameter",
        label: "ISO time query parameter",
        required: true,
        placeholder: "since",
        pattern: parameterName,
    },
    { id: "page_parameter", label: "Page number query parameter", pattern: parameterName, placeholder: "page" },
    {
        id: "page_size_parameter",
        label: "Page size query parameter",
        required: true,
        placeholder: "limit",
        pattern: parameterName,
    },
];
export const pollForm = { fields, credential: token };
export function pollFromForm(input) {
    const data = readFields(fields, input);
    const { id, name, url, items = "", item_id, timestamp, timestamp_unit, cursor_parameter, page_parameter = "page", page_size_parameter, } = data;
    const endpoint = URL.parse(url);
    const written = /^https:\/\/[^/?#]+(\/[^?#]*)?(?:\?[^#]*)?$/iu.exec(url);
    const path = written?.[1] ?? "/";
    if (written === null ||
        endpoint?.protocol !== "https:" ||
        endpoint.username !== "" ||
        endpoint.password !== "" ||
        endpoint.hash !== "" ||
        /[\s\\]/u.test(url) ||
        !safePath(path)) {
        throw new Error("url: enter an HTTPS polling endpoint with a safe path and no credentials or fragment");
    }
    if (cursor_parameter === page_parameter)
        throw new Error("page_parameter: use a different parameter from the cursor");
    if (page_size_parameter === cursor_parameter || page_size_parameter === page_parameter) {
        throw new Error("page_size_parameter: use a separate page size parameter");
    }
    const params = [...endpoint.searchParams];
    if (new Set(params.map(([key]) => key)).size !== params.length ||
        [cursor_parameter, page_parameter, page_size_parameter].some(key => endpoint.searchParams.has(key))) {
        throw new Error("url: fixed query parameters must be unique and separate from polling parameters");
    }
    const unit = timestamp_unit === "iso" ? "iso" : timestamp_unit === "s" ? "s" : "ms";
    return {
        format: 1,
        id: id,
        name: name,
        reference: {
            domain: endpoint.hostname,
            categories: [],
            sources: {},
            credentials: { token: { type: "secret", label: token.label, fields: [token] } },
            surfaces: {
                api: {
                    type: "actions",
                    base_url: endpoint.origin,
                    accepts: [{ credential: "token", send: { header: "Authorization", value: "Bearer {token}" } }],
                },
                poll: [
                    {
                        id: "poll",
                        summary: name,
                        credential: "token",
                        request: `GET ${path}`,
                        page_size_parameter: page_size_parameter,
                        query: { ...Object.fromEntries(params), [page_size_parameter]: 50 },
                        items,
                        item_id: item_id,
                        occurred_at: { unit, value: timestamp },
                        cursor: { parameter: cursor_parameter, page_parameter, precision_ms: unit === "ms" ? 1 : 1000 },
                        examples: [],
                    },
                ],
            },
        },
    };
}
