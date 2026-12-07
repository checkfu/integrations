declare const _default: {
    readonly format: 1;
    readonly id: "twitch";
    readonly name: "Twitch";
    readonly reference: {
        readonly domain: "twitch.tv";
        readonly categories: readonly ["streaming"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.twitch.tv";
                readonly accepts: readonly [{
                    readonly credential: "app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                        readonly headers: {
                            readonly "Client-Id": "{client_id}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /helix/eventsub/subscriptions";
                };
                readonly actions: readonly [{
                    readonly name: "list_eventsub_subscriptions";
                    readonly request: "GET /helix/eventsub/subscriptions";
                    readonly summary: "List the EventSub webhook and conduit subscriptions the app created. Optional query parameters: status, type, user_id, subscription_id, conduit_id, after; only one filter may be used per request.";
                }, {
                    readonly name: "create_eventsub_subscription";
                    readonly request: "POST /helix/eventsub/subscriptions";
                    readonly summary: "Create one EventSub subscription. The JSON body needs type, version, condition and transport (method webhook with callback and a secret of 10 to 100 ASCII characters); an app access token is required for the webhook transport.";
                    readonly input: {
                        readonly type: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The subscription type to create.";
                        };
                        readonly version: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The version of the subscription type definition to use.";
                        };
                        readonly condition: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "Parameter values specific to the subscription type.";
                        };
                        readonly transport: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "Details for how Twitch sends notifications: method (required; one of webhook, websocket, conduit), callback (HTTPS URL on port 443, webhook only), secret (10 to 100 ASCII characters, webhook only), session_id (websocket only), conduit_id (conduit only).";
                        };
                        readonly is_batching_enabled: {
                            readonly type: "boolean";
                            readonly description: "Must be true for drop.entitlement.grant and false or omitted for other types.";
                        };
                    };
                }, {
                    readonly name: "delete_eventsub_subscription";
                    readonly request: "DELETE /helix/eventsub/subscriptions";
                    readonly summary: "Delete an EventSub subscription; the required query parameter id names it.";
                    readonly input: {
                        readonly id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The ID of the subscription to delete.";
                            readonly in: "query";
                        };
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A Twitch application's client ID and an app access token, which Twitch requires to create EventSub subscriptions that use the webhook transport. The callback must be an HTTPS URL on port 443; Twitch does not follow redirects.";
                readonly setup: readonly ["Get an app access token for your Twitch application with the client credentials flow.", "Create each subscription with POST https://api.twitch.tv/helix/eventsub/subscriptions, sending your client ID in the Client-Id header and the app access token as a bearer token. The body names the type, its version and its condition, and sets the transport to the webhook method with {events_url} as the callback and a secret of your choice (10 to 100 ASCII characters). Each subscription takes one type.", "Twitch then sends your callback a verification request containing a challenge, and the engine answers it with the challenge as plain text.", "Copy the secret you chose into the box below."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "POST";
                        readonly body_field: "challenge";
                    };
                    readonly verify: true;
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "text/plain";
                        };
                        readonly body: "{body.challenge}";
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Twitch-Eventsub-Message-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{header.Twitch-Eventsub-Message-Id}{header.Twitch-Eventsub-Message-Timestamp}{body}";
                };
                readonly event_type: "{header.Twitch-Eventsub-Subscription-Type}";
                readonly event_id: "{header.Twitch-Eventsub-Message-Id}";
                readonly types: readonly [{
                    readonly type: "automod.message.hold";
                    readonly summary: "A chat message is held for review (version 1 for moderators and the broadcaster; version 2 tells a user that AutoMod caught their message)";
                }, {
                    readonly type: "automod.message.update";
                    readonly summary: "A held message was approved or denied (version 2 excludes matches on private blocked terms or links)";
                }, {
                    readonly type: "automod.settings.update";
                    readonly summary: "The broadcaster's AutoMod settings changed";
                }, {
                    readonly type: "automod.terms.update";
                    readonly summary: "The broadcaster's AutoMod terms changed; private term changes are not sent";
                }, {
                    readonly type: "channel.ad_break.begin";
                    readonly summary: "A mid-roll commercial break started";
                }, {
                    readonly type: "channel.bits.use";
                    readonly summary: "Bits were used on a channel";
                }, {
                    readonly type: "channel.cheer";
                    readonly summary: "A user cheered on a channel";
                }, {
                    readonly type: "channel.custom_power_up_redemption.add";
                    readonly summary: "A user redeemed a Custom Power-up";
                }, {
                    readonly type: "channel.follow";
                    readonly summary: "A channel received a follow";
                }, {
                    readonly type: "channel.raid";
                    readonly summary: "A broadcaster raided another channel";
                }, {
                    readonly type: "channel.shoutout.create";
                    readonly summary: "A broadcaster sent a Shoutout";
                }, {
                    readonly type: "channel.shoutout.receive";
                    readonly summary: "A broadcaster received a Shoutout";
                }, {
                    readonly type: "channel.subscribe";
                    readonly summary: "A user started a subscription, including gift subscriptions; automatic renewals do not notify";
                }, {
                    readonly type: "channel.subscription.end";
                    readonly summary: "A subscription ended";
                }, {
                    readonly type: "channel.subscription.gift";
                    readonly summary: "A viewer gifted a subscription to one or more users";
                }, {
                    readonly type: "channel.subscription.message";
                    readonly summary: "A resubscription notice was posted in chat";
                }, {
                    readonly type: "channel.update";
                    readonly summary: "The category, title, content labels, or broadcast language changed";
                }, {
                    readonly type: "channel.vip.add";
                    readonly summary: "A VIP was added to the channel";
                }, {
                    readonly type: "channel.vip.remove";
                    readonly summary: "A VIP was removed from the channel";
                }, {
                    readonly type: "channel.ban";
                    readonly summary: "A viewer was banned";
                }, {
                    readonly type: "channel.moderate";
                    readonly summary: "A moderator performed a moderation action (version 2 includes warnings)";
                }, {
                    readonly type: "channel.moderator.add";
                    readonly summary: "A user was given moderator privileges";
                }, {
                    readonly type: "channel.moderator.remove";
                    readonly summary: "A user's moderator privileges were removed";
                }, {
                    readonly type: "channel.shield_mode.begin";
                    readonly summary: "Shield Mode was activated";
                }, {
                    readonly type: "channel.shield_mode.end";
                    readonly summary: "Shield Mode was deactivated";
                }, {
                    readonly type: "channel.suspicious_user.message";
                    readonly summary: "A suspicious user sent a chat message";
                }, {
                    readonly type: "channel.suspicious_user.update";
                    readonly summary: "A user's suspicious-user status changed";
                }, {
                    readonly type: "channel.unban";
                    readonly summary: "A viewer was unbanned or had a timeout removed";
                }, {
                    readonly type: "channel.unban_request.create";
                    readonly summary: "A user created an unban request";
                }, {
                    readonly type: "channel.unban_request.resolve";
                    readonly summary: "An unban request was resolved";
                }, {
                    readonly type: "channel.warning.acknowledge";
                    readonly summary: "A user acknowledged a warning";
                }, {
                    readonly type: "channel.warning.send";
                    readonly summary: "A user was sent a warning";
                }, {
                    readonly type: "channel.channel_points_automatic_reward_redemption.add";
                    readonly summary: "A viewer redeemed an automatic reward (version 1 also covers a built-in Power-up using Bits)";
                }, {
                    readonly type: "channel.channel_points_custom_reward_redemption.add";
                    readonly summary: "A user redeemed a custom reward";
                }, {
                    readonly type: "channel.channel_points_custom_reward_redemption.update";
                    readonly summary: "A custom reward redemption's status changed";
                }, {
                    readonly type: "channel.channel_points_custom_reward.add";
                    readonly summary: "A custom reward was created";
                }, {
                    readonly type: "channel.channel_points_custom_reward.remove";
                    readonly summary: "A custom reward was removed";
                }, {
                    readonly type: "channel.channel_points_custom_reward.update";
                    readonly summary: "A custom reward was updated";
                }, {
                    readonly type: "channel.charity_campaign.donate";
                    readonly summary: "A user donated to the campaign";
                }, {
                    readonly type: "channel.charity_campaign.progress";
                    readonly summary: "Progress was made toward the goal, or the goal changed";
                }, {
                    readonly type: "channel.charity_campaign.start";
                    readonly summary: "A campaign started or resumed";
                }, {
                    readonly type: "channel.charity_campaign.stop";
                    readonly summary: "A campaign stopped";
                }, {
                    readonly type: "channel.chat_settings.update";
                    readonly summary: "Chat settings were updated";
                }, {
                    readonly type: "channel.chat.clear";
                    readonly summary: "All messages were cleared from chat";
                }, {
                    readonly type: "channel.chat.clear_user_messages";
                    readonly summary: "One user's messages were cleared after a ban or timeout";
                }, {
                    readonly type: "channel.chat.message";
                    readonly summary: "A user sent a message to a chat room";
                }, {
                    readonly type: "channel.chat.message_delete";
                    readonly summary: "A specific message was removed";
                }, {
                    readonly type: "channel.chat.notification";
                    readonly summary: "An event that appears in chat occurred";
                }, {
                    readonly type: "channel.chat.user_message_hold";
                    readonly summary: "A user's message was caught by AutoMod";
                }, {
                    readonly type: "channel.chat.user_message_update";
                    readonly summary: "A moderator approved or denied a held message";
                }, {
                    readonly type: "channel.shared_chat.begin";
                    readonly summary: "A channel became active in a shared chat session";
                }, {
                    readonly type: "channel.shared_chat.update";
                    readonly summary: "The active shared chat session the channel is in changed";
                }, {
                    readonly type: "channel.shared_chat.end";
                    readonly summary: "A channel left a shared chat session or the session ended";
                }, {
                    readonly type: "conduit.shard.disabled";
                    readonly summary: "An enabled conduit shard changed to another status";
                }, {
                    readonly type: "drop.entitlement.grant";
                    readonly summary: "A Drop entitlement was granted to a user";
                }, {
                    readonly type: "extension.bits_transaction.create";
                    readonly summary: "A Bits transaction occurred for an extension";
                }, {
                    readonly type: "channel.goal.begin";
                    readonly summary: "A goal began";
                }, {
                    readonly type: "channel.goal.end";
                    readonly summary: "A goal ended";
                }, {
                    readonly type: "channel.goal.progress";
                    readonly summary: "A goal was updated, including positive or negative progress";
                }, {
                    readonly type: "channel.guest_star_guest.update";
                    readonly summary: "A guest or slot was updated in an active Guest Star session (beta)";
                }, {
                    readonly type: "channel.guest_star_session.begin";
                    readonly summary: "A Guest Star session began (beta)";
                }, {
                    readonly type: "channel.guest_star_session.end";
                    readonly summary: "A Guest Star session ended (beta)";
                }, {
                    readonly type: "channel.guest_star_settings.update";
                    readonly summary: "The host's Guest Star preferences were updated (beta)";
                }, {
                    readonly type: "channel.hype_train.begin";
                    readonly summary: "A Hype Train began";
                }, {
                    readonly type: "channel.hype_train.end";
                    readonly summary: "A Hype Train ended";
                }, {
                    readonly type: "channel.hype_train.progress";
                    readonly summary: "A Hype Train progressed";
                }, {
                    readonly type: "channel.poll.begin";
                    readonly summary: "A poll started";
                }, {
                    readonly type: "channel.poll.end";
                    readonly summary: "A poll ended";
                }, {
                    readonly type: "channel.poll.progress";
                    readonly summary: "Users responded to a poll";
                }, {
                    readonly type: "channel.prediction.begin";
                    readonly summary: "A Prediction started";
                }, {
                    readonly type: "channel.prediction.end";
                    readonly summary: "A Prediction ended";
                }, {
                    readonly type: "channel.prediction.lock";
                    readonly summary: "A Prediction was locked";
                }, {
                    readonly type: "channel.prediction.progress";
                    readonly summary: "Users participated in a Prediction";
                }, {
                    readonly type: "stream.offline";
                    readonly summary: "The broadcaster stopped a stream";
                }, {
                    readonly type: "stream.online";
                    readonly summary: "The broadcaster started a stream";
                }, {
                    readonly type: "user.authorization.grant";
                    readonly summary: "A user authorized your client ID";
                }, {
                    readonly type: "user.authorization.revoke";
                    readonly summary: "A user's authorization for your client ID was revoked";
                }, {
                    readonly type: "user.update";
                    readonly summary: "A user's display name, email address, or description changed";
                }, {
                    readonly type: "user.whisper.message";
                    readonly summary: "A user received a whisper";
                }];
            };
        };
        readonly credentials: {
            readonly app: {
                readonly type: "client_credentials";
                readonly label: "Twitch application's client ID and secret";
                readonly permissions: "Signs in as the Twitch application itself, with no user. The app access token it gets reads non-sensitive data and manages the application's own EventSub webhook and conduit subscriptions. It cannot act for any user.";
                readonly token_url: "https://id.twitch.tv/oauth2/token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["Register an application on the Twitch developer console (the register-app page linked from the client credentials page). Register it as a Confidential type, since it keeps a client secret.", "Enter the application's client ID and its client secret below."];
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "EventSub webhook secret";
                readonly permissions: "Proves a delivery came from Twitch. It is the secret chosen when an EventSub subscription with the webhook transport is created, and it is used for nothing else. It gives no access to any Twitch account.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "The secret you sent as the transport secret when creating the subscription: an ASCII string of 10 to 100 characters.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.twitch.tv/", "https://dev.twitch.tv/docs/", "https://brand.twitch.com/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://dev.twitch.tv/docs/api/reference/eventsub/", "https://dev.twitch.tv/docs/eventsub/handling-webhook-events/", "https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://dev.twitch.tv/docs/api/reference/eventsub", "https://dev.twitch.tv/docs/api/reference/users", "https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://dev.twitch.tv/docs/eventsub/handling-webhook-events/", "https://dev.twitch.tv/docs/eventsub/", "https://dev.twitch.tv/docs/eventsub/reference.md", "https://dev.twitch.tv/docs/api/reference/eventsub/", "https://dev.twitch.tv/docs/change-log.md"];
            };
        };
    };
};
export default _default;
