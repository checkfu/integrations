import { catalogByKind } from "@checkfu/integrations/catalog"
import { connectors, type ConnectorDefinition } from "@checkfu/integrations/connectors"
import { verifyWebhook, type WebhookVerification } from "@checkfu/integrations/webhooks"

const connector: ConnectorDefinition = connectors.linear
const delivery: Promise<WebhookVerification> = verifyWebhook(
  "linear", { body: new Uint8Array(), headers: new Headers() }, "synthetic-secret",
)
void [connector, catalogByKind.connector, delivery]
