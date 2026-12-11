import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import {
	channelResourceMessageRequest,
	channelResourceRequests,
	readChannelResourceMessage,
} from "@checkfu/integrations/channel-messages"

const directory = new URL("../catalog/services/", import.meta.url)
const scopes = readdirSync(directory)
	.filter((file) => file.endsWith(".yaml"))
	.flatMap((file) => {
		const definition = parse(readFileSync(new URL(file, directory), "utf8"))
		const rule = definition.reference.surfaces.channel?.resource_notification
		return rule ? [{ id: definition.id, rule }] : []
	})

void test("catalog resource notification definitions have documented examples", () => {
	assert.ok(scopes.length > 0)
	for (const { id, rule } of scopes) {
		assert.ok(rule.examples?.length > 0, id)
	}
})

for (const { id, rule } of scopes) {
	for (const [index, example] of (rule.examples ?? []).entries()) {
		void test(`${id} resource example ${index + 1} projects only the scoped API response`, async () => {
			const { expected, inputs, notification, response, secret, subscription, tenant } = example
			const body = new TextEncoder().encode(JSON.stringify(notification))
			const scope = { inputs, secret, subscription, tenant }
			const requests = await channelResourceRequests(id, body, scope)
			assert.ok(requests)
			assert.equal(requests.length, 1)
			const [read] = requests
			assert.equal(read.id, expected.id)
			assert.equal(read.credential, rule.credential)
			assert.equal(read.request.url, expected.url)
			assert.equal(read.request.method, "GET")
			assert.equal(read.request.redirect, "manual")
			assert.equal(read.request.headers.has("authorization"), false)
			assert.equal(channelResourceMessageRequest(id, inputs, read.id)?.request.url, expected.url)
			for (const key of ["secret", "subscription", "tenant"]) {
				assert.deepEqual(
					await channelResourceRequests(id, body, {
						...scope,
						[key]: "invalid-" + scope[key],
					}),
					[],
				)
			}
			const occurredAt = Date.parse(expected.occurred_at)
			assert.deepEqual(
				await readChannelResourceMessage(id, Response.json(response), read, inputs, {
					nowMs: occurredAt + 1000,
					maxAgeMs: 60_000,
				}),
				{
					id: expected.id,
					sender: expected.sender,
					content: expected.content,
					format: expected.format,
					occurredAt,
				},
			)
		})
	}
}
