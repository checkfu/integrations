import type { ServiceDefinition } from "./definition.js"
import { webhookPlan } from "./webhook-plan.ts"

export interface ManualWebhookSetup {
	readonly name: string
	readonly requiresAccount: boolean
	readonly requiresTimestampTolerance?: true
	readonly events: ReadonlyArray<string>
	readonly requires?: string
}

export interface WebhookSetup extends ManualWebhookSetup {
	readonly managedOnly?: true
	readonly requiresProvisioningAcknowledgement?: true
}

export function configuredWebhookSetup(
	id: string,
	service: Omit<ServiceDefinition, "format" | "id">,
): WebhookSetup | null {
	const plan = webhookPlan(id, service)
	const events = service.reference.surfaces.events
	const handshake = plan?.handshake
	const provisioningAcknowledgement =
		handshake?.kind === "response" && handshake.field === undefined
	if (
		plan === null ||
		(handshake !== undefined && !provisioningAcknowledgement) ||
		plan.verify.some((spec) => spec.type === "ed25519" || spec.signed_content?.includes("{url}"))
	) {
		return null
	}
	const notification = plan.notificationPoll
	if (plan.verify.length === 0 && notification?.registrationToken !== true) {
		return null
	}
	if (
		notification === undefined &&
		(plan.setup !== "import" || plan.fields.event === undefined || plan.fields.id === undefined)
	) {
		return null
	}

	const requiresTimestampTolerance = plan.verify.some(
		(spec) => spec.type !== "standard_webhooks" && spec.timestamp?.tolerance_seconds === "host",
	)
	if (
		requiresTimestampTolerance &&
		plan.verify.some(
			(spec) => spec.type === "standard_webhooks" || spec.timestamp?.tolerance_seconds !== "host",
		)
	) {
		return null
	}

	const choices =
		notification === undefined
			? (events?.delivery_types ?? events?.types?.map(({ type }) => type))
			: [notification.event]
	if (choices === undefined || choices.length === 0) {
		return null
	}
	return {
		name: plan.name,
		requiresAccount: notification === undefined && plan.fields.account !== undefined,
		...(notification === undefined ? {} : { managedOnly: true }),
		...(provisioningAcknowledgement ? { requiresProvisioningAcknowledgement: true } : {}),
		...(requiresTimestampTolerance ? { requiresTimestampTolerance: true } : {}),
		events: choices,
		...(events?.requires === undefined ? {} : { requires: events.requires }),
	}
}
