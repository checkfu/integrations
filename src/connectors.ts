export type ConnectorAuth = "oauth" | "bearer"

export interface ConnectorDefinition {
  readonly name: string
  readonly mcp: {
    readonly url: string
    readonly transport: "streamable-http"
    readonly auth: ReadonlyArray<ConnectorAuth>
  }
}

export const connectors = {
  linear: {
    name: "Linear",
    mcp: {
      url: "https://mcp.linear.app/mcp",
      transport: "streamable-http",
      auth: ["oauth", "bearer"],
    },
  },
} as const satisfies Readonly<Record<string, ConnectorDefinition>>

export type ConnectorId = keyof typeof connectors
