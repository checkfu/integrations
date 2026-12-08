export function readFields(fields, values) {
    return Object.fromEntries(fields.flatMap(field => {
        const value = Object.hasOwn(values, field.id) ? values[field.id] : undefined;
        if (value === undefined || value === "") {
            if (field.required)
                throw new Error(`${field.id}: enter a value`);
            return [];
        }
        if (typeof value !== "string" ||
            (field.pattern !== undefined && !new RegExp(field.pattern, "u").test(value)) ||
            (field.options !== undefined && !field.options.some(option => option.value === value))) {
            throw new Error(`${field.id}: enter a supported value`);
        }
        return [[field.id, value]];
    }));
}
