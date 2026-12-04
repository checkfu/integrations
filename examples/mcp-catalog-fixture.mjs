import { once } from "node:events"
import { createServer } from "node:http"
import { text } from "node:stream/consumers"

export const exactTool = {
  name: "listIssues",
  title: "List issues",
  description: "Find issues in a workspace.",
  inputSchema: {
    type: "object",
    properties: {
      project: { type: "string" },
      limit: { type: "integer", minimum: 1, maximum: 20 },
    },
    required: ["project"],
    additionalProperties: false,
  },
  outputSchema: {
    type: "object",
    properties: { count: { type: "integer", minimum: 0 } },
    required: ["count"],
  },
  annotations: { readOnlyHint: true },
}

const archiveTool = {
  name: "archiveProject",
  description: "Archive a project after you list its issues.",
  inputSchema: { type: "object", properties: { project: { type: "string" } } },
}

export async function startCatalogFixture(token) {
  const calls = []
  async function respond(request, response) {
    if (request.method !== "POST") {
      response.writeHead(405).end()
      return
    }
    const { id, method, params } = JSON.parse(await text(request))
    const authorization = request.headers.authorization
    calls.push({ path: request.url, method, cursor: params?.cursor, authorization })
    const expected = request.url === "/authenticated" ? `Bearer ${token}` : undefined
    if (authorization !== expected ||
        (request.url !== "/authenticated" && request.url !== "/public")) {
      response.writeHead(401).end()
      return
    }
    if (id === undefined) {
      response.writeHead(202).end()
      return
    }
    const result = method === "initialize"
      ? {
          protocolVersion: params.protocolVersion,
          capabilities: { tools: {} },
          serverInfo: { name: "Catalog fixture", version: "1.0.0" },
        }
      : method === "tools/list"
        ? params?.cursor === "second"
          ? { tools: [exactTool] }
          : { tools: [archiveTool], nextCursor: "second" }
        : undefined
    const message = result === undefined
      ? { error: { code: -32601, message: "Method unavailable" } }
      : { result }
    response.writeHead(200, { "content-type": "application/json" })
      .end(JSON.stringify({ jsonrpc: "2.0", id, ...message }))
  }
  const server = createServer((request, response) => {
    void respond(request, response).catch(() => {
      if (response.headersSent) response.destroy()
      else response.writeHead(400).end()
    })
  })
  server.listen(0, "127.0.0.1")
  await once(server, "listening")
  const address = server.address()
  if (address === null || typeof address === "string") throw new Error("Fixture has no HTTP port.")
  return {
    url: new URL(`http://127.0.0.1:${address.port}/`),
    calls,
    close: () => new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve())
    }),
  }
}
