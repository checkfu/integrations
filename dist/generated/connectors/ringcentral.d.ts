declare const _default: {
    readonly name: "RingCentral RingEX";
    readonly mcp: {
        readonly url: "https://mcp.labs.ringcentral.com/ringex/phone";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "phone_mcp";
        }];
    };
    readonly credentials: {
        readonly phone_mcp: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to RingEX Phone MCP";
            readonly discover: "https://mcp.labs.ringcentral.com/ringex/phone";
            readonly registration: "dynamic";
            readonly permissions: "The preview server advertises read permissions and SMS. Review the granted permissions before using the connection.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "RingCentral RingEX";
    readonly mcp: {
        readonly url: "https://mcp.labs.ringcentral.com/ringex/phone";
        readonly auth: readonly ["oauth"];
    };
};
