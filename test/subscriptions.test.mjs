import assert from "node:assert/strict"
import { test } from "node:test"
import { readCheck } from "@checkfu/integrations/api"
import { defineService } from "@checkfu/integrations/validate"
import * as subscriptions from "@checkfu/integrations/subscriptions"
import { manualWebhookSetup } from "@checkfu/integrations/webhook-setup"
import agentmail from "@checkfu/integrations/services/agentmail"
import airtable from "@checkfu/integrations/services/airtable"
import github from "@checkfu/integrations/services/github"
import typeform from "@checkfu/integrations/services/typeform"
import onedrive from "@checkfu/integrations/services/onedrive"
import { subscriptions as catalogRecipes } from "../dist/generated/subscriptions.js"
import { managedRegistration } from "./fixtures/managed-registration.mjs"

const { subscribeRequest, readSubscription, renewRequest, unsubscribeRequest } = subscriptions
const endpoint = "https://checks.example.com/received"
const nowMs = Date.parse("2026-12-07T12:00:00Z")
const inputs = { owner: "test-account", repo: "sample" }

void test("staged registration requires a disabled create receipt and an exact successful activation receipt", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.body.active = false
	subscribe.response_callback_url = "config.url"
	delete subscribe.response_example
	subscribe.activate = {
		create_expect: { active: false },
		request: "PATCH /repos/{owner}/{repo}/hooks/{subscription_id}",
		body: { active: true },
		response_id: "id",
		response_callback_url: "config.url",
		expect: { active: true },
	}
	const source = defineService(definition)
	assert.equal(subscriptions.subscriptionSetup(source)?.canActivate, true)
	const request = subscriptions.activateRequest(source, { id: "1234", inputs })
	assert.equal(request?.method, "PATCH")
	assert.equal(request?.url, "https://api.github.com/repos/test-account/sample/hooks/1234")
	assert.equal(request?.redirect, "manual")
	assert.equal(request?.headers.has("authorization"), false)
	assert.deepEqual(await request?.json(), { active: true })
	const active = { id: 1234, active: true, config: { url: endpoint }, events: ["issues"] }
	const expected = {
		expectedSubscriptionId: "1234",
		expectedCallbackUrl: endpoint,
		expectedEvents: ["issues"],
	}
	const created = { ...active, active: false }
	await assert.rejects(
		readSubscription(source, Response.json(active), expected),
		/subscription response/u,
	)
	await assert.rejects(readSubscription(source, Response.json(created)), /subscription response/u)
	assert.equal((await readSubscription(source, Response.json(created), expected)).id, "1234")
	assert.equal(await subscriptions.readActivation(source, Response.json(active), expected), true)
	for (const invalid of [
		{ ...active, id: 4321 },
		{ ...active, active: false },
		{ ...active, config: { url: "https://elsewhere.example.com/received" } },
	]) {
		assert.equal(
			await subscriptions.readActivation(source, Response.json(invalid), expected),
			false,
		)
	}
	assert.equal(
		await subscriptions.readActivation(source, Response.json(active, { status: 409 }), expected),
		false,
	)
	assert.equal(subscriptions.activateRequest(source, { id: null, inputs }), null)
	assert.equal(subscriptions.activateRequest(github, { id: "1234", inputs }), null)

	for (const request of [
		"DELETE /hooks/{subscription_id}",
		"POST /hooks?id={subscription_id}",
		"PUT /hooks/{subscription_id}/.%2e",
	]) {
		const changed = /** @type {any} */ (structuredClone(definition))
		changed.reference.surfaces.events.subscribe.activate.request = request
		assert.throws(() => defineService(changed), /subscribe\.activate/u)
	}
})

void test("a bodyless activation requires a read-back of the same active registration", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	delete subscribe.response_example
	subscribe.response_callback_url = "config.url"
	subscribe.activate = {
		create_expect: { active: false },
		request: "PATCH /hooks/{subscription_id}",
		body: { active: true },
		request_media_type: "application/merge-patch+json",
		response_id: "id",
		response_callback_url: "config.url",
		expect: { active: true },
		confirm: { request: "GET /hooks/{subscription_id}", acknowledgement_status: 204 },
	}
	const source = defineService(definition)
	assert.equal(subscriptions.subscriptionSetup(source), null)
	assert.equal(
		subscriptions.subscriptionSetup(source, { confirmActivation: true })
			?.requiresActivationConfirmation,
		true,
	)
	const bound = { id: "1234", inputs }
	const mutation = subscriptions.activateRequest(source, bound)
	assert.equal(mutation?.headers.get("content-type"), "application/merge-patch+json")
	assert.equal(
		await subscriptions.readActivationAcknowledgement(source, new Response(null, { status: 204 })),
		true,
	)
	assert.equal(
		await subscriptions.readActivationAcknowledgement(source, new Response(null, { status: 200 })),
		false,
	)
	const expected = { expectedSubscriptionId: "1234", expectedCallbackUrl: endpoint }
	assert.equal(
		await subscriptions.readActivation(source, new Response(null, { status: 204 }), expected),
		false,
	)
	const read = subscriptions.activationConfirmationRequest(source, bound)
	assert.equal(read?.url, "https://api.github.com/hooks/1234")
	assert.equal(read?.method, "GET")
	assert.equal(read?.redirect, "manual")
	assert.equal(read?.headers.has("authorization"), false)
	const receipt = { id: 1234, active: true, config: { url: endpoint } }
	assert.equal(await subscriptions.readActivation(source, Response.json(receipt), expected), true)
	for (const mismatch of [
		{ id: 4321 },
		{ active: false },
		{ config: { url: "https://other.example.com/hook" } },
	]) {
		assert.equal(
			await subscriptions.readActivation(
				source,
				Response.json({ ...receipt, ...mismatch }),
				expected,
			),
			false,
		)
	}
	subscribe.activate.confirm.request = "GET /hooks?id={subscription_id}"
	assert.throws(() => defineService(definition), /activate\.confirm/u)
})

void test("a pending GET challenge requires the registration secret and removal requires its deactivation receipt", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	delete subscribe.response_example
	subscribe.response_callback_url = "config.url"
	subscribe.activate = {
		create_expect: { active: false },
		request: "PATCH /hooks/{subscription_id}",
		response_id: "id",
		response_callback_url: "config.url",
		expect: { active: true },
		get_challenge: { header: "X-Challenge", auth_header: "Authorization", reply_field: "echo" },
	}
	subscribe.deactivate = {
		request: "POST /hooks/{subscription_id}/disable",
		response_id: "id",
		expect: { active: false },
	}
	const source = defineService(definition)
	const supported = /** @type {const} */ ({
		verifyActivationGet: true,
		deactivateBeforeRemoval: true,
	})
	assert.equal(subscriptions.subscriptionSetup(source, { verifyActivationGet: true }), null)
	assert.equal(subscriptions.subscriptionSetup(source, { deactivateBeforeRemoval: true }), null)
	assert.equal(subscriptions.subscriptionSetup(source, supported)?.requiresDeactivation, true)
	assert.equal(subscriptions.subscriptionSetup(source, supported)?.requiresActivationGet, true)
	assert.deepEqual(subscriptions.activationChallengeHeaders(source, "GET"), [
		"x-challenge",
		"authorization",
	])
	assert.deepEqual(subscriptions.activationChallengeHeaders(source), [])
	assert.deepEqual(subscriptions.activationChallengeHeaders("github", "GET"), [])
	const pending = {
		method: "GET",
		headers: new Headers({ "X-Challenge": "nonce", Authorization: "bound-key" }),
		body: new Uint8Array(),
	}
	assert.deepEqual(await subscriptions.answerActivationGetChallenge(source, pending, "bound-key"), {
		echo: "nonce",
	})
	assert.equal(await subscriptions.answerActivationGetChallenge(source, pending, "wrong-key"), null)
	assert.equal(
		await subscriptions.answerActivationGetChallenge(
			source,
			{ ...pending, method: "POST" },
			"bound-key",
		),
		null,
	)
	assert.equal(
		await subscriptions.answerActivationGetChallenge(
			source,
			{ ...pending, body: Uint8Array.of(32) },
			"bound-key",
		),
		null,
	)
	pending.headers.append("X-Challenge", "extra")
	assert.equal(await subscriptions.answerActivationGetChallenge(source, pending, "bound-key"), null)
	const binding = { id: "1234", inputs }
	assert.equal(unsubscribeRequest(source, binding), null)
	const request = subscriptions.deactivateRequest(source, binding)
	assert.equal(request?.url, "https://api.github.com/hooks/1234/disable")
	assert.equal(request?.method, "POST")
	assert.equal(
		await subscriptions.readDeactivation(
			source,
			Response.json({ id: 4321, active: false }),
			binding.id,
		),
		null,
	)
	assert.equal(
		await subscriptions.readDeactivation(
			source,
			Response.json({ id: 1234, active: true }),
			binding.id,
		),
		null,
	)
	const receipt = await subscriptions.readDeactivation(
		source,
		Response.json({ id: 1234, active: false }),
		binding.id,
	)
	assert.ok(receipt)
	assert.equal(unsubscribeRequest(source, { ...binding, id: "4321" }, receipt), null)
	assert.equal(unsubscribeRequest(source, binding, receipt)?.method, "DELETE")
	subscribe.deactivate.request = "POST /hooks?resource={subscription_id}"
	assert.throws(() => defineService(definition), /subscribe\.deactivate/u)
})

void test("a registration challenge echoes only the nonce bound to its stored receipt", () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.body.active = false
	subscribe.response_callback_url = "config.url"
	delete subscribe.response_example
	subscribe.activate = {
		create_expect: { active: false },
		request: "PATCH /hooks/{subscription_id}",
		expect: { active: true },
		response_id: "id",
		challenge: {
			header: "X-Challenge",
			value_field: "challenge",
			id_field: "hookId",
			reply_field: "echo",
		},
	}
	const source = defineService(definition)
	const header = { "X-Challenge": "nonce-1234" }
	const body = { challenge: "nonce-1234", hookId: 1234 }
	/** @param {unknown} json @param {Record<string, string>} [headers] @param {string} [id] */
	const respond = (json, headers = header, id = "1234") =>
		subscriptions.answerActivationChallenge(
			source,
			{
				headers: new Headers(headers),
				body: new TextEncoder().encode(JSON.stringify(json)),
			},
			id,
		)
	assert.deepEqual(subscriptions.activationChallengeHeaders(source), ["x-challenge"])
	assert.deepEqual(respond(body), { echo: "nonce-1234" })
	assert.equal(respond(body, {}, "1234"), null)
	assert.equal(respond(body, header, "5678"), null)
	assert.equal(respond({ ...body, challenge: "different" }), null)
	assert.equal(respond({ ...body, event: "issued" }), null)
	assert.equal(respond(body, { "X-Challenge": "nonce-1234,nonce-1234" }), null)
	assert.equal(respond({ ...body, challenge: "a".repeat(4097) }), null)
})

void test("a declared integer input stays text in paths and becomes a JSON number in bodies", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.inputs.push({ id: "resource_id", label: "Resource", body_type: "integer" })
	subscribe.request = "POST /resources/{resource_id}/hooks"
	subscribe.body.resource = "{resource_id}"
	subscribe.body.config.source = "resource-{resource_id}"
	const source = defineService(definition)
	const options = {
		url: endpoint,
		inputs: { ...inputs, resource_id: "1234" },
		events: ["issues"],
		secret: "fixture",
	}
	const created = subscribeRequest(source, options).request
	assert.equal(new URL(created.url).pathname, "/resources/1234/hooks")
	const body = /** @type {any} */ (await created.json())
	assert.equal(body.resource, 1234)
	assert.equal(body.config.source, "resource-1234")
	for (const resource_id of ["01", "1e3", "+1", "1.5", "9007199254740992"]) {
		assert.throws(
			() => subscribeRequest(source, { ...options, inputs: { ...inputs, resource_id } }),
			/resource_id/u,
		)
	}
	const changed = /** @type {any} */ (structuredClone(definition))
	changed.reference.surfaces.events.subscribe.inputs.at(-1).body_type = "object"
	assert.throws(() => defineService(changed), /body_type/u)
})

