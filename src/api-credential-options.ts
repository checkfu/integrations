import { fields } from "./api-document.js"
import type { ApiSurface, CredentialDefinition, CredentialSend } from "./definition.js"

export function singleSecretLabel(
	credential: CredentialDefinition | undefined,
): string | undefined {
	return credential?.type === "secret" &&
		credential.fields.length === 1 &&
		credential.fields[0]?.secret !== false
		? credential.label
		: undefined
}

function singleSecret(send: CredentialSend | undefined): boolean {
	if (send === undefined || "path" in send) {
		return false
	}
	if ("query" in send) {
		return true
	}
	const templates =
		"basic" in send
			? [send.basic.username, send.basic.password]
			: send.headers === undefined
				? [send.value]
				: []
	return templates.flatMap((template) => [...template.matchAll(fields)]).length === 1
}

export function apiCredentialOptions(api: ApiSurface, labelOf: (id: string) => string | undefined) {
	if (api.check === undefined) {
		return []
	}
	return (api.accepts ?? []).flatMap(({ credential: id, send }) => {
		const label = labelOf(id)
		const eligible = singleSecret(send) || api.check?.body_credential?.credential === id
		return typeof label !== "string" || !eligible ? [] : [{ id, label }]
	})
}
