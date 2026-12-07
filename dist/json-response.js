export async function readJson(response, limit) {
    if (response.body === null)
        return null;
    const reader = response.body.getReader();
    const decode = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let result = "";
    try {
        for (;;) {
            const part = await reader.read();
            if (part.done)
                return JSON.parse(result + decode.decode());
            size += part.value.byteLength;
            if (size > limit) {
                await reader.cancel();
                return null;
            }
            result += decode.decode(part.value, { stream: true });
        }
    }
    catch {
        return null;
    }
    finally {
        reader.releaseLock();
    }
}
