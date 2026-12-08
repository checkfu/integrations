import linear from "@checkfu/integrations/connectors/linear"
import { providerNames } from "@checkfu/integrations/provider-names"
import { catalogByKind } from "@checkfu/integrations/catalog"
import { connectors, type ConnectorDefinition } from "@checkfu/integrations/connectors"
import { verifyWebhook, type WebhookVerification } from "@checkfu/integrations/webhooks"
import slack from "@checkfu/integrations/services/slack"
import openai from "@checkfu/integrations/providers/openai"
import { validateDefinition, type ServiceDefinition, type ProviderDefinition } from "@checkfu/integrations/validate"

const connector: ConnectorDefinition = connectors.linear
const delivery: Promise<WebhookVerification> = verifyWebhook(
  "linear",
  { body: new Uint8Array(), headers: new Headers() },
  "synthetic-secret",
)
const exactMcpAddress: typeof connectors.linear.mcp.url = linear.mcp.url
void [connector, catalogByKind.connector, delivery, exactMcpAddress, providerNames.openai]

const slackHeader: string = slack.reference.surfaces.events.verify.header
const service: ServiceDefinition = slack
const provider: ProviderDefinition = openai
validateDefinition(service)
validateDefinition(provider)
void slackHeader