void test("subscription headers opt in to checked API settings for every request", () => {
	const source = /** @type {any} */ (structuredClone(github))
	source.reference.settings = [
		{ id: "team", label: "Team", pattern: "^[a-z]+$", default: "default" },
	]
	const { api, events } = source.reference.surfaces
	api.headers = { "X-Team": "{team}", "X-Api-Version": "stable", "X-Unselected": "ignored" }
	events.subscribe.api_headers = ["x-team", "X-Api-Version"]
	events.subscribe.renew = {
		request: "PATCH /repos/{owner}/{repo}/hooks/{subscription_id}",
		body: { active: true },
	}
	const options = { url: endpoint, events: ["issue_comment"], secret: "fixture-secret", inputs }
	const binding = { id: "5", inputs, settings: { team: "example" } }

	assert.equal(subscribeRequest(source, options).request.headers.get("x-team"), "default")
	for (const request of [
		subscribeRequest(source, { ...options, settings: binding.settings }).request,
		renewRequest(source, binding),
		unsubscribeRequest(source, binding),
	]) {
		assert.equal(request.headers.get("x-team"), "example")
		assert.equal(request.headers.get("x-api-version"), "stable")
		assert.equal(request.headers.has("x-unselected"), false)
		assert.equal(request.headers.has("authorization"), false)
	}

	assert.throws(
		() => subscribeRequest(source, { ...options, settings: { team: "not allowed" } }),
		/Invalid setting: team/u,
	)
	assert.throws(
		() => unsubscribeRequest(source, { ...binding, settings: { team: "" } }),
		/Missing setting: team/u,
	)
})

void test("subscription header selection rejects credentials, undeclared inputs, and secret settings", () => {
	const source = /** @type {any} */ (structuredClone(github))
	source.reference.settings = [{ id: "private_value", label: "Secret", secret: true }]
	const { api, events } = source.reference.surfaces
	api.headers = {
		Authorization: "fixture",
		Cookie: "fixture",
		"X-Token": "fixture",
		"X-Other-Token": "fixture",
		"X-Undeclared": "{undeclared}",
		"X-Private": "{private_value}",
	}
	api.accepts.push({
		credential: "token",
		send: { header: "X-Token", value: "{token}", headers: { "X-Other-Token": "{other}" } },
	})
	const options = {
		url: endpoint,
		events: ["issue_comment"],
		secret: "fixture-secret",
		inputs,
		settings: { undeclared: "fixture", private_value: "fixture" },
	}

	for (const header of [
		"authorization",
		"cOoKiE",
		"X-Token",
		"x-other-token",
		"X-Undeclared",
		"X-Private",
		"X-Missing",
	]) {
		events.subscribe.api_headers = [header]
		assert.throws(() => subscribeRequest(source, options), /subscription API header/u, header)
	}
})

void test("subscription templates reject unresolved values during definition validation", () => {
	const invalid = [
		[
			"request",
			(subscribe) => {
				subscribe.request = "POST /teams/{undeclared}/hooks"
			},
		],
		[
			"body.config.url",
			(subscribe) => {
				subscribe.body.config.url = "{callback_url}"
			},
		],
		[
			"body.config.url",
			(subscribe) => {
				subscribe.body.config.url = "{settings.region}"
			},
		],
		[
			"renew.body.next",
			(subscribe) => {
				subscribe.renew = {
					request: "PATCH /hooks/{subscription_id}",
					body: { next: "{events_url}" },
				}
			},
		],
		[
			"unsubscribe_body.ids.0",
			(subscribe) => {
				subscribe.unsubscribe_body = { ids: ["{webhook_id}"] }
			},
		],
	]
	for (const [field, mutate] of /** @type {Array<[string, (subscribe: any) => void]>} */ (
		invalid
	)) {
		const source = /** @type {any} */ (structuredClone(github))
		source.reference.settings = [{ id: "region", label: "Region" }]
		mutate(source.reference.surfaces.events.subscribe)
		assert.throws(
			() => defineService(source),
			(error) =>
				error instanceof Error &&
				error.message.startsWith(`reference.surfaces.events.subscribe.${field}:`),
			field,
		)
	}
})

void test("registration request evidence requires exact HTTPS destinations and typed inputs", () => {
	const source = /** @type {any} */ (structuredClone(github))
	const example = source.reference.surfaces.events.subscribe.response_example
	example.request_url = endpoint
	example.request_events = ["issues"]
	delete example.cleanup_request
	const valid = {
		method: "POST",
		url: "https://api.github.com/repos/test-account/sample/hooks",
		inputs,
		secret: "fixture-secret",
		body: { config: { url: endpoint, secret: "fixture-secret" } },
	}
	example.request = valid
	assert.equal(defineService(source), source)
	for (const invalid of [
		{ ...valid, url: "http://api.github.com/repos/test-account/sample/hooks" },
		{ ...valid, method: "" },
		{ ...valid, inputs: { owner: 1 } },
		{ ...valid, settings: [] },
		{ ...valid, body: false },
		{ ...valid, headers: { accept: true } },
	]) {
		example.request = invalid
		assert.throws(() => defineService(source), /response_example\.request/u)
	}
	example.request = valid
	const cleanup = { method: "DELETE", url: `${valid.url}/fixture-id` }
	example.cleanup_request = cleanup
	assert.equal(defineService(source), source)
	for (const invalid of [
		{ ...cleanup, inputs },
		{ ...cleanup, url: `${valid.url}/{unresolved}` },
	]) {
		example.cleanup_request = invalid
		assert.throws(() => defineService(source), /response_example\.cleanup_request/u)
	}
	example.cleanup_request = cleanup
	const cleanupResponse = { source: "https://docs.example.com/remove", status: 204 }
	example.cleanup_response = cleanupResponse
	assert.equal(defineService(source), source)
	for (const invalid of [
		{ ...cleanupResponse, status: 302 },
		{ ...cleanupResponse, status: 200.5 },
		{ ...cleanupResponse, body: {} },
		{ ...cleanupResponse, source: "http://docs.example.com/remove" },
	]) {
		example.cleanup_response = invalid
		assert.throws(() => defineService(source), /response_example\.cleanup_response/u)
	}
	delete example.cleanup_response
	delete example.request
	assert.throws(() => defineService(source), /response_example\.cleanup_request/u)
	example.request = valid
	const activation = {
		source: "https://docs.example.com/activate",
		request: { ...cleanup, method: "PATCH", body: { active: true } },
		body: { active: true, id: "fixture-id" },
	}
	example.activation = activation
	assert.throws(() => defineService(source), /response_example\.activation/u)
	const { subscribe } = source.reference.surfaces.events
	subscribe.response_callback_url = "config.url"
	subscribe.activate = {
		create_expect: { active: false },
		request: "PATCH /repos/{owner}/{repo}/hooks/{subscription_id}",
		body: { active: true },
		response_id: "id",
		expect: { active: true },
	}
	assert.equal(defineService(source), source)
	for (const invalid of [
		{ ...activation, request: { ...activation.request, url: `${valid.url}/{unresolved}` } },
		{ ...activation, body: [] },
		{ ...activation, source: null },
	]) {
		example.activation = invalid
		assert.throws(() => defineService(source), /response_example\.activation/u)
	}
})

void test("a held signing secret cannot be sent in a registration request", () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.secret = { held: true }
	assert.throws(() => defineService(definition), /subscribe\.body.*unavailable subscription value/u)
	assert.throws(
		() =>
			subscribeRequest(definition, {
				url: endpoint,
				inputs,
				events: ["issues"],
				secret: "held-key",
			}),
		/secret/iu,
	)
})

void test("receipt conditions can require present empty lists despite HTTP success", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.expect = { "result.errors": [] }
	subscribe.unsubscribe_expect = { "result.errors": [] }
	const source = defineService(definition)
	const success = { id: 42, config: { url: endpoint }, events: ["issues"], result: { errors: [] } }
	const registration = { expectedCallbackUrl: endpoint, expectedEvents: ["issues"] }
	assert.equal((await readSubscription(source, Response.json(success), registration)).id, "42")
	assert.equal(await subscriptions.readUnsubscribe(source, Response.json(success)), true)
	for (const result of [
		{ errors: [{ message: "denied" }] },
		{ errors: {} },
		{},
		{ errors: null },
	]) {
		const response = { ...success, result }
		await assert.rejects(
			readSubscription(source, Response.json(response), registration),
			/invalid subscription response/iu,
		)
		assert.equal(await subscriptions.readUnsubscribe(source, Response.json(response)), false)
	}
	for (const expect of [{ "result.errors": ["denied"] }, { "result.errors": {} }]) {
		subscribe.expect = expect
		assert.throws(() => defineService(definition), /subscribe\.expect/u)
	}
})

void test("a signing secret lookup uses the created resource ID and requires an explicit host capability", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.secret = {
		retrieve: {
			request: "GET /hooks/{subscription_id}/key",
			field: "key.value",
			expect: { "key.kind": "hmac" },
		},
	}
	delete subscribe.body.config.secret
	delete subscribe.response_example
	const source = defineService(definition)
	assert.equal(subscriptions.subscriptionSetup(source), null)
	assert.equal(
		subscriptions.subscriptionSetup(source, { retrieveSecret: true })?.secret,
		"retrieved",
	)
	assert.equal(subscriptions.subscriptionEvent(source, "issues.opened"), null)
	assert.equal(
		subscriptions.subscriptionEvent(source, "issues.opened", { retrieveSecret: true }),
		"issues",
	)
	assert.equal(
		subscribeRequest(source, { url: endpoint, inputs, events: ["issues"] }).secret,
		"retrieved",
	)
	const receipt = await readSubscription(
		source,
		Response.json({ id: 1234, config: { url: endpoint }, events: ["issues"] }),
		{
			expectedCallbackUrl: endpoint,
			expectedEvents: ["issues"],
		},
	)
	assert.deepEqual(receipt, { id: "1234", secret: null, expiresAt: null })
	const request = subscriptions.subscriptionSecretRequest(source, receipt)
	assert.equal(request?.method, "GET")
	assert.equal(request?.url, "https://api.github.com/hooks/1234/key")
	assert.equal(request?.redirect, "manual")
	assert.equal(request?.headers.has("authorization"), false)
	assert.equal(request?.body, null)
	assert.equal(subscriptions.subscriptionSecretRequest(source, { id: null }), null)
	assert.throws(
		() => subscriptions.subscriptionSecretRequest(source, { id: "../different" }),
		/input/iu,
	)
	const valid = { key: { kind: "hmac", value: "fixture-secret" } }
	assert.equal(
		await subscriptions.readSubscriptionSecret(source, Response.json(valid)),
		"fixture-secret",
	)
	for (const response of [
		Response.json({ key: { kind: "other", value: "fixture-secret" } }),
		Response.json({ key: { kind: "hmac", value: "" } }),
		Response.json(valid, { status: 403 }),
		new Response("broken json"),
	]) {
		assert.equal(await subscriptions.readSubscriptionSecret(source, response), null)
	}
	const goodRule = subscribe.secret.retrieve
	const redirected = Object.defineProperty(Response.json(valid), "redirected", { value: true })
	assert.equal(await subscriptions.readSubscriptionSecret(source, redirected), null)
	for (const request of [
		"POST /hooks/{subscription_id}/key",
		"GET /hooks?key={subscription_id}",
		"GET //elsewhere/{subscription_id}",
	]) {
		subscribe.secret.retrieve = { ...goodRule, request }
		assert.throws(() => defineService(definition), /subscribe\.secret\.retrieve/u)
	}
	subscribe.secret.retrieve = goodRule
	for (const extra of [{ held: true }, { generate: true }, { from_response: "{key.value}" }]) {
		subscribe.secret = { retrieve: goodRule, ...extra }
		assert.throws(() => defineService(definition), /subscribe\.secret\.retrieve/u)
	}
})

