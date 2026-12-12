import type { Definition, ProviderDefinition, ServiceDefinition } from "./definition.js"
import { isMapping, validateReference } from "./validation.js"
import { webhookPlan } from "./webhook-plan.js"
import { forms as webhookForms, webhookFromForm } from "./webhook-forms.js"
import { channelForm, channelFromForm } from "./channel-form.js"
import { mcpForm, mcpFromForm } from "./mcp-form.js"
import { pollForm, pollFromForm } from "./poll-form.js"
import { providerForm, providerFromForm } from "./provider-form.js"
import type { FormValues } from "./form-fields.js"
import type { WebhookFormKind } from "./webhook-forms.js"

export const forms = {
	...webhookForms,
	mcp: mcpForm,
	poll: pollForm,
	channel: channelForm,
	provider: providerForm,
}
export { allowedHosts } from "./allowed-hosts.js"
export type { OutboundHost } from "./allowed-hosts.js"
export type { FormValues, GuidedField } from "./form-fields.js"
export type { WebhookFormKind, WebhookFormValues } from "./webhook-forms.js"

export type {
	ApiAction,
	ApiSurface,
	ChannelAdmissionRule,
	ChannelFileRule,
	ChannelInstallationFields,
	ChannelSurface,
	CredentialAcceptance,
	CredentialDefinition,
	CredentialSend,
	Definition,
	EventsSurface,
	EventVerifier,
	FormField,
	McpSurface,
	ProviderDefinition,
	ProviderModels,
	ServiceDefinition,
	SettingField,
	VendorSource,
} from "./definition.js"

function assertShape<T>(definition: T): asserts definition is T & Definition {
	if (
		!isMapping(definition) ||
		definition.format !== 1 ||
		typeof definition.id !== "string" ||
		!/^[a-z][a-z0-9-]*$/u.test(definition.id) ||
		typeof definition.name !== "string" ||
		definition.name.trim() === ""
	) {
		throw new Error("A definition needs format 1, an id, and a name.")
	}
	const { reference } = definition
	if (!isMapping(reference)) {
		throw new Error("reference: expected vendor facts and sources")
	}
	const provider = Object.hasOwn(reference, "kind")
	validateReference(reference, provider ? "providers" : "services", { requireSources: false })
}

const isService = (definition: Definition): definition is ServiceDefinition =>
	!Object.hasOwn(definition.reference, "kind")

function assertDefinition<T>(definition: T): asserts definition is T & Definition {
	assertShape(definition)
	if (isService(definition)) {
		try {
			webhookPlan(definition.id, definition)
		} catch (error) {
			const cause = error instanceof Error ? error.cause : undefined
			const message =
				cause instanceof Error ? cause.message : "Invalid executable webhook definition."
			throw new Error(`reference.surfaces.events: ${message}`, { cause: error })
		}
	}
}

export interface DefinitionIssue {
	readonly path: string
	readonly message: string
}

export type DefinitionValidation =
	| { readonly ok: true; readonly definition: Definition }
	| { readonly ok: false; readonly issues: ReadonlyArray<DefinitionIssue> }

/** Check the shape and references. Pass issues: true to receive a field-level report. */
export function validateDefinition(definition: unknown): void
export function validateDefinition(
	definition: unknown,
	options: { readonly issues: true },
): DefinitionValidation
export function validateDefinition(
	definition: unknown,
	options?: { readonly issues: true },
): DefinitionValidation | void {
	if (options === undefined) {
		return assertDefinition(definition)
	}
	try {
		assertDefinition(definition)
		return { ok: true, definition }
	} catch (error) {
		const details = error instanceof Error ? error.message : "Invalid definition."
		const field = details.match(/^(reference(?:\.[A-Za-z0-9_-]+)*): (.+)$/su)
		return { ok: false, issues: [{ path: field?.[1] ?? "$", message: field?.[2] ?? details }] }
	}
}

export function defineService<const T extends ServiceDefinition>(definition: T): T {
	assertDefinition(definition)
	if (Object.hasOwn(definition.reference, "kind")) {
		throw new Error("Expected a service definition.")
	}
	return definition
}

export function defineProvider<const T extends ProviderDefinition>(definition: T): T {
	assertDefinition(definition)
	if (!Object.hasOwn(definition.reference, "kind")) {
		throw new Error("Expected a provider definition.")
	}
	return definition
}

export type GuidedFormKind = WebhookFormKind | "mcp" | "poll" | "channel" | "provider"

/** Create a private definition. The host collects and holds the credential separately. */
export function fromForm(kind: "provider", values: FormValues): ProviderDefinition
export function fromForm(
	kind: Exclude<GuidedFormKind, "provider">,
	values: FormValues,
): ServiceDefinition
export function fromForm(kind: GuidedFormKind, values: FormValues): Definition
export function fromForm(kind: GuidedFormKind, values: FormValues): Definition {
	switch (kind) {
		case "provider":
			return defineProvider(providerFromForm(values))
		case "mcp":
			return defineService(mcpFromForm(values))
		case "poll":
			return defineService(pollFromForm(values))
		case "channel":
			return defineService(channelFromForm(values))
		default:
			return defineService(webhookFromForm(kind, values))
	}
}
