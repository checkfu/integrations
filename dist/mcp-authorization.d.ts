export interface McpAuthorization {
    readonly issuer: string;
    readonly authorizationUrl: string;
    readonly servers: readonly string[];
    readonly params: Readonly<Record<string, string>>;
}
/** Additive browser authorization parameters for the exact curated MCP and discovered OAuth addresses. */
export declare function mcpAuthorizationOptions(server: string, issuer: string, authorizationUrl: string): Readonly<Record<string, string>> | undefined;