void test("a source can keep verified delivery events outside managed registration", async () => {
	const draft = /** @type {any} */ (structuredClone(github))
	const events = draft.reference.surfaces.events
	events.subscribe.event_types = ["issue_comment"]
	events.types.find((event) => event.type === "issue_comment").subscribe_as = "comment_alias"
	const source = defineService(draft)
	assert.deepEqual(subscriptions.subscriptionSetup(source).events, ["issue_comment"])
	assert.equal(subscriptions.subscriptionEvent(source, "issue_comment.created"), "issue_comment")
	assert.equal(subscriptions.subscriptionEvent(source, "pull_request.opened"), null)
	const options = { url: endpoint, inputs, secret: "fixture-secret" }
	const request = subscribeRequest(source, { ...options, events: ["issue_comment"] }).request
	assert.deepEqual(/** @type {any} */ (await request.json()).events, ["comment_alias"])
	assert.throws(
		() => subscribeRequest(source, { ...options, events: ["pull_request"] }),
		/Unknown subscription event/u,
	)

	for (const unsupported of [
		[],
		["issue_comment", "issue_comment"],
		["unknown"],
		"issue_comment",
	]) {
		events.subscribe.event_types = unsupported
		assert.throws(() => defineService(draft), /subscribe\.event_types/u)
	}
})

void test("subscription API header names must be valid HTTP field names", () => {
	const source = /** @type {any} */ (structuredClone(github))
	const { api, events } = source.reference.surfaces
	api.headers = { "X-Bad Header": "fixture" }
	events.subscribe.api_headers = ["X-Bad Header"]
	const options = { url: endpoint, events: ["issue_comment"], secret: "fixture-secret", inputs }

	assert.throws(
		() => subscribeRequest(source, options),
		/Invalid subscription API header: X-Bad Header/u,
	)
})

void test("subscription headers preserve the HTTP transport and JSON media type", async () => {
	const source = /** @type {any} */ (structuredClone(github))
	source.reference.settings = [{ id: "content_type", label: "Content type" }]
	const { api, events } = source.reference.surfaces
	const options = {
		url: endpoint,
		events: ["issue_comment"],
		secret: "fixture-secret",
		inputs,
		settings: { content_type: "application/json" },
	}
	for (const name of [
		"Connection",
		"Keep-Alive",
		"TE",
		"Trailer",
		"Upgrade",
		"Host",
		"Content-Length",
		"Transfer-Encoding",
	]) {
		api.headers = { [name]: "fixture" }
		events.subscribe.api_headers = [name]
		assert.throws(() => subscribeRequest(source, options), /Invalid subscription API header/u, name)
	}

	events.subscribe.api_headers = ["Content-Type"]
	for (const type of [
		"text/plain",
		"application/x-www-form-urlencoded",
		"{content_type}",
		"application/+json",
		"text/example+json",
		"application/example+json; charset=utf-8",
	]) {
		api.headers = { "Content-Type": type }
		assert.throws(() => subscribeRequest(source, options), /Invalid subscription API header/u, type)
	}
	for (const type of [
		"application/json",
		"application/vnd.api+json",
		"application/vnd.example+json",
	]) {
		api.headers = { "Content-Type": type, Accept: type }
		events.subscribe.api_headers = ["Content-Type", "Accept"]
		const request = subscribeRequest(source, options).request
		assert.equal(request.headers.get("content-type"), type)
		assert.equal(request.headers.get("accept"), type)
		assert.equal(request.headers.has("authorization"), false)
		assert.equal(request.redirect, "manual")
		assert.deepEqual(await request.json(), {
			name: "web",
			active: true,
			events: ["issue_comment"],
			config: { url: endpoint, content_type: "json", secret: options.secret },
		})
		const remove = unsubscribeRequest(source, { id: "5", inputs, settings: options.settings })
		assert.equal(remove.headers.get("accept"), type)
		assert.equal(remove.body, null)
	}
})

const privateAgentMail = { ...agentmail, id: "private-agentmail" }
const agentMailSources = ["agentmail", privateAgentMail]

void test("AgentMail builds the documented organization webhook requests for curated and private sources", async () => {
	const setup = subscriptions.subscriptionSetup("agentmail")
	assert.ok(setup)
	assert.deepEqual(setup, subscriptions.subscriptionSetup(privateAgentMail))
	assert.equal(setup.credential, "api_key")
	assert.deepEqual(setup.send, { header: "Authorization", value: "Bearer {token}" })
	assert.deepEqual(setup.inputs, [])
	assert.deepEqual(
		setup.events,
		agentmail.reference.surfaces.events.types.map(({ type }) => type),
	)
	assert.equal(setup.secret, "returned")
	assert.equal(setup.canRemove, true)
	assert.equal(setup.canRenew, false)

	const { response_example } = agentmail.reference.surfaces.events.subscribe
	for (const source of agentMailSources) {
		for (const [
			settings,
			host,
		] of /** @type {Array<[Record<string, string> | undefined, string]>} */ ([
			[undefined, "api.agentmail.to"],
			[{ region: "eu" }, "api.agentmail.eu"],
		])) {
			const registration = subscribeRequest(source, {
				url: endpoint,
				events: ["message.received", "message.sent", "message.received"],
				settings,
			})
			assert.equal(registration.credential, "api_key")
			assert.equal(registration.secret, "returned")
			assert.equal(registration.request.method, "POST")
			assert.equal(registration.request.url, `https://${host}/v0/webhooks`)
			assert.equal(registration.request.redirect, "manual")
			assert.equal(registration.request.headers.has("authorization"), false)
			assert.equal(registration.request.headers.get("content-type"), "application/json")
			assert.deepEqual(await registration.request.json(), {
				url: endpoint,
				event_types: ["message.received", "message.sent"],
			})

			const receipt = await readSubscription(
				source,
				Response.json(response_example.body, { status: 200 }),
			)
			assert.deepEqual(receipt, { id: "webhook_id", secret: "secret", expiresAt: null })
			const binding = { id: receipt.id, settings }
			const remove = unsubscribeRequest(source, binding)
			assert.equal(remove.method, "DELETE")
			assert.equal(remove.url, `https://${host}/v0/webhooks/webhook_id`)
			assert.equal(remove.redirect, "manual")
			assert.equal(remove.headers.has("authorization"), false)
			assert.equal(remove.body, null)
			assert.equal(renewRequest(source, binding), null)
		}
	}
})

void test("AgentMail refuses empty or unsupported selections and incomplete registration receipts", async () => {
	const invalid = /** @type {any} */ (structuredClone(privateAgentMail))
	invalid.reference.surfaces.events.subscribe.require_events = "true"
	assert.throws(() => defineService(invalid), /require_events: expected a boolean/u)
	for (const source of agentMailSources) {
		assert.throws(
			() => subscribeRequest(source, { url: endpoint, events: [] }),
			/select at least one subscription event/iu,
		)
		assert.throws(
			() => subscribeRequest(source, { url: endpoint, events: ["message.received.spam"] }),
			/unknown subscription event/iu,
		)
		for (const body of [
			{ webhook_id: "webhook_id", secret: "secret", enabled: false },
			{ webhook_id: "webhook_id", enabled: true },
			{ secret: "secret", enabled: true },
		]) {
			await assert.rejects(
				readSubscription(source, Response.json(body)),
				/invalid subscription response/iu,
			)
		}
	}
})

void test("URL template arguments cannot change the destination or resource path", async () => {
	for (const owner of [
		"..",
		"x/../../",
		"x%2fy",
		String.raw`other\path`,
		"user?key=value",
		"x#new",
		"",
		" x ",
	]) {
		assert.throws(
			() =>
				subscribeRequest("github", {
					url: endpoint,
					inputs: { ...inputs, owner },
					events: ["pull_request"],
					secret: "sample",
					nowMs,
				}),
			/input/u,
		)
	}
	assert.throws(
		() =>
			subscribeRequest("github", {
				url: "http://127.0.0.1/test",
				inputs,
				events: ["pull_request"],
				secret: "sample",
				nowMs,
			}),
		/HTTPS/u,
	)
	assert.throws(() => unsubscribeRequest("github", { id: "../other", inputs }), /input/u)
	await assert.rejects(
		readSubscription("resend", Response.json({ error: "sensitive" }, { status: 401 }), { nowMs }),
		/subscription response/u,
	)
})

/**
 * @param {Request | null} request
 * @param {{method: string, url: string, headers?: Readonly<Record<string, string>>, body?: unknown}} expected
 * @param {string | undefined} credentialHeader
 * @param {string} label
 */
async function assertRequestExample(request, expected, credentialHeader, label) {
	assert.ok(request, label)
	assert.equal(request.method, expected.method, label)
	assert.equal(request.url, expected.url, label)
	assert.equal(request.redirect, "manual", label)
	assert.equal(request.headers.has("authorization"), false, label)
	if (credentialHeader !== undefined) {
		assert.equal(request.headers.has(credentialHeader), false, label)
	}
	for (const [name, value] of Object.entries(expected.headers ?? {})) {
		assert.equal(request.headers.get(name), value, `${label}: ${name}`)
	}
	if (expected.body === undefined) {
		assert.equal(request.body, null, label)
	} else if (typeof expected.body === "string") {
		assert.equal(await request.text(), expected.body, label)
	} else {
		assert.deepEqual(await request.json(), expected.body, label)
	}
}

/** Find receipt fields that echo a request value in a documented example.
 * @param {unknown} value
 * @param {(field: unknown) => boolean} matches
 * @param {string} [path]
 * @returns {string[]}
 */
function receiptPaths(value, matches, path = "") {
	if (matches(value)) {
		return path === "" ? [] : [path]
	}
	if (value === null || typeof value !== "object" || Array.isArray(value)) {
		return []
	}
	return Object.entries(value).flatMap(([key, entry]) =>
		receiptPaths(entry, matches, path === "" ? key : `${path}.${key}`),
	)
}

/** @param {unknown} value @param {Set<string>} requested */
function echoesEventSelection(value, requested) {
	if (!Array.isArray(value) || value.length !== requested.size) {
		return false
	}
	/** @param {unknown[]} events */
	const matches = (events) =>
		new Set(events).size === requested.size &&
		events.every((event) => typeof event === "string" && requested.has(event))
	if (matches(value)) {
		return true
	}
	const records = value.map((entry) =>
		entry !== null && typeof entry === "object" && !Array.isArray(entry)
			? Object.fromEntries(Object.entries(entry))
			: null,
	)
	const first = records[0]
	return (
		first !== null &&
		first !== undefined &&
		Object.keys(first).some((field) => matches(records.map((entry) => entry?.[field])))
	)
}

