import assert from "node:assert/strict"
import { once } from "node:events"
import { test } from "node:test"
import { createServer, serve } from "@emulators/core"
import { githubPlugin, seedFromConfig as seedGitHub } from "@emulators/github"
import { linearPlugin, seedFromConfig as seedLinear } from "@emulators/linear"
import github from "@checkfu/integrations/services/github"
import linear from "@checkfu/integrations/services/linear"
import {
	readSubscription,
	subscribeRequest,
	unsubscribeRequest,
} from "@checkfu/integrations/subscriptions"
import { defineService } from "@checkfu/integrations/validate"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const secret = "example-emulator-webhook-secret"

async function withReceiver(accept, run) {
	const { promise: delivery, resolve } = Promise.withResolvers()
	const server = serve({
		hostname: "127.0.0.1",
		port: 0,
		fetch: async (request) => {
			const body = new Uint8Array(await request.arrayBuffer())
			if (accept(request.headers)) {
				resolve({ body, headers: request.headers })
			}
			return new Response(null, { status: 204 })
		},
	})
	let timer
	try {
		if (!server.listening) {
			await once(server, "listening")
		}
		const address = server.address()
		assert.ok(address !== null && typeof address !== "string")
		const receive = () =>
			Promise.race([
				delivery,
				new Promise((_, reject) => {
					timer = setTimeout(
						() => reject(new Error("The emulator did not deliver the webhook.")),
						3000,
					)
				}),
			])
		await run(`http://127.0.0.1:${address.port}`, receive)
	} finally {
		clearTimeout(timer)
		await new Promise((resolve) => {
			server.close(resolve)
			server.closeAllConnections()
		})
	}
}

void test("registration through the catalog delivers and removes a GitHub emulator webhook", async () => {
	await withReceiver(
		(headers) => headers.get("x-github-event") === "issues",
		async (url, receive) => {
			const login = "fixture"
			const name = "webhook-example"
			const token = "example-github-emulator-token"
			const emulator = createServer(githubPlugin, {
				tokens: { [token]: { login, id: 1, scopes: ["repo", "admin:repo_hook"] } },
			})
			seedGitHub(emulator.store, emulator.baseUrl, {
				users: [{ login }],
				repos: [{ owner: login, name, private: true, auto_init: true }],
			})
			const request = async (path, status, body) => {
				const result = await emulator.app.fetch(
					new Request(`${emulator.baseUrl}/repos/${login}/${name}${path}`, {
						headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
						...(body === undefined ? {} : { method: "POST", body: JSON.stringify(body) }),
					}),
				)
				assert.equal(result.status, status)
				return /** @type {Promise<any>} */ (result.json())
			}
			const repo = await request("", 200)
			const inputs = { owner: login, repo: name }
			const publicCallback = "https://callbacks.example.test/github"
			const events = ["issues"]
			const created = subscribeRequest("github", { url: publicCallback, inputs, events, secret })
			const post = /** @type {any} */ (await created.request.json())
			assert.equal(post.config.url, publicCallback)
			assert.equal(created.request.headers.has("authorization"), false)
			// The emulator sends to the local test receiver in place of the hosted callback.
			const registrationHeaders = new Headers(created.request.headers)
			registrationHeaders.set("authorization", `Bearer ${token}`)
			const send = (path, init) =>
				emulator.app.fetch(
					new Request(emulator.baseUrl + path, { ...init, headers: registrationHeaders }),
				)
			const registration = await send(new URL(created.request.url).pathname, {
				method: created.request.method,
				body: JSON.stringify({ ...post, config: { ...post.config, url } }),
			})
			assert.equal(registration.status, 201)
			const receipt = /** @type {{ config: { url: string }, events: string[] }} */ (
				await registration.json()
			)
			assert.equal(receipt.config.url, url)
			assert.deepEqual(receipt.events, events)
			const hook = await readSubscription(
				"github",
				Response.json({ ...receipt, config: { ...receipt.config, url: publicCallback } }),
				{
					expectedCallbackUrl: publicCallback,
					expectedEvents: events,
				},
			)
			assert.ok(hook.id)
			await request("/issues", 201, { title: "Example issue" })
			const { body, headers } = await receive()
			const result = await verifyWebhook("github", { body, headers }, secret)
			assert.equal(result.ok, true)
			assert.equal(result.account, String(repo.id))
			assert.equal(result.event, "issues.opened")
			const customGitHub = defineService({ ...github, id: "custom-github" })
			const customResult = await verifyWebhook(customGitHub, { body, headers }, secret)
			assert.equal(customResult.ok, true)
			assert.equal(customResult.account, String(repo.id))
			assert.equal(customResult.event, "issues.opened")
			const customCreated = subscribeRequest(customGitHub, {
				url: publicCallback,
				inputs,
				events,
				secret,
			})
			assert.equal(customCreated.request.url, created.request.url)
			assert.equal(customCreated.request.method, created.request.method)
			const remove = unsubscribeRequest("github", { ...hook, inputs })
			const customRemove = unsubscribeRequest(customGitHub, { ...hook, inputs })
			assert.equal(customRemove.url, remove.url)
			assert.equal(customRemove.method, remove.method)
			assert.equal(
				(await send(new URL(remove.url).pathname, { method: remove.method })).status,
				204,
			)
			assert.deepEqual(await request("/hooks", 200), [])
		},
	)
})

void test("a Linear emulator issue delivery verifies with the expected organization and event", async () => {
	await withReceiver(
		() => true,
		async (url, receive) => {
			const emulator = createServer(linearPlugin)
			const token = "example-linear-emulator-token"
			const email = "fixture@example.test"
			seedLinear(emulator.store, emulator.baseUrl, {
				organization: { name: "Webhook fixture" },
				users: [{ email, name: "Issue owner" }],
				teams: [{ key: "WEB", name: "Webhooks" }],
				strict_scopes: true,
				tokens: [{ token, user: email, scopes: ["read", "issues:create"] }],
				webhooks: [{ url, secret, team: "WEB", resource_types: ["Issue"] }],
			})
			const query = async (query, variables) => {
				const response = await emulator.app.fetch(
					new Request(emulator.baseUrl + "/graphql", {
						method: "POST",
						headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
						body: JSON.stringify({ query, variables }),
					}),
				)
				assert.equal(response.status, 200)
				const result = /** @type {any} */ (await response.json())
				assert.equal(result.errors, undefined)
				return result.data
			}
			const { teams, organization } = await query("{ organization { id } teams { nodes { id } } }")
			const { issueCreate } = await query(
				'mutation($team: String!) { issueCreate(input:{teamId:$team,title:"Example issue"}) { success } }',
				{ team: teams.nodes[0].id },
			)
			assert.equal(issueCreate.success, true)
			const { body, headers } = await receive()
			const result = await verifyWebhook("linear", { body, headers }, secret)
			assert.equal(result.ok, true)
			assert.equal(result.account, organization.id)
			assert.equal(result.event, "Issue.create")
			const customLinear = defineService({ ...linear, id: "custom-linear" })
			const customResult = await verifyWebhook(customLinear, { body, headers }, secret)
			assert.equal(customResult.ok, true)
			assert.equal(customResult.account, organization.id)
			assert.equal(customResult.event, "Issue.create")
			assert.equal(customResult.id, result.id)
		},
	)
})
