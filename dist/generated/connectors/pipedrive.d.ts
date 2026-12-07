declare const _default: {
    readonly name: "Pipedrive";
    readonly mcp: {
        readonly url: "https://mcp.pipedrive.ai/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Pipedrive";
            readonly discover: "https://mcp.pipedrive.ai/mcp";
            readonly permissions: "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive.";
        };
    };
    readonly settings: readonly [{
        readonly id: "company";
        readonly label: "Pipedrive company domain";
        readonly placeholder: "mycompany";
        readonly help: "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.";
        readonly pattern: "^[A-Za-z0-9-]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Pipedrive";
    readonly mcp: {
        readonly url: "https://mcp.pipedrive.ai/mcp";
        readonly auth: readonly ["oauth"];
    };
};