/** @param {unknown} value @param {Set<string>} requested */
function echoesEventFlags(value, requested) {
	if (value === null || typeof value !== "object" || Array.isArray(value)) {
		return false
	}
	const flags = Object.entries(value)
	if (flags.some(([, enabled]) => typeof enabled !== "boolean")) {
		return false
	}
	const enabled = flags.filter(([, on]) => on).map(([name]) => name)
	return enabled.length === requested.size && enabled.every((name) => requested.has(name))
}

void test("catalog registration fixtures parse with no API credential or transport", async () => {
	/** @type {Array<[string, import("@checkfu/integrations/subscriptions").SubscriptionDefinition]>} */
	const recipes = Object.entries(catalogRecipes)
	for (const [id, { subscribe, types, provisioningAcknowledgement }] of recipes) {
		const { default: definition } = await import(`@checkfu/integrations/services/${id}`)
		const example = definition.reference.surfaces.events.subscribe.response_example
		assert.ok(example, id)
		if (subscribe.activate !== undefined) {
			assert.ok(example.activation, `${id} activation fixture`)
			assert.ok(example.cleanup_response, `${id} cleanup response fixture`)
		}
		if (subscribe.renew !== undefined) {
			assert.ok(example.renewal, `${id} renewal fixture`)
		}
		if (subscribe.secret.retrieve !== undefined) {
			assert.ok(example.secret_retrieval, `${id} secret retrieval fixture`)
		}
		if (subscribe.activate?.confirm !== undefined) {
			assert.ok(example.activation?.confirmation, `${id} activation confirmation fixture`)
		}
		if (subscribe.activate?.get_challenge !== undefined) {
			assert.ok(example.activation?.verification, `${id} verification GET fixture`)
		}
		if (subscribe.deactivate !== undefined) {
			assert.ok(example.deactivation, `${id} deactivation fixture`)
		}
		const capabilities = /** @type {const} */ ({
			retrieveSecret: true,
			confirmActivation: true,
			verifyActivationGet: true,
			deactivateBeforeRemoval: true,
			acknowledgeProvisioning: true,
		})
		if (provisioningAcknowledgement) {
			assert.equal(subscriptions.subscriptionSetup(id), null, id)
			assert.equal(
				subscriptions.subscriptionSetup(id, capabilities)?.requiresProvisioningAcknowledgement,
				true,
				id,
			)
			assert.equal(manualWebhookSetup(id), null, id)
			assert.ok(manualWebhookSetup(id, capabilities)?.events.length > 0, id)
		}
		const { body } = example
		if (example.request_url !== undefined) {
			const echoed = receiptPaths(body, (value) => value === example.request_url)
			if (echoed.length > 0) {
				assert.ok(
					subscribe.response_callback_url !== undefined &&
						echoed.includes(subscribe.response_callback_url),
					`${id}: declare the echoed callback field (${echoed.join(", ")})`,
				)
			}
		}
		if (example.request_events !== undefined && example.request_events.length > 0) {
			const requested = new Set(
				example.request_events.map(
					(event) => types?.find((type) => type.type === event)?.subscribe_as ?? event,
				),
			)
			const flagNames = types?.map(({ subscribe_as }) => subscribe_as?.split(".").at(-1)) ?? []
			const flags =
				subscribe.types_as === "flags" &&
				flagNames.length === new Set(flagNames).size &&
				!flagNames.includes(undefined)
					? new Set([...requested].map((name) => name.slice(name.lastIndexOf(".") + 1)))
					: null
			const echoed = receiptPaths(
				body,
				(value) =>
					echoesEventSelection(value, requested) ||
					(flags !== null && echoesEventFlags(value, flags)),
			)
			if (echoed.length > 0) {
				assert.ok(
					subscribe.response_events !== undefined && echoed.includes(subscribe.response_events),
					`${id}: declare the echoed event list (${echoed.join(", ")})`,
				)
			}
		}
		let verifiedAccount
		if (subscribe.account_check === true) {
			const check = definition.reference.surfaces.api.check.examples.find(
				(fixture) => fixture.credential === subscribe.credential,
			)
			assert.ok(check, id)
			const selected = check.response.account
			assert.ok(selected && subscribe.account_input, id)
			const options = {
				url: endpoint,
				events: [subscriptions.subscriptionSetup(id, capabilities).events[0]],
				inputs: { [subscribe.account_input]: selected },
				settings: check.settings,
			}
			for (const source of [id, definition]) {
				const preflight = subscriptions.subscriptionAccountRequest(source, options)
				assert.equal(preflight.expectedAccount, selected, id)
				assert.equal(preflight.request.method, "GET", id)
				assert.equal(preflight.request.url, check.request.url, id)
				assert.equal(preflight.request.redirect, "manual", id)
				assert.equal(preflight.request.headers.has("authorization"), false, id)
				const outcome = await readCheck(source, Response.json(check.response.body))
				assert.deepEqual(outcome, { ok: true, account: selected }, id)
				assert.throws(() => subscribeRequest(source, options), /verify the selected account/iu, id)
				assert.throws(
					() => subscribeRequest(source, options, "different-account"),
					/verify the selected account/iu,
					id,
				)
				assert.equal(subscribeRequest(source, options, selected).request.method, "POST", id)
				await assert.rejects(readSubscription(source, Response.json(body)), /did not confirm/iu, id)
				await assert.rejects(
					readSubscription(source, Response.json(body), { verifiedAccount: "different-account" }),
					/did not confirm/iu,
					id,
				)
			}
			verifiedAccount = selected
		}
		const createdAt = example.request?.at === undefined ? nowMs : Date.parse(example.request.at)
		const readFixture = (source, payload = body) =>
			readSubscription(source, Response.json(payload), {
				nowMs: createdAt,
				verifiedAccount,
				expectedCallbackUrl: example.request_url,
				expectedEvents: example.request_events,
				expectedInputs: example.request?.inputs,
			})
		const receipt = await readFixture(id)
		const field = (expression) =>
			expression
				?.slice(1, -1)
				.split(".")
				.reduce((value, key) => value?.[key], body) ?? null
		const receiptId = field(subscribe.id)
		const expiry =
			subscribe.expires_at === undefined
				? subscribe.lasts_seconds === undefined
					? null
					: createdAt + 1000 * subscribe.lasts_seconds
				: field(subscribe.expires_at)
		const expected = {
			id: receiptId === null ? null : String(receiptId),
			secret: field(subscribe.secret.from_response),
			expiresAt: expiry === null ? null : new Date(expiry).toISOString(),
		}
		assert.deepEqual(receipt, expected, id)
		assert.deepEqual(await readFixture(definition), expected, id)
		if (subscribe.id !== undefined) {
			const missingId = structuredClone(body)
			const path = subscribe.id.slice(1, -1).split(".")
			const owner = path.slice(0, -1).reduce((value, key) => value[key], missingId)
			owner[path.at(-1)] = null
			for (const source of [id, definition]) {
				await assert.rejects(readFixture(source, missingId), `${id}: missing receipt ID`)
			}
		}
		for (const [path, expectedValue] of Object.entries(subscribe.expect ?? {})) {
			const wrong = structuredClone(body)
			const fields = path.split(".")
			const owner = fields.slice(0, -1).reduce((parent, field) => parent[field], wrong)
			owner[fields.at(-1)] = expectedValue === false
			for (const source of [id, definition]) {
				await assert.rejects(
					readFixture(source, wrong),
					/invalid subscription response/iu,
					`${id}: ${path}`,
				)
			}
		}
		if (subscribe.response_callback_url !== undefined) {
			assert.ok(example.request_url, id)
			const otherCallback = new URL(example.request_url)
			otherCallback.pathname += "/mismatched-callback"
			const fields = subscribe.response_callback_url.split(".")
			for (const replacement of [otherCallback.href, null]) {
				const wrong = structuredClone(body)
				const owner = fields.slice(0, -1).reduce((parent, field) => parent[field], wrong)
				owner[fields.at(-1)] = replacement
				for (const source of [id, definition]) {
					await assert.rejects(
						readFixture(source, wrong),
						/invalid subscription response/iu,
						`${id}: callback receipt ${replacement === null ? "missing" : "mismatch"}`,
					)
				}
			}
		}
		if (subscribe.response_events !== undefined) {
			const wrong = structuredClone(body)
			const fields = subscribe.response_events.split(".")
			const owner = fields.slice(0, -1).reduce((parent, field) => parent[field], wrong)
			const key = fields.at(-1)
			const observed = owner[key]
			const format = subscribe.response_events_format
			const wrongEvent = "unrequested.fixture.event"
			let mismatch =
				Array.isArray(observed) && observed.length > 0
					? [
							typeof format === "object"
								? { ...observed[0], [format.item_field]: wrongEvent }
								: wrongEvent,
							...observed.slice(1),
						]
					: null
			if (format === "flags") {
				const enabled = Object.keys(observed).find((name) => observed[name] === true)
				mismatch = {
					...observed,
					...(enabled === undefined ? {} : { [enabled]: false }),
					[wrongEvent]: true,
				}
			}
			for (const replacement of new Set([mismatch, null])) {
				owner[key] = replacement
				for (const source of [id, definition]) {
					await assert.rejects(
						readFixture(source, wrong),
						/invalid subscription response/iu,
						`${id}: event receipt ${replacement === null ? "missing" : "mismatch"}`,
					)
				}
			}
		}
		if (subscribe.response_account !== undefined && subscribe.account_check !== true) {
			const wrong = structuredClone(body)
			const fields = subscribe.response_account.split(".")
			const owner = fields.slice(0, -1).reduce((parent, field) => parent[field], wrong)
			owner[fields.at(-1)] = "wrong-account"
			for (const source of [id, definition]) {
				await assert.rejects(readFixture(source, wrong), /did not confirm/iu, id)
			}
		}
		const expectedRequest = example.request
		if (expectedRequest === undefined) {
			continue
		}
		if (subscribe.types_as === "flags") {
			const changed = structuredClone(definition)
			const rules = changed.reference.surfaces.events.types
			const event = rules.find(({ type }) => type === example.request_events?.[0])
			assert.ok(event?.subscribe_as, id)
			changed.reference.surfaces.events.subscribe.body = {
				...changed.reference.surfaces.events.subscribe.body,
				fixture_scalar: true,
			}
			const options = {
				url: example.request_url,
				events: example.request_events,
				inputs: expectedRequest.inputs,
				settings: expectedRequest.settings,
				secret: expectedRequest.secret,
				nowMs: createdAt,
			}
			for (const invalidFlag of [
				undefined,
				"constructor.prototype.active",
				"fixture_scalar.child",
			]) {
				if (invalidFlag === undefined) {
					delete event.subscribe_as
				} else {
					event.subscribe_as = invalidFlag
				}
				assert.throws(
					() => subscribeRequest(changed, options, verifiedAccount),
					/subscription event flag/u,
					id,
				)
			}
		}
		for (const source of [id, definition]) {
			const options = {
				url: example.request_url,
				events: example.request_events,
				inputs: expectedRequest.inputs,
				settings: expectedRequest.settings,
				secret: expectedRequest.secret,
				nowMs: createdAt,
			}
			const setup = subscriptions.subscriptionSetup(source, capabilities)
			assert.ok(setup, id)
			const { request, credential, secret } = subscribeRequest(source, options, verifiedAccount)
			assert.equal(credential, subscribe.credential, id)
			assert.equal(secret, subscribe.secret.held ? "held" : setup.secret, id)
			const credentialHeader =
				setup.send !== null && "header" in setup.send ? setup.send.header : undefined
			await assertRequestExample(request, expectedRequest, credentialHeader, id)
			if (types !== undefined) {
				assert.throws(
					() =>
						subscribeRequest(
							source,
							{ ...options, events: ["unrecognized.fixture.event"] },
							verifiedAccount,
						),
					/event/u,
					id,
				)
			}
			if (expectedRequest.secret !== undefined) {
				assert.throws(
					() => subscribeRequest(source, { ...options, secret: undefined }, verifiedAccount),
					/secret/u,
					id,
				)
			}
			for (const { id: field, pattern } of setup.inputs) {
				if (pattern === undefined) {
					continue
				}
				const constraint = new RegExp(pattern, "u")
				if (!constraint.test("0")) {
					const inputs = { ...options.inputs, [field]: "0" }
					assert.throws(
						() => subscribeRequest(source, { ...options, inputs }, verifiedAccount),
						/input/iu,
						`${id}: ${field}`,
					)
				}
			}
			const binding = { ...receipt, inputs: options.inputs, settings: options.settings }
			const retrieval = example.secret_retrieval
			if (retrieval !== undefined) {
				await assertRequestExample(
					subscriptions.subscriptionSecretRequest(source, binding),
					retrieval.request,
					credentialHeader,
					`${id} secret retrieval`,
				)
				assert.equal(
					await subscriptions.readSubscriptionSecret(source, Response.json(retrieval.body)),
					retrieval.secret,
					`${id} signing secret`,
				)
			}
			const activation = example.activation
			if (activation !== undefined) {
				await assertRequestExample(
					subscriptions.activateRequest(source, binding),
					activation.request,
					credentialHeader,
					`${id} activation`,
				)
				assert.ok(receipt.id, id)
				const verification = activation.verification
				if (verification !== undefined) {
					assert.ok(options.secret, id)
					const request = {
						method: "GET",
						headers: new Headers(verification.headers),
						body: new Uint8Array(),
					}
					assert.deepEqual(
						await subscriptions.answerActivationGetChallenge(source, request, options.secret),
						verification.body,
						`${id} verification GET`,
					)
				}
				const confirm = activation.confirmation
				if (confirm !== undefined) {
					assert.equal(
						await subscriptions.readActivationAcknowledgement(
							source,
							new Response(null, { status: confirm.acknowledgement_status }),
						),
						true,
						`${id} activation acknowledgement`,
					)
					await assertRequestExample(
						subscriptions.activationConfirmationRequest(source, binding),
						confirm.request,
						credentialHeader,
						`${id} activation confirmation`,
					)
				}
				assert.equal(
					await subscriptions.readActivation(source, Response.json(activation.body), {
						expectedSubscriptionId: receipt.id,
						expectedCallbackUrl: options.url,
					}),
					true,
					`${id} activation receipt`,
				)
			}
			let deactivated
			if (example.deactivation !== undefined) {
				assert.ok(receipt.id, id)
				assert.equal(unsubscribeRequest(source, binding), null, `${id} removal before deactivation`)
				await assertRequestExample(
					subscriptions.deactivateRequest(source, binding),
					example.deactivation.request,
					credentialHeader,
					`${id} deactivation`,
				)
				deactivated = await subscriptions.readDeactivation(
					source,
					Response.json(example.deactivation.body),
					receipt.id,
				)
				assert.ok(deactivated, `${id} deactivation receipt`)
			}
			if (example.cleanup_request !== undefined) {
				await assertRequestExample(
					unsubscribeRequest(source, binding, deactivated ?? undefined),
					example.cleanup_request,
					credentialHeader,
					`${id} cleanup`,
				)
			}
			const cleanup = example.cleanup_response
			if (cleanup !== undefined) {
				const response =
					cleanup.body === undefined
						? new Response(null, { status: cleanup.status })
						: Response.json(cleanup.body, { status: cleanup.status })
				assert.equal(
					await subscriptions.readUnsubscribe(source, response, {
						expectedSubscriptionId: receipt.id ?? undefined,
					}),
					true,
					`${id} cleanup receipt`,
				)
			}
			const renewal = example.renewal
			if (renewal === undefined) {
				assert.equal(renewRequest(source, binding), null, id)
			} else {
				assert.ok(receipt.id, id)
				const renewedAt = Date.parse(renewal.at)
				const request = renewRequest(source, { ...binding, nowMs: renewedAt })
				await assertRequestExample(request, renewal.request, credentialHeader, `${id} renewal`)
				assert.deepEqual(
					await readSubscription(source, Response.json(renewal.body), {
						phase: "renew",
						nowMs: renewedAt,
						expectedSubscriptionId: receipt.id,
					}),
					{ id: null, secret: null, expiresAt: renewal.expires_at },
					`${id} renewal receipt`,
				)
			}
		}
	}
})

