import { catalogByKind } from "@checkfu/integrations/catalog"
import { connectors, type ConnectorDefinition } from "@checkfu/integrations/connectors"
import { searchToolCatalog } from "@checkfu/integrations/tool-catalog"
import { verifyNativeWebhook, type WebhookReceipt } from "@checkfu/integrations/webhooks"

const connector: ConnectorDefinition = connectors.linear
const tools = [{ name: "listIssues", inputSchema: { required: ["project"] } }] as const
const match = searchToolCatalog(tools, "list issues").items[0]
const required: "project" | undefined = match?.inputSchema.required[0]
const delivery: Promise<WebhookReceipt> = verifyNativeWebhook(
  "linear", new Uint8Array(), new Headers(), "synthetic-secret",
)
void [connector, catalogByKind.connector, required, delivery]
