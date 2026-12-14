// Keep this in step with the webhook vendor tests.
export const nativeWebhookEvidence = Object.freeze({
	agentmail: "sdk",
	beehiiv: "sdk",
	bigcommerce: "sdk",
	brandfetch: "sdk",
	clerk: "sdk",
	discord: "sdk",
	docusign: "example",
	github: "sdk",
	"google-chat": "unverified",
	"hugging-face": "example",
	linear: "sdk",
	"microsoft-teams": "unverified",
	notion: "unverified",
	paddle: "sdk",
	polar: "sdk",
	resend: "sdk",
	shopify: "sdk",
	square: "example",
	stripe: "sdk",
	telegram: "example",
	twilio: "example",
	typeform: "example",
})

export function webhookEvidence(id, definition) {
	const examples = definition.reference.surfaces.events?.examples
	return nativeWebhookEvidence[id] ?? (examples?.length > 0 ? "example" : undefined)
}

// Services whose credential check and actions test/vendor-requests.test.mjs compares with the vendor's SDK.
export const apiSdkEvidence = Object.freeze(["github", "linear", "polar", "stripe"])

// Services exercised end-to-end against pinned emulate.dev stateful servers in test/vendor-delivery.test.mjs.
export const emulatorRuntimeEvidence = Object.freeze({
	github: Object.freeze(["webhook"]),
	linear: Object.freeze(["webhook"]),
})

// Services exercised end-to-end against reusable stateful local fixtures in test/subscriptions.test.mjs.
export const localFixtureRuntimeEvidence = Object.freeze({
	onedrive: Object.freeze(["webhook"]),
	outlook: Object.freeze(["webhook"]),
})

// The strongest evidence a capability has. Order: sdk > example > openapi > probe > none.
// Only an example that names the vendor page it was copied from counts.
const copied = (examples) => (examples ?? []).some((example) => example.source !== undefined)

export function capabilityEvidence(
	id,
	definition,
	surface,
	{ conformance = {}, probes = {} } = {},
) {
	const surfaces = definition.reference?.surfaces ?? {}
	if (surface === "webhook") {
		const evidence = webhookEvidence(id, definition)
		return evidence === "sdk" || evidence === "example" ? evidence : "none"
	}
	if (surface === "poll") {
		return (surfaces.poll ?? []).some((recipe) => recipe.examples?.length > 0) ? "example" : "none"
	}
	if (surface === "api") {
		if (apiSdkEvidence.includes(id)) {
			return "sdk"
		}
		const api = surfaces.api ?? {}
		if (
			copied(api.check?.examples) ||
			(api.actions ?? []).some((action) => copied(action.examples))
		) {
			return "example"
		}
		if (Object.values(conformance[id]?.operations ?? {}).some((result) => result === "ok")) {
			return "openapi"
		}
	}
	return probes[id]?.[surface]?.ok === true ? "probe" : "none"
}

// Separate observed probes, scripted contract checks, scripted runtime fixtures, and live vendor evidence.
export function capabilityEvidenceTiers(
	id,
	definition,
	surface,
	{ conformance = {}, probes = {} } = {},
) {
	const surfaces = definition.reference?.surfaces ?? {}
	const observedProbe = probes[id]?.[surface]?.ok === true
	let scriptedContract = null
	if (surface === "webhook") {
		const evidence = webhookEvidence(id, definition)
		if (evidence === "sdk" || evidence === "example") {
			scriptedContract = evidence
		}
	} else if (surface === "poll") {
		if ((surfaces.poll ?? []).some((recipe) => recipe.examples?.length > 0)) {
			scriptedContract = "example"
		}
	} else if (surface === "api") {
		if (apiSdkEvidence.includes(id)) {
			scriptedContract = "sdk"
		} else {
			const api = surfaces.api ?? {}
			if (
				copied(api.check?.examples) ||
				(api.actions ?? []).some((action) => copied(action.examples))
			) {
				scriptedContract = "example"
			} else if (
				Object.values(conformance[id]?.operations ?? {}).some((result) => result === "ok")
			) {
				scriptedContract = "openapi"
			}
		}
	} else if (surface === "channel") {
		if (
			definition.surfaces?.channel !== undefined ||
			surfaces.channel?.form_message_lookup?.transport?.setup !== undefined ||
			surfaces.channel?.resource_notification?.registration?.setup !== undefined
		) {
			scriptedContract = "example"
		}
	}
	const scriptedRuntime = emulatorRuntimeEvidence[id]?.includes(surface)
		? "emulate.dev"
		: localFixtureRuntimeEvidence[id]?.includes(surface)
			? "local-fixture"
			: null
	// Authorized live evidence is always reported separately from package checks and credential-free probes.
	return { observedProbe, scriptedContract, scriptedRuntime, authorizedLive: false }
}
