import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { catalog } from "@checkfu/integrations/catalog"
import { parse } from "yaml"
import { apiSdkEvidence, nativeWebhookEvidence } from "../scripts/evidence.mjs"

const testDirectory = new URL("./", import.meta.url)
const vendorTests = readdirSync(testDirectory)
	.filter((file) => file === "vendor.test.mjs" || file.endsWith("-webhook.test.mjs"))
	.map((file) => readFileSync(new URL(file, testDirectory), "utf8"))
	.join("\n")

const definition = (id) =>
	parse(readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8"))

void test("every webhook source credited to a vendor SDK is named in a vendor test", () => {
	const missing = Object.entries(nativeWebhookEvidence)
		.filter(([id, evidence]) => evidence === "sdk" && !vendorTests.includes(`"${id}"`))
		.map(([id]) => id)
	assert.deepEqual(missing, [])
})

const webhookTests = readdirSync(testDirectory)
	.filter((file) => file.includes("webhook") && file.endsWith(".test.mjs"))
	.map((file) => readFileSync(new URL(file, testDirectory), "utf8"))
	.join("\n")

void test("every webhook source credited to an example has documented examples", () => {
	for (const [id, evidence] of Object.entries(nativeWebhookEvidence)) {
		if (evidence !== "example") {
			continue
		}
		const examples = definition(id).reference.surfaces.events?.examples ?? []
		assert.ok(
			examples.length > 0 || webhookTests.includes(`verifyWebhook("${id}"`),
			`${id} has neither events.examples nor a webhook test that verifies it`,
		)
		for (const example of examples) {
			assert.match(example.source, /^https:\/\//u, `${id} has an example without an https source`)
		}
	}
})

void test("no supported webhook lacks evidence", () => {
	const unsupported = catalog.flatMap((entry) =>
		entry.capabilities
			.filter(
				(capability) =>
					capability.surface === "webhook" &&
					capability.supported &&
					capability.evidence === "none",
			)
			.map(() => entry.id),
	)
	assert.deepEqual(unsupported, [])
})

void test("every API example names a vendor page the definition already cites", () => {
	const services = readdirSync(new URL("../catalog/services/", import.meta.url)).filter((file) =>
		file.endsWith(".yaml"),
	)
	for (const file of services) {
		const { id, reference } = definition(file.slice(0, -5))
		const api = reference.surfaces.api ?? {}
		const examples = [
			...(api.check?.examples ?? []),
			...(api.actions ?? []).flatMap((action) => action.examples ?? []),
		]
		const cited = new Set(
			Object.values(reference.sources)
				.flatMap((source) => source.from)
				.map((url) => new URL(url).hostname),
		)
		for (const { source } of examples) {
			if (source === undefined) {
				continue
			}
			const host = new URL(source).hostname
			assert.ok(
				cited.has(host) || host === reference.domain || host.endsWith(`.${reference.domain}`),
				`${id}: ${source}`,
			)
		}
	}
})

void test("every API credited to a vendor SDK is compared with it", () => {
	const comparisons = readFileSync(new URL("vendor-requests.test.mjs", testDirectory), "utf8")
	assert.deepEqual(
		apiSdkEvidence.filter((id) => !comparisons.includes(`"${id}"`)),
		[],
	)
})
