import type { RegistryAuth, RegistryTransport } from "./registry-connector.js";
export { indexedConnectors } from "./generated/index.js";
export interface IndexedConnector {
    readonly id: string;
    readonly name: string;
    readonly domain: string;
    readonly url: string;
    readonly transport: RegistryTransport;
    readonly auth: RegistryAuth;
    readonly tier: "indexed";
    readonly source: "official";
    readonly source_id: string;
    readonly found: string;
    readonly checked: string;
    /** A public handshake with no discovered OAuth metadata reports "none". */
    readonly registration: "client_id_document" | "dynamic" | "preregistered" | "key" | "none";
    readonly status: "active" | "stale" | "gone";
}
