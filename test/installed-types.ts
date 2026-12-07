import { catalogByKind } from "@checkfu/integrations/catalog"
import { connectors, type ConnectorDefinition } from "@checkfu/integrations/connectors"
import { verifyNativeWebhook, type WebhookReceipt } from "@checkfu/integrations/webhooks"

const connector: ConnectorDefinition = connectors.linear
const delivery: Promise<WebhookReceipt> = verifyNativeWebhook(
  "linear", new Uint8Array(), new Headers(), "synthetic-secret",
)
void [connector, catalogByKind.connector, delivery]
