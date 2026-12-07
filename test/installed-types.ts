import { catalogByKind } from "@checkfu/integrations/catalog"
import { connectors, type ConnectorDefinition } from "@checkfu/integrations/connectors"
import { verifyWebhook, type WebhookVerification } from "@checkfu/integrations/webhooks"
import slack from "@checkfu/integrations/services/slack"
import openai from "@checkfu/integrations/providers/openai"
import { validateDefinition, type ServiceDefinition, type ProviderDefinition } from "@checkfu/integrations/validate"

const connector: ConnectorDefinition = connectors.linear
const delivery: Promise<WebhookVerification> = verifyWebhook(
  "linear", { body: new Uint8Array(), headers: new Headers() }, "synthetic-secret",
)
void [connector, catalogByKind.connector, delivery]

const slackHeader: string = slack.reference.surfaces.events.verify.header
const service: ServiceDefinition = slack
const provider: ProviderDefinition = openai
validateDefinition(service)
validateDefinition(provider)
void slackHeader
