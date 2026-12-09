export function formValue(form, name, value) {
    if (Array.isArray(value)) {
        for (const [index, item] of value.entries())
            formValue(form, `${name}[${index}]`, item);
    }
    else if (value !== null && typeof value === "object") {
        for (const [key, nested] of Object.entries(value))
            formValue(form, `${name}[${key}]`, nested);
    }
    else {
        form.append(name, value === null ? "" : String(value));
    }
}
export function requestBody(value, form, headers) {
    if (!form) {
        if (!headers.has("content-type"))
            headers.set("content-type", "application/json");
        return JSON.stringify(value);
    }
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        throw new Error("The API request needs an object to encode its form body.");
    }
    const encoded = new URLSearchParams();
    for (const [name, item] of Object.entries(value))
        formValue(encoded, name, item);
    return encoded;
}
