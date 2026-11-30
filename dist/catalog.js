import { catalog } from "./generated/catalog.js";
export { catalog };
export const catalogByKind = {
    provider: entriesFor("provider"),
    connector: entriesFor("connector"),
    trigger: entriesFor("trigger"),
    channel: entriesFor("channel"),
};
function entriesFor(kind) {
    return catalog.filter(entry => entry.capabilities.some(capability => capability.kind === kind));
}