void test("documented managed lifecycles reconcile a lost renewal acknowledgement and remove the same registration", async (t) => {
	/** @type {Array<[string, import("@checkfu/integrations/subscriptions").SubscriptionDefinition]>} */
	const recipes = Object.entries(catalogRecipes)
	let cases = 0
	for (const [id, { subscribe }] of recipes) {
		if (
			subscribe.renew?.response_id === undefined ||
			subscribe.activate !== undefined ||
			subscribe.deactivate !== undefined ||
			subscribe.account_check === true
		) {
			continue
		}
		const { default: definition } = await import(`@checkfu/integrations/services/${id}`)
		const example = definition.reference.surfaces.events.subscribe.response_example
		if (
			example?.request === undefined ||
			example.renewal === undefined ||
			example.cleanup_request === undefined ||
			example.cleanup_response === undefined
		) {
			continue
		}
		cases++
		const custom = defineService({ ...definition, id: `private-${id}` })
		for (const source of [id, custom]) {
			const name = typeof source === "string" ? source : source.id
			await t.test(name, async () => {
				const options = {
					nowMs: Date.parse(example.request.at),
					url: example.request_url,
					events: example.request_events,
					inputs: example.request.inputs,
					settings: example.request.settings,
					secret: example.request.secret,
				}
				const authorization = "Bearer fixture-managed-subscription"
				const upstream = managedRegistration(example, authorization)
				const withCredential = (request) => {
					assert.ok(request)
					assert.equal(request.headers.has("authorization"), false)
					const headers = new Headers(request.headers)
					headers.set("authorization", authorization)
					return new Request(request, { headers })
				}

				const prepared = subscribeRequest(source, options)
				assert.equal((await upstream.fetch(prepared.request)).status, 401)
				assert.deepEqual(upstream.calls, [])
				const registered = await readSubscription(
					source,
					await upstream.fetch(withCredential(prepared.request)),
					{
						nowMs: options.nowMs,
						expectedCallbackUrl: options.url,
						expectedEvents: options.events,
					},
				)
				const date = Date.parse(example.renewal.at)
				const binding = {
					id: registered.id,
					inputs: options.inputs,
					settings: options.settings,
					nowMs: date,
				}
				const request = () => withCredential(renewRequest(source, binding))
				assert.ok(binding.id)
				assert.ok(registered.expiresAt)
				assert.ok(Date.parse(registered.expiresAt) < Date.parse(example.renewal.expires_at))
				await assert.rejects(upstream.fetch(request()), /dropped the response after renewal/u)
				const state = { registered: true, expiration: example.renewal.expires_at, renewals: 1 }
				assert.deepEqual(upstream.snapshot(), state)
				const response = await upstream.fetch(request())
				await assert.rejects(
					readSubscription(source, response.clone(), {
						phase: "renew",
						nowMs: date,
						expectedSubscriptionId: "different-subscription",
					}),
					/invalid subscription response/iu,
				)
				const recovered = await readSubscription(source, response, {
					phase: "renew",
					nowMs: date,
					expectedSubscriptionId: binding.id,
				})
				assert.equal(recovered.expiresAt, example.renewal.expires_at)
				assert.deepEqual(upstream.snapshot(), state)

				const removal = await upstream.fetch(withCredential(unsubscribeRequest(source, binding)))
				assert.equal(
					await subscriptions.readUnsubscribe(source, removal, {
						expectedSubscriptionId: binding.id,
					}),
					true,
				)
				const duplicateRemoval = await upstream.fetch(
					withCredential(unsubscribeRequest(source, binding)),
				)
				assert.equal(duplicateRemoval.status, 404)
				await assert.rejects(
					readSubscription(source, await upstream.fetch(request()), {
						phase: "renew",
						nowMs: date,
						expectedSubscriptionId: binding.id,
					}),
					/invalid subscription response/iu,
				)
				assert.deepEqual(upstream.snapshot(), { registered: false, expiration: null, renewals: 1 })
				assert.deepEqual(upstream.calls, ["create", "renew", "renew", "remove", "remove", "renew"])
			})
		}
	}
	assert.ok(cases > 0, "No complete documented managed lifecycle examples")
})

void test("creation receipts preserve returned secrets and both finite and indefinite lifetimes", async () => {
	const example = airtable.reference.surfaces.events.subscribe.response_example
	assert.deepEqual(await readSubscription(airtable, Response.json(example.body), { nowMs }), {
		id: example.body.id,
		secret: example.body.macSecretBase64,
		expiresAt: example.body.expirationTime,
	})
	const receipt = await readSubscription(
		airtable,
		Response.json({ ...example.body, expirationTime: null }),
		{ nowMs },
	)
	assert.equal(receipt.expiresAt, null)
})

// https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0
void test("a declared renewal receipt confirms the original subscription ID", async () => {
	const definition = /** @type {any} */ (structuredClone(onedrive))
	definition.reference.surfaces.events.subscribe.renew.response_id = "id"
	const source = defineService({ ...definition, id: "custom-renewable" })
	const expiry = "2026-12-14T10:00:00.000Z"
	const original = { id: "fixture-original-hook", expirationDateTime: expiry }
	const options = {
		phase: /** @type {const} */ ("renew"),
		nowMs,
		expectedSubscriptionId: original.id,
	}
	assert.equal((await readSubscription(source, Response.json(original), options)).expiresAt, expiry)
	for (const receipt of [
		{ ...original, id: "fixture-different-hook" },
		{ expirationDateTime: expiry },
	]) {
		await assert.rejects(
			readSubscription(source, Response.json(receipt), options),
			/invalid subscription response/iu,
		)
	}
	assert.equal(
		(await readSubscription(source, Response.json({ id: original.id }), options)).expiresAt,
		null,
	)
	await assert.rejects(
		readSubscription(
			source,
			Response.json({ ...original, expirationDateTime: "unknown" }),
			options,
		),
		/invalid subscription response/iu,
	)
	await assert.rejects(
		readSubscription(source, Response.json(original), { phase: "renew", nowMs }),
		/invalid subscription response/iu,
	)
	await assert.rejects(
		readSubscription(source, Response.json({ expirationDateTime: expiry }), {
			...options,
			expectedSubscriptionId: /** @type {any} */ (null),
		}),
		/invalid subscription response/iu,
	)

	const fixture = definition.reference.surfaces.events.subscribe.response_example
	const renewal = fixture.renewal
	for (const invalid of [
		{ ...renewal, at: "2026-12-07" },
		{ ...renewal, at: "2026-11-31T17:00:00.000Z" },
		{ ...renewal, expires_at: "tomorrow" },
		{ ...renewal, at: "2026-12-07T11:00:00.000Z" },
	]) {
		fixture.renewal = invalid
		assert.throws(() => defineService(definition), /response_example\.renewal/u)
	}
	fixture.renewal = renewal
	const createdAt = fixture.request.at
	delete fixture.request.at
	assert.throws(() => defineService(definition), /response_example\.renewal/u)
	fixture.request.at = createdAt

	definition.reference.surfaces.events.subscribe.renew.response_id = "invalid..path"
	assert.throws(() => defineService(definition), /renew.response_id/u)
})

