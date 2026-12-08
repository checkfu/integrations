import type { ServiceDefinition } from "./definition.js"
import { webhookPlan } from "./webhook-plan.ts"

export interface ManualWebhookSetup {
  readonly name: string
  readonly requiresAccount: boolean
  readonly requiresTimestampTolerance?: true
  readonly events: readonly string[]
  readonly requires?: string
}

export function configuredManualWebhookSetup(
  id: string,
  service: Omit<ServiceDefinition, "format" | "id">,
): ManualWebhookSetup | null {
  const plan = webhookPlan(id, service)
  const events = service.reference.surfaces.events
  if (
    plan?.setup !== "import" ||
    plan.handshake !== undefined ||
    plan.fields.event === undefined ||
    plan.fields.id === undefined ||
    plan.verify.length === 0 ||
    plan.verify.some(spec => spec.type === "ed25519" || spec.signed_content?.includes("{url}"))
  )
    return null

  const requiresTimestampTolerance = plan.verify.some(
    spec => spec.type !== "standard_webhooks" && spec.timestamp?.tolerance_seconds === "host",
  )
  if (
    requiresTimestampTolerance &&
    plan.verify.some(spec => spec.type === "standard_webhooks" || spec.timestamp?.tolerance_seconds !== "host")
  )
    return null

  const choices = events?.types?.map(({ type }) => type)
  if (choices === undefined || choices.length === 0) return null
  return {
    name: plan.name,
    requiresAccount: plan.fields.account !== undefined,
    ...(requiresTimestampTolerance ? { requiresTimestampTolerance: true } : {}),
    events: choices,
    ...(events?.requires === undefined ? {} : { requires: events.requires }),
  }
}
