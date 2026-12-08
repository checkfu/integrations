import { parse } from "yaml"
import { isMapping } from "../src/validation.ts"

const authorizationParameters = new Set(["access_type"])

function httpsAddress(value, label, allowFragment = false) {
  const url = typeof value === "string" ? URL.parse(value) : null
  if (url?.protocol !== "https:" || url.username !== "" || url.password !== "" ||
      url.search !== "" || (!allowFragment && url.hash !== "")) {
    throw new Error(`Invalid OAuth ${label} address`)
  }
  return url.href
}

export function readAuthorizationOptions(content, services) {
  const document = parse(content, { logLevel: "error" })
  if (!isMapping(document) || document.format !== 1 || !Array.isArray(document.options)) {
    throw new Error("Expected OAuth authorization options in format 1")
  }
  const catalog = new Map(services)
  const seen = new Set()
  return document.options.map(option => {
    if (!isMapping(option) || !Array.isArray(option.services) || option.services.length === 0 ||
        !isMapping(option.params) || Object.keys(option.params).length === 0) {
      throw new Error("Expected an OAuth authorization option with services and parameters")
    }
    const issuer = httpsAddress(option.issuer, "issuer")
    const authorizationUrl = httpsAddress(option.authorization_url, "authorization endpoint")
    httpsAddress(option.source, "source", true)
    for (const [name, value] of Object.entries(option.params)) {
      if (!authorizationParameters.has(name) ||
          typeof value !== "string" || !/^[\x20-\x7e]{1,256}$/u.test(value) || value.trim() === "") {
        throw new Error(`Invalid OAuth authorization parameter: ${name}`)
      }
    }
    const servers = option.services.map(service => {
      const reference = catalog.get(service)?.reference
      const mcp = reference?.surfaces.mcp
      if (!mcp?.accepts?.some(({ credential }) => reference.credentials[credential]?.type === "oauth_discovered")) {
        throw new Error(`Expected a known discovery connector: ${service}`)
      }
      if (/[{}]/u.test(mcp.url)) throw new Error(`Expected a fixed MCP server address: ${service}`)
      const server = httpsAddress(mcp.url, "MCP server")
      if (seen.has(server)) throw new Error(`Found a duplicate MCP server in OAuth authorization options: ${service}`)
      seen.add(server)
      return server
    })
    return { issuer, authorizationUrl, servers, params: option.params }
  })
}
