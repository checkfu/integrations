import { webhooks } from "./generated/webhooks.js"
import { signDelivery } from "./testing-channels.js"
import type { NativeWebhookId, WebhookDefinition, WebhookRequest } from "./webhooks.js"

const encoder = new TextEncoder()

/** Build a signed test delivery using the scheme of a supported webhook source. */
export async function signedRequest(
	source: NativeWebhookId | "webhook",
	payload: string | Uint8Array,
	secret: string,
	{
		nowMs = Date.now(),
		id = "delivery_example",
		receiverUrl,
	}: {
		readonly nowMs?: number
		readonly id?: string
		readonly receiverUrl?: string
	} = {},
): Promise<WebhookRequest> {
	const body = typeof payload === "string" ? encoder.encode(payload) : payload
	if (source !== "webhook" && !Object.hasOwn(webhooks, source)) {
		throw new Error("Unknown webhook source.")
	}
	const definition: WebhookDefinition | undefined =
		source === "webhook" ? undefined : webhooks[source]
	return signDelivery(definition, body, secret, {
		nowMs,
		id,
		...(receiverUrl === undefined ? {} : { receiverUrl }),
	})
}

export {
	channelHandshakeRequest,
	channelSigningKeys,
	signedChannelDelivery,
} from "./testing-channels.js"
export type {
	ChannelSigningKeys,
	ChannelDeliveryInput,
	ChannelHandshakeInput,
	SignedChannelDelivery,
	SigningOptions,
	UnsupportedReason,
} from "./testing-channels.js"
export { fakeService } from "./testing-service.js"
export type { FakeAuthorization, FakeOAuthClient } from "./testing-oauth.js"
export type {
	FakeService,
	FakeServiceBody,
	FakeServiceCall,
	FakeServiceOptions,
} from "./testing-service.js"
