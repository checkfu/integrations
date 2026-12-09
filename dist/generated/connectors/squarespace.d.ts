declare const _default: {
    readonly name: "Squarespace";
    readonly mcp: {
        readonly url: "https://mcp.squarespace.com/mcp";
    };
    readonly credentials: {};
    readonly settings: readonly [{
        readonly id: "user_agent";
        readonly label: "Application user agent";
        readonly placeholder: "ExampleApp/1.0";
        readonly pattern: "^[!-~][ -~]{0,127}$";
        readonly help: "Send the application name and release version in the required User-Agent header.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Squarespace";
    readonly mcp: {
        readonly url: "https://mcp.squarespace.com/mcp";
        readonly auth: readonly [];
    };
};
