import assert from "node:assert/strict"
import { test } from "node:test"
import { LinearClient } from "@linear/sdk"
import { Octokit } from "@octokit/core"
import { createPolar } from "@polar-sh/sdk/2026-10"
import Stripe from "stripe"
import { actionRequest, checkRequest, credentialHeaders } from "@checkfu/integrations/api"

// A fetch that records each request and answers with an empty JSON object.
function recorder(body = {}) {
	const requests = []
	const fetch = async (input, init) => {
		requests.push(new Request(input, init))
		return Response.json(body, { headers: { "request-id": "req_sample" } })
	}
	return { requests, fetch }
}

const scheme = (value) => value?.split(" ")[0]?.toLowerCase()
const mediaType = (request) => request.headers.get("content-type")?.split(";")[0]?.trim() ?? null

// For an SDK that only calls the global fetch, record the requests it sends during one call.
async function withGlobalFetch(fetch, call) {
	const original = globalThis.fetch
	globalThis.fetch = fetch
	try {
		return await call()
	} finally {
		globalThis.fetch = original
	}
}

// Method, host, path, Authorization scheme and content type agree. Every query parameter the catalog
// sends, the SDK sends too; an SDK may add its own defaults, such as Polar's page and sorting.
function assertSameRequest(
	sdk,
	built,
	authorization,
	label,
	sameScheme = (left, right) => left === right,
) {
	const sdkUrl = new URL(sdk.url)
	const builtUrl = new URL(built.url)
	assert.equal(built.method, sdk.method, `${label}: method`)
	assert.equal(builtUrl.host, sdkUrl.host, `${label}: host`)
	assert.equal(builtUrl.pathname, sdkUrl.pathname, `${label}: path`)
	assert.deepEqual(
		[...builtUrl.searchParams.keys()].filter((name) => !sdkUrl.searchParams.has(name)),
		[],
		`${label}: query names`,
	)
	assert.ok(
		sameScheme(scheme(authorization), scheme(sdk.headers.get("authorization"))),
		`${label}: Authorization scheme`,
	)
	assert.equal(
		built.body === null ? null : mediaType(built),
		sdk.body === null ? null : mediaType(sdk),
		`${label}: content type`,
	)
}

void test("Stripe's SDK builds the credential check and actions the catalog builds", async () => {
	const { requests, fetch } = recorder({ object: "account", id: "acct_sample" })
	const stripe = new Stripe("sk_test_sample", {
		httpClient: Stripe.createFetchHttpClient(fetch),
		maxNetworkRetries: 0,
	})
	const authorization = credentialHeaders("stripe", "api_key", { key: "sk_test_sample" }).get(
		"authorization",
	)

	await stripe.accounts.retrieveCurrent()
	assertSameRequest(requests.at(-1), checkRequest("stripe", "api_key"), authorization, "check")

	// The action reads Stripe's default page of ten.
	await stripe.customers.list()
	assertSameRequest(
		requests.at(-1),
		actionRequest("stripe", "list_customers", {}),
		authorization,
		"list_customers",
	)

	await stripe.customers.retrieve("cus_sample")
	assertSameRequest(
		requests.at(-1),
		actionRequest("stripe", "get_customer", { customer: "cus_sample" }),
		authorization,
		"get_customer",
	)
})

void test("GitHub's SDK builds the credential check and actions the catalog builds", async () => {
	const { requests, fetch } = recorder({ login: "octocat" })
	const octokit = new Octokit({ auth: "sample", request: { fetch } })
	const authorization = credentialHeaders("github", "token", { token: "sample" }).get(
		"authorization",
	)
	// Octokit sends "token"; GitHub accepts "Bearer" and "token" alike:
	// https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api
	const tokenOrBearer = (left, right) =>
		[left, right].every((word) => word === "bearer" || word === "token")

	await octokit.request("GET /user")
	assertSameRequest(
		requests.at(-1),
		checkRequest("github", "token"),
		authorization,
		"check",
		tokenOrBearer,
	)

	const input = { owner: "octocat", repo: "hello-world", title: "Sample" }
	await octokit.request("POST /repos/{owner}/{repo}/issues", input)
	assertSameRequest(
		requests.at(-1),
		actionRequest("github", "create_issue", input),
		authorization,
		"create_issue",
		tokenOrBearer,
	)
})

void test("Linear's SDK builds the credential check the catalog builds", async () => {
	const { requests, fetch } = recorder({ data: { viewer: { id: "user_sample" } } })
	// The SDK's own fetch adds the API key, so a custom fetch option would drop it.
	await withGlobalFetch(fetch, () => new LinearClient({ apiKey: "lin_api_sample" }).viewer)
	const authorization = credentialHeaders("linear", "api_key", { token: "lin_api_sample" }).get(
		"authorization",
	)
	assert.equal(requests.at(-1).headers.get("authorization"), authorization)
	assertSameRequest(requests.at(-1), checkRequest("linear", "api_key"), authorization, "check")
})

void test("Polar's SDK builds the credential check the catalog builds", async () => {
	const { requests, fetch } = recorder({ items: [], pagination: { total_count: 0, max_page: 1 } })
	await withGlobalFetch(fetch, () =>
		createPolar({ accessToken: "polar_oat_sample" }).organizations.list(),
	)
	const sdk = requests.at(-1)
	const built = checkRequest("polar", "access_token")
	assertSameRequest(
		sdk,
		built,
		credentialHeaders("polar", "access_token", { token: "polar_oat_sample" }).get("authorization"),
		"check",
	)
	assert.equal(built.headers.get("polar-version"), sdk.headers.get("polar-version"))
})