// The Bot API uses one webhook per bot and returns true in the result envelope.
// https://core.telegram.org/bots/api#setwebhook
// https://core.telegram.org/bots/api#deletewebhook
void test("Telegram prepares the bot's webhook lifecycle and checks the result envelope", async () => {
	const telegram = (await import("@checkfu/integrations/services/telegram")).default
	const options = {
		url: endpoint,
		events: ["message", "callback_query", "message"],
		secret: "receiver_fixture-secret",
	}
	for (const source of ["telegram", telegram]) {
		const prepared = subscribeRequest(source, options)
		assert.equal(prepared.request.url, "https://api.telegram.org/setWebhook")
		assert.equal(prepared.request.method, "POST")
		assert.equal(prepared.request.redirect, "manual")
		assert.equal(prepared.request.headers.has("authorization"), false)
		assert.equal(prepared.credential, "bot_token")
		assert.equal(prepared.secret, "supplied")
		assert.deepEqual(await prepared.request.json(), {
			url: endpoint,
			allowed_updates: ["message", "callback_query"],
			secret_token: options.secret,
		})
		assert.throws(
			() => subscribeRequest(source, { ...options, events: ["unknown_event"] }),
			/event/u,
		)
		for (const secret of [undefined, "a,b", "é", "x".repeat(257)]) {
			assert.throws(() => subscribeRequest(source, { ...options, secret }), /secret/u)
		}
		for (const body of [
			{ ok: false, result: true },
			{ ok: true, result: false },
			{ ok: true },
			{},
		]) {
			await assert.rejects(readSubscription(source, Response.json(body)), /response/u)
		}
		const receipt = await readSubscription(source, Response.json({ ok: true, result: true }))
		assert.deepEqual(receipt, { id: null, secret: null, expiresAt: null })
		assert.equal(renewRequest(source, receipt), null)
		const remove = unsubscribeRequest(source, receipt)
		assert.equal(remove.url, "https://api.telegram.org/deleteWebhook")
		assert.equal(remove.method, "POST")
		assert.equal(remove.body, null)
	}
})

// Mautic can create a disabled webhook when the user lacks publish permission.
// https://devdocs.mautic.org/en/7.3/rest_api/webhooks.html#create-webhook
void test("Mautic registration confirms publication before accepting the receipt", async () => {
	const settings = { host: "mautic.example.com" }
	const prepared = subscribeRequest("mautic", {
		url: endpoint,
		inputs: { name: "Contact updates" },
		events: ["mautic.lead_post_save_new"],
		secret: "example-signing-secret",
		settings,
	})
	assert.equal(prepared.request.url, "https://mautic.example.com/api/hooks/new")
	assert.equal(/** @type {any} */ (await prepared.request.json()).isPublished, true)
	for (const hook of [{ id: 2, isPublished: false }, { id: 2 }]) {
		await assert.rejects(
			readSubscription("mautic", Response.json({ hook }, { status: 201 })),
			/subscription response/u,
		)
	}
	const receipt = await readSubscription(
		"mautic",
		Response.json({ hook: { id: 2, isPublished: true } }, { status: 201 }),
	)
	assert.deepEqual(receipt, { id: "2", secret: null, expiresAt: null })
	assert.equal(
		unsubscribeRequest("mautic", { ...receipt, settings, inputs: { name: "Contact updates" } }).url,
		"https://mautic.example.com/api/hooks/2/delete",
	)
})

// https://developer.squareup.com/reference/square/webhook-subscriptions-api/create-webhook-subscription
void test("Square prepares creation and deletion and parses the returned signing key", async () => {
	const inputs = { name: "Invoices" }
	const events = ["invoice.published", "invoice.published"]
	const prepared = subscribeRequest("square", { url: endpoint, inputs, events })
	assert.equal(prepared.request.url, "https://connect.squareup.com/v2/webhooks/subscriptions")
	assert.equal(prepared.request.method, "POST")
	assert.equal(prepared.request.redirect, "manual")
	assert.equal(prepared.request.headers.has("authorization"), false)
	assert.equal(prepared.credential, "access_token")
	assert.equal(prepared.secret, "returned")
	assert.deepEqual(await prepared.request.json(), {
		subscription: {
			name: "Invoices",
			notification_url: endpoint,
			event_types: ["invoice.published"],
			api_version: "2026-11-18",
			enabled: true,
		},
	})
	assert.throws(
		() => subscribeRequest("square", { url: endpoint, inputs: { name: "" }, events }),
		/name/u,
	)
	assert.throws(
		() => subscribeRequest("square", { url: endpoint, inputs, events: ["unknown"] }),
		/event/u,
	)
	const subscription = {
		id: "fixture-subscription",
		signature_key: "fixture-signing-key",
		enabled: true,
		notification_url: endpoint,
		event_types: ["invoice.published"],
	}
	const registration = { expectedCallbackUrl: endpoint, expectedEvents: events }
	const receipt = await readSubscription("square", Response.json({ subscription }), registration)
	assert.deepEqual(receipt, {
		id: "fixture-subscription",
		secret: "fixture-signing-key",
		expiresAt: null,
	})
	for (const invalid of [
		{ ...subscription, enabled: false },
		{ ...subscription, id: null },
		{ ...subscription, signature_key: null },
	]) {
		await assert.rejects(
			readSubscription("square", Response.json({ subscription: invalid }), registration),
			/response|secret|id/u,
		)
	}
	const remove = unsubscribeRequest("square", { ...receipt, inputs })
	assert.equal(remove.method, "DELETE")
	assert.equal(
		remove.url,
		"https://connect.squareup.com/v2/webhooks/subscriptions/fixture-subscription",
	)
	assert.equal(remove.redirect, "manual")
	assert.equal(renewRequest("square", receipt), null)
})

