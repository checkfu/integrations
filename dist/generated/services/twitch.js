export default {
    "format": 1,
    "id": "twitch",
    "name": "Twitch",
    "reference": {
        "domain": "twitch.tv",
        "categories": [
            "streaming"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.twitch.tv",
                "accepts": [
                    {
                        "credential": "app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}",
                            "headers": {
                                "Client-Id": "{client_id}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /helix/eventsub/subscriptions"
                },
                "actions": [
                    {
                        "name": "list_eventsub_subscriptions",
                        "request": "GET /helix/eventsub/subscriptions",
                        "summary": "List the EventSub webhook and conduit subscriptions the app created. Optional query parameters: status, type, user_id, subscription_id, conduit_id, after; only one filter may be used per request."
                    },
                    {
                        "name": "create_eventsub_subscription",
                        "request": "POST /helix/eventsub/subscriptions",
                        "summary": "Create one EventSub subscription. The JSON body needs type, version, condition and transport (method webhook with callback and a secret of 10 to 100 ASCII characters); an app access token is required for the webhook transport.",
                        "input": {
                            "type": {
                                "type": "string",
                                "required": true,
                                "description": "The subscription type to create."
                            },
                            "version": {
                                "type": "string",
                                "required": true,
                                "description": "The version of the subscription type definition to use."
                            },
                            "condition": {
                                "type": "object",
                                "required": true,
                                "description": "Parameter values specific to the subscription type."
                            },
                            "transport": {
                                "type": "object",
                                "required": true,
                                "description": "Details for how Twitch sends notifications: method (required; one of webhook, websocket, conduit), callback (HTTPS URL on port 443, webhook only), secret (10 to 100 ASCII characters, webhook only), session_id (websocket only), conduit_id (conduit only)."
                            },
                            "is_batching_enabled": {
                                "type": "boolean",
                                "description": "Must be true for drop.entitlement.grant and false or omitted for other types."
                            }
                        }
                    },
                    {
                        "name": "delete_eventsub_subscription",
                        "request": "DELETE /helix/eventsub/subscriptions",
                        "summary": "Delete an EventSub subscription; the required query parameter id names it.",
                        "input": {
                            "id": {
                                "type": "string",
                                "required": true,
                                "description": "The ID of the subscription to delete.",
                                "in": "query"
                            }
                        }
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "A Twitch application's client ID and an app access token, which Twitch requires to create EventSub subscriptions that use the webhook transport. The callback must be an HTTPS URL on port 443; Twitch does not follow redirects.",
                "setup": [
                    "Get an app access token for your Twitch application with the client credentials flow.",
                    "Create each subscription with POST https://api.twitch.tv/helix/eventsub/subscriptions, sending your client ID in the Client-Id header and the app access token as a bearer token. The body names the type, its version and its condition, and sets the transport to the webhook method with {events_url} as the callback and a secret of your choice (10 to 100 ASCII characters). Each subscription takes one type.",
                    "Twitch then sends your callback a verification request containing a challenge, and the engine answers it with the challenge as plain text.",
                    "Copy the secret you chose into the box below."
                ],
                "handshake": {
                    "when": {
                        "method": "POST",
                        "body_field": "challenge"
                    },
                    "verify": true,
                    "respond": {
                        "status": 200,
                        "headers": {
                            "Content-Type": "text/plain"
                        },
                        "body": "{body.challenge}"
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Twitch-Eventsub-Message-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{header.Twitch-Eventsub-Message-Id}{header.Twitch-Eventsub-Message-Timestamp}{body}"
                },
                "event_type": "{header.Twitch-Eventsub-Subscription-Type}",
                "event_id": "{header.Twitch-Eventsub-Message-Id}",
                "types": [
                    {
                        "type": "automod.message.hold",
                        "summary": "A chat message is held for review (version 1 for moderators and the broadcaster; version 2 tells a user that AutoMod caught their message)"
                    },
                    {
                        "type": "automod.message.update",
                        "summary": "A held message was approved or denied (version 2 excludes matches on private blocked terms or links)"
                    },
                    {
                        "type": "automod.settings.update",
                        "summary": "The broadcaster's AutoMod settings changed"
                    },
                    {
                        "type": "automod.terms.update",
                        "summary": "The broadcaster's AutoMod terms changed; private term changes are not sent"
                    },
                    {
                        "type": "channel.ad_break.begin",
                        "summary": "A mid-roll commercial break started"
                    },
                    {
                        "type": "channel.bits.use",
                        "summary": "Bits were used on a channel"
                    },
                    {
                        "type": "channel.cheer",
                        "summary": "A user cheered on a channel"
                    },
                    {
                        "type": "channel.custom_power_up_redemption.add",
                        "summary": "A user redeemed a Custom Power-up"
                    },
                    {
                        "type": "channel.follow",
                        "summary": "A channel received a follow"
                    },
                    {
                        "type": "channel.raid",
                        "summary": "A broadcaster raided another channel"
                    },
                    {
                        "type": "channel.shoutout.create",
                        "summary": "A broadcaster sent a Shoutout"
                    },
                    {
                        "type": "channel.shoutout.receive",
                        "summary": "A broadcaster received a Shoutout"
                    },
                    {
                        "type": "channel.subscribe",
                        "summary": "A user started a subscription, including gift subscriptions; automatic renewals do not notify"
                    },
                    {
                        "type": "channel.subscription.end",
                        "summary": "A subscription ended"
                    },
                    {
                        "type": "channel.subscription.gift",
                        "summary": "A viewer gifted a subscription to one or more users"
                    },
                    {
                        "type": "channel.subscription.message",
                        "summary": "A resubscription notice was posted in chat"
                    },
                    {
                        "type": "channel.update",
                        "summary": "The category, title, content labels, or broadcast language changed"
                    },
                    {
                        "type": "channel.vip.add",
                        "summary": "A VIP was added to the channel"
                    },
                    {
                        "type": "channel.vip.remove",
                        "summary": "A VIP was removed from the channel"
                    },
                    {
                        "type": "channel.ban",
                        "summary": "A viewer was banned"
                    },
                    {
                        "type": "channel.moderate",
                        "summary": "A moderator performed a moderation action (version 2 includes warnings)"
                    },
                    {
                        "type": "channel.moderator.add",
                        "summary": "A user was given moderator privileges"
                    },
                    {
                        "type": "channel.moderator.remove",
                        "summary": "A user's moderator privileges were removed"
                    },
                    {
                        "type": "channel.shield_mode.begin",
                        "summary": "Shield Mode was activated"
                    },
                    {
                        "type": "channel.shield_mode.end",
                        "summary": "Shield Mode was deactivated"
                    },
                    {
                        "type": "channel.suspicious_user.message",
                        "summary": "A suspicious user sent a chat message"
                    },
                    {
                        "type": "channel.suspicious_user.update",
                        "summary": "A user's suspicious-user status changed"
                    },
                    {
                        "type": "channel.unban",
                        "summary": "A viewer was unbanned or had a timeout removed"
                    },
                    {
                        "type": "channel.unban_request.create",
                        "summary": "A user created an unban request"
                    },
                    {
                        "type": "channel.unban_request.resolve",
                        "summary": "An unban request was resolved"
                    },
                    {
                        "type": "channel.warning.acknowledge",
                        "summary": "A user acknowledged a warning"
                    },
                    {
                        "type": "channel.warning.send",
                        "summary": "A user was sent a warning"
                    },
                    {
                        "type": "channel.channel_points_automatic_reward_redemption.add",
                        "summary": "A viewer redeemed an automatic reward (version 1 also covers a built-in Power-up using Bits)"
                    },
                    {
                        "type": "channel.channel_points_custom_reward_redemption.add",
                        "summary": "A user redeemed a custom reward"
                    },
                    {
                        "type": "channel.channel_points_custom_reward_redemption.update",
                        "summary": "A custom reward redemption's status changed"
                    },
                    {
                        "type": "channel.channel_points_custom_reward.add",
                        "summary": "A custom reward was created"
                    },
                    {
                        "type": "channel.channel_points_custom_reward.remove",
                        "summary": "A custom reward was removed"
                    },
                    {
                        "type": "channel.channel_points_custom_reward.update",
                        "summary": "A custom reward was updated"
                    },
                    {
                        "type": "channel.charity_campaign.donate",
                        "summary": "A user donated to the campaign"
                    },
                    {
                        "type": "channel.charity_campaign.progress",
                        "summary": "Progress was made toward the goal, or the goal changed"
                    },
                    {
                        "type": "channel.charity_campaign.start",
                        "summary": "A campaign started or resumed"
                    },
                    {
                        "type": "channel.charity_campaign.stop",
                        "summary": "A campaign stopped"
                    },
                    {
                        "type": "channel.chat_settings.update",
                        "summary": "Chat settings were updated"
                    },
                    {
                        "type": "channel.chat.clear",
                        "summary": "All messages were cleared from chat"
                    },
                    {
                        "type": "channel.chat.clear_user_messages",
                        "summary": "One user's messages were cleared after a ban or timeout"
                    },
                    {
                        "type": "channel.chat.message",
                        "summary": "A user sent a message to a chat room"
                    },
                    {
                        "type": "channel.chat.message_delete",
                        "summary": "A specific message was removed"
                    },
                    {
                        "type": "channel.chat.notification",
                        "summary": "An event that appears in chat occurred"
                    },
                    {
                        "type": "channel.chat.user_message_hold",
                        "summary": "A user's message was caught by AutoMod"
                    },
                    {
                        "type": "channel.chat.user_message_update",
                        "summary": "A moderator approved or denied a held message"
                    },
                    {
                        "type": "channel.shared_chat.begin",
                        "summary": "A channel became active in a shared chat session"
                    },
                    {
                        "type": "channel.shared_chat.update",
                        "summary": "The active shared chat session the channel is in changed"
                    },
                    {
                        "type": "channel.shared_chat.end",
                        "summary": "A channel left a shared chat session or the session ended"
                    },
                    {
                        "type": "conduit.shard.disabled",
                        "summary": "An enabled conduit shard changed to another status"
                    },
                    {
                        "type": "drop.entitlement.grant",
                        "summary": "A Drop entitlement was granted to a user"
                    },
                    {
                        "type": "extension.bits_transaction.create",
                        "summary": "A Bits transaction occurred for an extension"
                    },
                    {
                        "type": "channel.goal.begin",
                        "summary": "A goal began"
                    },
                    {
                        "type": "channel.goal.end",
                        "summary": "A goal ended"
                    },
                    {
                        "type": "channel.goal.progress",
                        "summary": "A goal was updated, including positive or negative progress"
                    },
                    {
                        "type": "channel.guest_star_guest.update",
                        "summary": "A guest or slot was updated in an active Guest Star session (beta)"
                    },
                    {
                        "type": "channel.guest_star_session.begin",
                        "summary": "A Guest Star session began (beta)"
                    },
                    {
                        "type": "channel.guest_star_session.end",
                        "summary": "A Guest Star session ended (beta)"
                    },
                    {
                        "type": "channel.guest_star_settings.update",
                        "summary": "The host's Guest Star preferences were updated (beta)"
                    },
                    {
                        "type": "channel.hype_train.begin",
                        "summary": "A Hype Train began"
                    },
                    {
                        "type": "channel.hype_train.end",
                        "summary": "A Hype Train ended"
                    },
                    {
                        "type": "channel.hype_train.progress",
                        "summary": "A Hype Train progressed"
                    },
                    {
                        "type": "channel.poll.begin",
                        "summary": "A poll started"
                    },
                    {
                        "type": "channel.poll.end",
                        "summary": "A poll ended"
                    },
                    {
                        "type": "channel.poll.progress",
                        "summary": "Users responded to a poll"
                    },
                    {
                        "type": "channel.prediction.begin",
                        "summary": "A Prediction started"
                    },
                    {
                        "type": "channel.prediction.end",
                        "summary": "A Prediction ended"
                    },
                    {
                        "type": "channel.prediction.lock",
                        "summary": "A Prediction was locked"
                    },
                    {
                        "type": "channel.prediction.progress",
                        "summary": "Users participated in a Prediction"
                    },
                    {
                        "type": "stream.offline",
                        "summary": "The broadcaster stopped a stream"
                    },
                    {
                        "type": "stream.online",
                        "summary": "The broadcaster started a stream"
                    },
                    {
                        "type": "user.authorization.grant",
                        "summary": "A user authorized your client ID"
                    },
                    {
                        "type": "user.authorization.revoke",
                        "summary": "A user's authorization for your client ID was revoked"
                    },
                    {
                        "type": "user.update",
                        "summary": "A user's display name, email address, or description changed"
                    },
                    {
                        "type": "user.whisper.message",
                        "summary": "A user received a whisper"
                    }
                ]
            }
        },
        "credentials": {
            "app": {
                "type": "client_credentials",
                "label": "Twitch application's client ID and secret",
                "permissions": "Signs in as the Twitch application itself, with no user. The app access token it gets reads non-sensitive data and manages the application's own EventSub webhook and conduit subscriptions. It cannot act for any user.",
                "token_url": "https://id.twitch.tv/oauth2/token",
                "scopes": [],
                "client": {
                    "setup": [
                        "Register an application on the Twitch developer console (the register-app page linked from the client credentials page). Register it as a Confidential type, since it keeps a client secret.",
                        "Enter the application's client ID and its client secret below."
                    ]
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "EventSub webhook secret",
                "permissions": "Proves a delivery came from Twitch. It is the secret chosen when an EventSub subscription with the webhook transport is created, and it is used for nothing else. It gives no access to any Twitch account.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "The secret you sent as the transport secret when creating the subscription: an ASCII string of 10 to 100 characters."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twitch.tv/",
                    "https://dev.twitch.tv/docs/",
                    "https://brand.twitch.com/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://dev.twitch.tv/docs/api/reference/eventsub/",
                    "https://dev.twitch.tv/docs/eventsub/handling-webhook-events/",
                    "https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://dev.twitch.tv/docs/api/reference/eventsub",
                    "https://dev.twitch.tv/docs/api/reference/users",
                    "https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://dev.twitch.tv/docs/eventsub/handling-webhook-events/",
                    "https://dev.twitch.tv/docs/eventsub/",
                    "https://dev.twitch.tv/docs/eventsub/reference.md",
                    "https://dev.twitch.tv/docs/api/reference/eventsub/",
                    "https://dev.twitch.tv/docs/change-log.md"
                ]
            }
        }
    }
};
