const supabaseErrors = "https://supabase.com/docs/guides/auth/debugging/error-codes"
const slackErrors = "https://docs.slack.dev/reference/methods/oauth.v2.user.access/"
const awsErrors = "https://github.com/aws/aws-sdk-go-v2/blob/main/service/signin/types/enums.go"

/** Refresh failure codes that indicate the host needs a new user authorization. */
export const deadGrantErrors = [
	{
		code: "invalid_grant",
		vendor: "OAuth 2.0",
		source: "https://www.rfc-editor.org/rfc/rfc6749#section-5.2",
	},
	{ code: "refresh_token_already_used", vendor: "Supabase", source: supabaseErrors },
	{ code: "refresh_token_not_found", vendor: "Supabase", source: supabaseErrors },
	{ code: "session_expired", vendor: "Supabase", source: supabaseErrors },
	{ code: "session_not_found", vendor: "Supabase", source: supabaseErrors },
	{
		code: "bad_refresh_token",
		vendor: "GitHub",
		source:
			"https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps#refreshing-an-access-token-with-a-refresh-token",
	},
	{ code: "invalid_refresh_token", vendor: "Slack", source: slackErrors },
	{ code: "token_revoked", vendor: "Slack", source: slackErrors },
	{ code: "TOKEN_EXPIRED", vendor: "AWS Sign-In", source: awsErrors },
	{ code: "USER_CREDENTIALS_CHANGED", vendor: "AWS Sign-In", source: awsErrors },
	{
		code: "login_required",
		vendor: "OpenID Connect",
		source: "https://openid.net/specs/openid-connect-core-1_0.html#AuthError",
	},
] as const