void test("registration setup exposes the credential, inputs, events and lifecycle without a receipt", () => {
	const { subscriptionSetup } = subscriptions
	const gitHub = subscriptionSetup("github")
	assert.deepEqual(gitHub, subscriptionSetup(github))
	assert.equal(gitHub.credential, "token")
	assert.deepEqual(gitHub.send, { header: "Authorization", value: "Bearer {token}" })
	assert.deepEqual(
		gitHub.inputs.map(({ id }) => id),
		["owner", "repo"],
	)
	assert.ok(gitHub.events.includes("issues"))
	assert.equal(gitHub.secret, "supplied")
	assert.equal(gitHub.expires, false)
	assert.equal(gitHub.canRenew, false)
	assert.equal(gitHub.canRemove, true)
	assert.equal("request" in gitHub, false)
	assert.equal("accountInput" in gitHub, false)
	assert.equal("endpointInput" in gitHub, false)

	/** @type {Array<[string, import("@checkfu/integrations/subscriptions").SubscriptionDefinition]>} */
	const recipes = Object.entries(catalogRecipes)
	const renewable = recipes.filter(([, { subscribe }]) => subscribe.renew !== undefined)
	assert.ok(renewable.length > 0)
	for (const [id, { subscribe, types }] of renewable) {
		const setup = subscriptionSetup(id)
		assert.ok(setup, id)
		assert.deepEqual(setup.events, types?.map(({ type }) => type) ?? [], id)
		assert.equal(setup.canRenew, true, id)
		assert.equal(setup.canRemove, subscribe.unsubscribe !== undefined, id)
		assert.equal(
			setup.expires,
			subscribe.expires_at !== undefined || subscribe.lasts_seconds !== undefined,
			id,
		)
	}

	assert.equal(subscriptionSetup("square").secret, "returned")
	assert.deepEqual(subscriptionSetup("square").send, {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.equal(
		subscriptionSetup({
			...github,
			reference: {
				...github.reference,
				surfaces: {
					...github.reference.surfaces,
					api: { ...github.reference.surfaces.api, accepts: [{ credential: "token" }] },
				},
			},
		}).send,
		null,
	)
	assert.equal(subscriptionSetup("webhook"), null)
	assert.equal(subscriptionSetup("unknown"), null)
	assert.equal(
		subscriptionSetup({
			...github,
			reference: {
				...github.reference,
				surfaces: {
					...github.reference.surfaces,
					events: { ...github.reference.surfaces.events, subscribe: undefined },
				},
			},
		}),
		null,
	)
})

void test("registration setup identifies the directly used signed account input for curated and private sources", async () => {
	const privateTypeform = defineService({ ...typeform, id: "private-typeform" })
	const typeformSetup = subscriptions.subscriptionSetup("typeform")
	assert.equal(typeformSetup.accountInput, "form_id")
	assert.deepEqual(typeformSetup, subscriptions.subscriptionSetup(privateTypeform))

	const privateSource = /** @type {any} */ (structuredClone(privateTypeform))
	const { subscribe } = privateSource.reference.surfaces.events
	subscribe.request = "POST /webhooks/{tag}"
	subscribe.body.form = { id: "{form_id}" }
	assert.equal(
		subscriptions.subscriptionSetup(defineService(privateSource)).accountInput,
		"form_id",
	)
	const options = {
		url: endpoint,
		inputs: { form_id: "lT4Z3j", tag: "phoenix" },
		events: ["form_response"],
		secret: "fixture-secret",
	}
	for (const source of ["typeform", privateTypeform]) {
		assert.equal(
			subscribeRequest(source, options).request.url,
			"https://api.typeform.com/forms/lT4Z3j/webhooks/phoenix",
		)
	}
	assert.deepEqual(
		/** @type {any} */ (await subscribeRequest(privateSource, options).request.json()).form,
		{
			id: "lT4Z3j",
		},
	)
})

void test("registration account input rejects unverified accounts and inputs that cannot bind the create request", () => {
	const mutations = {
		"missing account": (_source, events) => {
			delete events.event_account
		},
		"unsigned account": (_source, events) => {
			events.event_account = "{header.x-form-id}"
		},
		"non-executable webhook": (source) => {
			delete source.surfaces.webhook
		},
		"shared token account": (_source, events) => {
			events.verify = { type: "token", header: "X-Hook-Token" }
		},
		"mixed coverage": (_source, events) => {
			events.event_account = "{header.webhook-id}"
			events.more_verify = [{ type: "standard_webhooks", tolerance_seconds: 300 }]
		},
		"missing API base": (source) => {
			delete source.reference.surfaces.api.base_url
		},
		"missing declared input": (_source, _events, subscribe) => {
			subscribe.account_input = "other"
		},
		"malformed name": (_source, _events, subscribe) => {
			subscribe.account_input = "form.id"
		},
		"non-string name": (_source, _events, subscribe) => {
			subscribe.account_input = 17
		},
		"duplicate input": (_source, _events, subscribe) => {
			subscribe.inputs.push(subscribe.inputs[0])
		},
		"secret input": (_source, _events, subscribe) => {
			subscribe.inputs[0].secret = true
		},
		"optional input": (_source, _events, subscribe) => {
			subscribe.inputs[0].required = false
		},
		"overridden input": (_source, _events, subscribe) => {
			subscribe.account_input = "secret"
			subscribe.inputs[0].id = "secret"
			subscribe.request = "PUT /forms/{secret}/webhooks/{tag}"
			subscribe.unsubscribe = "DELETE /webhooks/{subscription_id}"
		},
		"missing create request": (_source, _events, subscribe) => {
			delete subscribe.request
		},
		"input used only for removal": (_source, _events, subscribe) => {
			subscribe.request = "PUT /webhooks/{tag}"
		},
		"partial path segment": (_source, _events, subscribe) => {
			subscribe.request = "PUT /webhooks/form-{form_id}"
		},
		"query parameter only": (_source, _events, subscribe) => {
			subscribe.request = "PUT /webhooks/{tag}?form={form_id}"
		},
		"partial body value": (_source, _events, subscribe) => {
			subscribe.request = "PUT /webhooks/{tag}"
			subscribe.body.form = "form-{form_id}"
		},
	}
	for (const [label, mutate] of Object.entries(mutations)) {
		const source = /** @type {any} */ (structuredClone(typeform))
		const { events } = source.reference.surfaces
		events.subscribe.account_input = "form_id"
		mutate(source, events, events.subscribe)
		assert.throws(() => defineService(source), /account_input/u, label)
		assert.throws(() => subscriptions.subscriptionSetup(source), /account_input/u, label)
	}
})

void test("a registration-specific signing key can bind the selected signed account", async () => {
	const example = Object.entries(catalogRecipes).find(
		([, recipe]) =>
			/** @type {import("../dist/definition.js").WebhookSubscription} */ (recipe.subscribe)
				.account_via_signing_key === true,
	)
	assert.ok(example)
	const [id] = example
	const { default: catalogDefinition } = await import(`@checkfu/integrations/services/${id}`)
	const source = structuredClone(catalogDefinition)
	const { subscribe } = source.reference.surfaces.events
	const capabilities = /** @type {const} */ ({ confirmActivation: true, retrieveSecret: true })
	const definition = defineService(source)
	const setup = subscriptions.subscriptionSetup(definition, capabilities)
	assert.equal(setup?.accountInput, subscribe.account_input)
	assert.equal(setup?.secret, "retrieved")
	const fixture = subscribe.response_example
	const inputs = { ...fixture.request.inputs }
	const options = {
		url: fixture.request_url,
		events: fixture.request_events,
		settings: fixture.request.settings,
		inputs,
	}
	assert.deepEqual(await subscribeRequest(definition, options).request.json(), fixture.request.body)
	delete inputs[subscribe.account_input]
	assert.throws(() => subscribeRequest(definition, options), /Invalid subscription input/u)

	for (const [field, mutate] of Object.entries({
		"a manual signing key": (events) => {
			events.subscribe.secret = { held: true }
		},
		"an unsigned account": (events) => {
			delete events.field_formats.account
			events.event_account = "{header.x-account}"
		},
		"a receipt without its callback": (events) => {
			delete events.subscribe.response_callback_url
		},
		"a receipt without its events": (events) => {
			delete events.subscribe.response_events
		},
		"no disabled activation": (events) => {
			delete events.subscribe.activate
		},
		"a key lookup without a receipt ID": (events) => {
			events.subscribe.secret.retrieve.request = "GET /keys"
		},
		"a shared report value": (events) => {
			events.subscribe.response_account = "data.account"
		},
	})) {
		const invalid = structuredClone(source)
		delete invalid.reference.surfaces.events.subscribe.response_example
		mutate(invalid.reference.surfaces.events)
		assert.throws(
			() => defineService(invalid),
			/account_(?:input|via_signing_key)|secret\.retrieve|create_callback_url|fully signed JSON field/u,
			field,
		)
	}
})

void test("registration maps a routed event to its nearest documented subscription event", () => {
	assert.equal(subscriptions.subscriptionEvent("github", "issues.opened"), "issues")
	assert.equal(subscriptions.subscriptionEvent("resend", "email.delivered"), "email.delivered")
	assert.equal(subscriptions.subscriptionEvent("github", "email.delivered"), null)
	assert.equal(subscriptions.subscriptionEvent("airtable", "records.changed"), null)
	assert.equal(subscriptions.subscriptionEvent("unknown", "issues.opened"), null)
})

void test("registration setup identifies the endpoint input and cleans up through the documented receipt", async () => {
	const privateTypeform = defineService({ ...typeform, id: "private-typeform" })
	const setup = subscriptions.subscriptionSetup("typeform")
	assert.equal(setup.endpointInput, "tag")
	assert.equal(setup.accountInput, "form_id")
	assert.deepEqual(subscriptions.subscriptionSetup(privateTypeform), setup)

	const inputs = { form_id: "abc123", tag: "phoenix" }
	const options = { url: endpoint, inputs, events: ["form_response"], secret: "fixture-secret" }
	const { response_example } = typeform.reference.surfaces.events.subscribe
	for (const source of ["typeform", privateTypeform]) {
		const { request } = subscribeRequest(source, options)
		assert.equal(request.method, "PUT")
		assert.equal(request.url, "https://api.typeform.com/forms/abc123/webhooks/phoenix")
		const receipt = await readSubscription(
			source,
			Response.json({ ...response_example.body, url: options.url }),
			{
				expectedCallbackUrl: options.url,
				expectedEvents: options.events,
			},
		)
		assert.equal(receipt.id, inputs.tag)
		const removal = unsubscribeRequest(source, { ...receipt, inputs })
		assert.equal(removal.method, "DELETE")
		assert.equal(removal.url, request.url)
	}

	const privateSource = /** @type {any} */ (structuredClone(privateTypeform))
	const { subscribe } = privateSource.reference.surfaces.events
	delete subscribe.account_input
	subscribe.id = "{webhook.locator}"
	subscribe.unsubscribe = "DELETE /webhooks/{subscription_id}"
	const privateSetup = subscriptions.subscriptionSetup(defineService(privateSource))
	assert.equal(privateSetup.endpointInput, "tag")
	assert.equal("accountInput" in privateSetup, false)
	const receipt = await readSubscription(
		privateSource,
		Response.json({
			enabled: true,
			verify_ssl: true,
			url: endpoint,
			webhook: { locator: "provider-hook-locator" },
			event_types: response_example.body.event_types,
		}),
		{ expectedCallbackUrl: endpoint, expectedEvents: options.events },
	)
	assert.equal(
		unsubscribeRequest(privateSource, { ...receipt, inputs }).url,
		"https://api.typeform.com/webhooks/provider-hook-locator",
	)
})

void test("registration endpoint input requires a distinct required path field and a cleanup receipt locator", () => {
	const mutations = {
		"same account input": (subscribe) => {
			subscribe.endpoint_input = "form_id"
		},
		"missing declared input": (subscribe) => {
			subscribe.endpoint_input = "other"
		},
		"malformed name": (subscribe) => {
			subscribe.endpoint_input = "hook.tag"
		},
		"non-string name": (subscribe) => {
			subscribe.endpoint_input = 17
		},
		"duplicate input": (subscribe) => {
			subscribe.inputs.push(subscribe.inputs[1])
		},
		"secret input": (subscribe) => {
			subscribe.inputs[1].secret = true
		},
		"optional input": (subscribe) => {
			subscribe.inputs[1].required = false
		},
		"reserved input": (subscribe) => {
			subscribe.endpoint_input = "secret"
			subscribe.inputs[1].id = "secret"
			subscribe.request = "PUT /forms/{form_id}/webhooks/{secret}"
		},
		"partial create segment": (subscribe) => {
			subscribe.request = "PUT /forms/{form_id}/webhooks/hook-{tag}"
		},
		"normalized create path loses input": (subscribe) => {
			delete subscribe.account_input
			subscribe.request = "PUT /forms/{form_id}/webhooks/{tag}/%2e%2e"
		},
		"query only": (subscribe) => {
			subscribe.request = "PUT /forms/{form_id}/webhooks?tag={tag}"
		},
		"body only": (subscribe) => {
			subscribe.request = "PUT /forms/{form_id}/webhooks"
			subscribe.body.tag = "{tag}"
		},
		"missing receipt field": (subscribe) => {
			delete subscribe.id
		},
		"partial receipt field": (subscribe) => {
			subscribe.id = "hook-{tag}"
		},
		"invalid receipt path": (subscribe) => {
			subscribe.id = "{webhook..locator}"
		},
		"missing removal operation": (subscribe) => {
			delete subscribe.unsubscribe
		},
		"removal uses input instead of receipt": (subscribe) => {
			subscribe.unsubscribe = "DELETE /forms/{form_id}/webhooks/{tag}"
		},
		"partial cleanup locator": (subscribe) => {
			subscribe.unsubscribe = "DELETE /forms/{form_id}/webhooks/hook-{subscription_id}"
		},
		"query-only cleanup locator": (subscribe) => {
			subscribe.unsubscribe = "DELETE /forms/{form_id}/webhooks?id={subscription_id}"
		},
		"normalized cleanup path loses locator": (subscribe) => {
			subscribe.unsubscribe = "DELETE /forms/{form_id}/webhooks/{subscription_id}/.%2E"
		},
	}
	for (const [label, mutate] of Object.entries(mutations)) {
		const source = /** @type {any} */ (structuredClone(typeform))
		const { subscribe } = source.reference.surfaces.events
		subscribe.endpoint_input = "tag"
		delete subscribe.response_example.cleanup_request
		mutate(subscribe)
		assert.throws(() => defineService(source), /endpoint_input/u, label)
		assert.throws(() => subscriptions.subscriptionSetup(source), /endpoint_input/u, label)
	}
})

void test("boolean event maps confirm exactly the requested selection", async () => {
	const definition = /** @type {any} */ (structuredClone(typeform))
	const { subscribe, types } = definition.reference.surfaces.events
	subscribe.response_events = "configuration.selection"
	subscribe.response_events_format = "flags"
	subscribe.response_example.body.configuration = {
		selection: { form_response: true, other: false },
	}
	subscribe.body.event_types.other = false
	subscribe.response_example.request.body.event_types.other = false
	types.push({ type: "other_event", summary: "Another event.", subscribe_as: "event_types.other" })
	const source = defineService({ ...definition, id: "custom-flag-receipt" })
	const options = { expectedCallbackUrl: "https://test.com/", expectedEvents: ["form_response"] }
	const response = subscribe.response_example.body
	assert.equal((await readSubscription(source, Response.json(response), options)).id, "phoenix")
	const different = {
		...response,
		configuration: { selection: { form_response: false, other: true } },
	}
	const other = { ...options, expectedEvents: ["other_event"] }
	assert.equal((await readSubscription(source, Response.json(different), other)).id, "phoenix")
	for (const selection of [
		null,
		[],
		{ other: false },
		{ form_response: false },
		{ form_response: false, other: true },
		{ form_response: true, other: true },
		{ form_response: true, unrequested: true },
		{ form_response: "true" },
	]) {
		const body = { ...response, configuration: { selection } }
		await assert.rejects(
			readSubscription(source, Response.json(body), options),
			/invalid subscription response/iu,
		)
	}
	await assert.rejects(
		readSubscription(source, Response.json(response), {
			expectedCallbackUrl: options.expectedCallbackUrl,
		}),
		/invalid subscription response/iu,
	)
	const ambiguous = structuredClone(definition)
	ambiguous.reference.surfaces.events.types[1].subscribe_as = "different.form_response"
	assert.throws(
		() => defineService(ambiguous),
		/flags require request flags with distinct field names/u,
	)
	const list = structuredClone(definition)
	delete list.reference.surfaces.events.subscribe.types_as
	assert.throws(() => defineService(list), /flags require request flags with distinct field names/u)
})

void test("declared create receipts confirm exactly the requested callback and event selection", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { events } = definition.reference.surfaces
	events.types.find((option) => option.type === "issue_comment").subscribe_as = "comments"
	events.subscribe.response_callback_url = "config.url"
	events.subscribe.response_events = "events"
	const expectedEvents = ["issue_comment", "push"]
	const options = { expectedCallbackUrl: endpoint, expectedEvents }
	const receipt = {
		id: 42,
		config: { url: "https://checks.example.com:443/received" },
		events: ["push", "comments"],
	}
	const { source: citation } = events.subscribe.response_example
	events.subscribe.response_example = {
		source: citation,
		request_url: endpoint,
		request_events: expectedEvents,
		body: receipt,
	}
	for (const { field, invalid } of [
		{ field: "request_url", invalid: undefined },
		{ field: "request_url", invalid: "https://someone@checks.example.com/received" },
		{ field: "request_events", invalid: undefined },
		{ field: "request_events", invalid: ["issue_comment", "issue_comment"] },
		{ field: "body", invalid: [] },
	]) {
		const copy = structuredClone(definition)
		copy.reference.surfaces.events.subscribe.response_example[field] = invalid
		assert.throws(() => defineService(copy), {
			message: new RegExp(`response_example.${field}`, "u"),
		})
	}
	const source = defineService({ ...definition, id: "custom-registration-receipt" })
	const request = subscribeRequest(source, {
		url: endpoint,
		events: expectedEvents,
		secret: "fixture-secret",
		inputs,
	})
	assert.deepEqual(/** @type {any} */ (await request.request.json()).events, ["comments", "push"])
	assert.equal((await readSubscription(source, Response.json(receipt), options)).id, "42")
	for (const body of [
		{ ...receipt, config: { url: "https://checks.example.com/different" } },
		{ ...receipt, config: { url: "https://someone@checks.example.com/received" } },
		{ ...receipt, config: {} },
		{ ...receipt, events: ["push", "issue_comment"] },
		{ ...receipt, events: ["push", "comments", "push"] },
		{ ...receipt, events: ["push", "comments", "extra"] },
		{ ...receipt, events: ["push"] },
		{ ...receipt, events: "push,comments" },
	]) {
		await assert.rejects(
			readSubscription(source, Response.json(body), options),
			/invalid subscription response/iu,
		)
	}
	for (const context of [{ expectedEvents }, { expectedCallbackUrl: endpoint }]) {
		await assert.rejects(
			readSubscription(source, Response.json(receipt), context),
			/invalid subscription response/iu,
		)
	}
	assert.equal((await readSubscription(source, Response.json({}), { phase: "renew" })).id, null)

	for (const field of ["response_callback_url", "response_events"]) {
		const invalid = structuredClone(definition)
		invalid.reference.surfaces.events.subscribe[field] = "invalid..path"
		assert.throws(() => defineService(invalid), { message: new RegExp(field, "u") })
	}
})

void test("a declared comma-separated receipt confirms the exact chosen event names", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.types_as = "comma"
	subscribe.response_events = "changeType"
	subscribe.response_events_format = "comma"
	subscribe.response_example.request_events = ["push", "issues"]
	subscribe.response_example.body = { id: 42, config: { url: endpoint }, changeType: "issues,push" }
	const source = defineService({ ...definition, id: "custom-comma-receipt" })
	const options = {
		expectedCallbackUrl: endpoint,
		expectedEvents: subscribe.response_example.request_events,
	}
	const request = subscribeRequest(source, {
		url: endpoint,
		events: options.expectedEvents,
		secret: "fixture-secret",
		inputs,
	})
	assert.equal(/** @type {any} */ (await request.request.json()).events, "push,issues")
	for (const changeType of ["issues,push", "issues, push"]) {
		assert.equal(
			(
				await readSubscription(
					source,
					Response.json({ id: 42, config: { url: endpoint }, changeType }),
					options,
				)
			).id,
			"42",
		)
	}
	for (const changeType of ["", "issues", "issues,issues", "issues,push,", ["issues", "push"]]) {
		await assert.rejects(
			readSubscription(
				source,
				Response.json({ id: 42, config: { url: endpoint }, changeType }),
				options,
			),
			/invalid subscription response/iu,
		)
	}
	delete subscribe.response_events
	assert.throws(() => defineService(definition), /response_events_format/u)
})

