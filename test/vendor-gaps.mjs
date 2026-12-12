export const vendorGaps = {
	"google-chat": {
		documentation: "https://developers.google.com/workspace/chat/verify-requests-from-chat",
		reason:
			"Google documents how to check Google Chat's project-number token and where its certificates are published. It publishes no signed sample token, so the checks run against a generated certificate.",
	},
	"microsoft-teams": {
		documentation:
			"https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication",
		reason:
			"Microsoft documents how to check the Bot Connector's token and shows its claims. It publishes no signed sample token, so the checks run against a generated key pair.",
	},
	notion: {
		documentation:
			"https://developers.notion.com/reference/webhooks#step-3-validating-payloads-recommended",
		reason:
			"Notion documents the HMAC recipe and provides an unsigned example payload. Its SDK does not expose an incoming delivery verifier.",
	},
}
