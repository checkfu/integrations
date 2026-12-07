import { integrationUrl } from "./templates.js";
export const fields = /\{([A-Za-z][A-Za-z0-9_-]*)\}/gu;
export function safePath(path) {
    if (!path.startsWith("/") || /[\\?#{}\s]/u.test(path) || path.includes("//"))
        return false;
    try {
        return path.split("/").every(segment => {
            const value = decodeURIComponent(segment);
            return value !== "." && value !== ".." && !/[\\/%\u0000-\u001f\u007f]/u.test(value);
        });
    }
    catch {
        return false;
    }
}
export function actionInputs(action, settings) {
    const declared = { ...action.input };
    for (const [, field] of action.request.matchAll(fields)) {
        if (field === undefined || settings?.some(setting => setting.id === field))
            continue;
        declared[field] = { ...declared[field], type: declared[field]?.type ?? "string", required: true };
    }
    return declared;
}
export function apiActionDocument(name, api, settings, values) {
    const headers = Object.entries(api.headers ?? {});
    if (api.base_url === undefined ||
        headers.some(([name, value]) => name.toLowerCase() !== "accept" || value.trim().toLowerCase() !== "application/json") ||
        api.refused?.some(rule => rule.method === "GET" && typeof rule.path === "string"))
        return null;
    const paths = {};
    for (const action of api.actions ?? []) {
        const jsonResponse = action.response_media_type === "application/json";
        if (headers.length > 0 && !jsonResponse)
            continue;
        const [method, path] = action.request.split(" ");
        if (method !== "GET" || path === undefined || !safePath(path.replaceAll(fields, "example")))
            continue;
        const pathInputs = new Set(Array.from(path.matchAll(fields), ([, field]) => field));
        if (settings?.some(field => pathInputs.has(field.id)))
            continue;
        const input = Object.entries(actionInputs(action, settings));
        if (input.some(([, field]) => !["string", "boolean", "integer", "number"].includes(field.type)))
            continue;
        if (Object.hasOwn(paths, path))
            return null;
        const parameters = input.map(([name, { type, description, enum: choices, required }]) => ({
            name,
            in: pathInputs.has(name) ? "path" : "query",
            required: required === true,
            ...(description === undefined ? {} : { description }),
            schema: { type, ...(choices === undefined ? {} : { enum: choices }) },
        }));
        paths[path] = { get: {
                operationId: action.name, summary: action.summary, parameters,
                responses: { "200": {
                        description: "Successful response",
                        ...(jsonResponse ? { content: { "application/json": {} } } : {}),
                    } },
            } };
    }
    if (Object.keys(paths).length === 0)
        return null;
    return {
        openapi: "3.1.0",
        info: { title: name, version: "catalog" },
        servers: [{ url: integrationUrl(api.base_url, settings, values).href }],
        paths,
    };
}