void test("private registration definitions can encode nested form fields and event arrays", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.body_encoding = "form"
	subscribe.body = { callback: "{events_url}", events: "{types}", settings: { active: true } }
	const source = defineService({ ...definition, id: "custom-registration-form" })
	const options = { url: endpoint, events: ["issue_comment", "push"], secret: "sample", inputs }
	const { request } = subscribeRequest(source, options)
	assert.match(request.headers.get("content-type") ?? "", /^application\/x-www-form-urlencoded\b/u)
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
		callback: endpoint,
		"events[0]": "issue_comment",
		"events[1]": "push",
		"settings[active]": "true",
	})
	const remove = unsubscribeRequest(source, { id: "5", inputs })
	assert.equal(remove.headers.has("content-type"), false)
	assert.equal(remove.body, null)
	subscribe.body_encoding = "multipart"
	assert.throws(() => defineService(definition), /body_encoding/u)
})

void test("registration setup exposes bounds for a generated signing secret", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.secret.generate = { max_length: 40 }
	const source = defineService({ ...definition, id: "custom-bounded-registration-secret" })
	const setup = subscriptions.subscriptionSetup(source)
	assert.equal(setup?.secret, "supplied")
	assert.equal(setup?.generatedSecretMaxLength, 40)
	assert.equal(subscriptions.subscriptionSetup(github)?.generatedSecretMaxLength, undefined)
	const options = { url: endpoint, events: ["push"], inputs }
	assert.throws(() => subscribeRequest(source, options), /Supply a webhook signing secret/u)
	assert.throws(
		() => subscribeRequest(source, { ...options, secret: "s".repeat(41) }),
		/Invalid webhook signing secret/u,
	)
	assert.equal(subscribeRequest(source, { ...options, secret: "s".repeat(40) }).secret, "supplied")
	for (const maxLength of [0, 29, 40.5, "40", 513]) {
		subscribe.secret.generate = { max_length: maxLength }
		assert.throws(() => defineService(definition), /secret\.generate/u)
	}
})

void test("registration and cleanup can reuse the same declared tenant setting in the host and path", () => {
	const definition = /** @type {any} */ (structuredClone(github))
	definition.reference.settings = [{ id: "tenant", label: "Tenant", pattern: "^[a-z0-9]+$" }]
	const { api, events } = definition.reference.surfaces
	api.base_url = "https://{settings.tenant}.example.com"
	events.subscribe.inputs = []
	events.subscribe.request = "POST /tenants/{settings.tenant}/hooks"
	events.subscribe.renew = { request: "PATCH /tenants/{settings.tenant}/hooks/{subscription_id}" }
	events.subscribe.unsubscribe = "DELETE /tenants/{settings.tenant}/hooks/{subscription_id}"
	const source = defineService({ ...definition, id: "custom-tenant-registration" })
	const settings = { tenant: "team23" }
	const root = "https://team23.example.com/tenants/team23/hooks"
	const options = { url: endpoint, events: ["push"], secret: "fixture-signing-secret", settings }
	assert.equal(subscriptions.subscriptionSetup(source)?.inputs.length, 0)
	assert.equal(
		subscribeRequest(source, { ...options, inputs: { tenant: "other" } }).request.url,
		root,
	)
	const binding = { id: "hook-5", settings }
	assert.equal(renewRequest(source, binding)?.url, root + "/hook-5")
	assert.equal(unsubscribeRequest(source, binding)?.url, root + "/hook-5")
	assert.throws(
		() => subscribeRequest(source, { ...options, settings: { tenant: "../other" } }),
		/Invalid setting: tenant/u,
	)
	events.subscribe.request = "POST /tenants/{settings.undeclared}/hooks"
	assert.throws(() => defineService(definition), /undeclared setting/u)
})

void test("registrations can serialize and verify an array of event records", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	Object.assign(subscribe, {
		body: { callback: "{events_url}", subscriptions: "{types}" },
		types_as: { item_field: "event_type" },
		response_events: "subscriptions",
		response_events_format: { item_field: "event_type" },
	})
	delete subscribe.response_example
	const source = defineService({ ...definition, id: "custom-event-records" })
	const expectedEvents = ["push", "issues"]
	const { request } = subscribeRequest(source, {
		events: expectedEvents,
		url: endpoint,
		secret: "fixture-signing-secret",
		inputs,
	})
	const subscriptions = [{ event_type: "push" }, { event_type: "issues" }]
	assert.deepEqual(await request.json(), { callback: endpoint, subscriptions })
	const read = (items) =>
		readSubscription(
			source,
			Response.json({ id: 42, config: { url: endpoint }, subscriptions: items }),
			{ expectedCallbackUrl: endpoint, expectedEvents },
		)
	assert.equal((await read([...subscriptions].reverse())).id, "42")
	for (const items of [
		["push", "issues"],
		[subscriptions[0], subscriptions[0]],
		[subscriptions[0], {}],
	]) {
		await assert.rejects(read(items), /Invalid subscription response/u)
	}
	subscribe.types_as.item_field = "constructor"
	assert.throws(() => defineService(definition), /types_as/u)
})

void test("cleanup can send a receipt ID as JSON and require an explicit success receipt", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	subscribe.unsubscribe = "POST /receipt-cleanup"
	subscribe.unsubscribe_body = { webhook_id: "{subscription_id}" }
	subscribe.unsubscribe_expect = { success: true }
	subscribe.unsubscribe_response_id = "result.hook_id"
	const source = defineService({ ...definition, id: "custom-cleanup-receipt" })
	const request = unsubscribeRequest(source, { id: "registration-5", inputs })
	assert.equal(request?.method, "POST")
	assert.equal(request?.headers.has("authorization"), false)
	assert.equal(request?.redirect, "manual")
	assert.deepEqual(await request?.json(), { webhook_id: "registration-5" })
	assert.throws(
		() => unsubscribeRequest(source, { id: null, inputs }),
		/Invalid subscription input/u,
	)
	const result = { hook_id: "registration-5" }
	const read = (body) =>
		subscriptions.readUnsubscribe(source, Response.json(body), {
			expectedSubscriptionId: result.hook_id,
		})
	assert.equal(await read({ success: true, result }), true)
	assert.equal(await read({ success: false, result }), false)
	assert.equal(await read({ success: "true", result }), false)
	assert.equal(await read({ success: true, result: { hook_id: "other-registration" } }), false)
	assert.equal(await read({ success: true }), false)
	assert.equal(
		await subscriptions.readUnsubscribe(source, Response.json({ success: true, result })),
		false,
	)
	assert.equal(
		await subscriptions.readUnsubscribe(source, new Response(null, { status: 204 })),
		false,
	)
	assert.equal(
		await subscriptions.readUnsubscribe(github, new Response(null, { status: 204 })),
		true,
	)
	assert.equal(
		await subscriptions.readUnsubscribe(github, Response.redirect("https://example.com/elsewhere")),
		false,
	)
})

void test("registration can require one event and confirm the exact scalar receipt", async () => {
	const definition = /** @type {any} */ (structuredClone(github))
	const { subscribe } = definition.reference.surfaces.events
	Object.assign(subscribe, {
		types_as: "single",
		body: { callback: "{events_url}", event: "{types}" },
		response_events: "event",
		response_events_format: "single",
	})
	delete subscribe.response_example
	const source = defineService({ ...definition, id: "custom-scalar-event" })
	const selection = { url: endpoint, secret: "fixture-secret", inputs }
	const { request } = subscribeRequest(source, { ...selection, events: ["push"] })
	assert.deepEqual(await request.json(), { callback: endpoint, event: "push" })
	for (const events of [[], ["push", "issues"]]) {
		assert.throws(
			() => subscribeRequest(source, { ...selection, events }),
			/exactly one subscription event/u,
		)
	}
	const read = (event) =>
		readSubscription(source, Response.json({ id: 42, config: { url: endpoint }, event }), {
			expectedCallbackUrl: endpoint,
			expectedEvents: ["push"],
		})
	assert.equal((await read("push")).id, "42")
	for (const event of [["push"], "push,issues", " push", null]) {
		await assert.rejects(read(event), /Invalid subscription response/u)
	}
})
