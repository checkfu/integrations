export default {
    "format": 1,
    "id": "render",
    "name": "Render",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "render.com",
        "categories": [
            "hosting"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.render.com/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://api-docs.render.com/openapi/render-public-api-1.json",
                "document_base_url": "https://api.render.com/v1",
                "document_operations": [
                    "list_owners"
                ],
                "base_url": "https://api.render.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/owners"
                }
            },
            "events": {
                "deliveries_repeat": true,
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In the Render Dashboard open Integrations, then Webhooks, and choose Create Webhook.",
                    "Enter a name and this URL: {events_url}",
                    "Select the events to send, then create the webhook.",
                    "On the webhook's Settings page copy the signing secret (it begins whsec_) into the box below."
                ],
                "requires": "A workspace on the Pro plan or higher; only workspace admins can create or modify webhooks.",
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /v1/webhooks",
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "ownerId",
                            "label": "Workspace ID"
                        },
                        {
                            "id": "name",
                            "label": "Webhook name",
                            "help": "The name the webhook is shown under in Render."
                        }
                    ],
                    "body": {
                        "ownerId": "{ownerId}",
                        "url": "{events_url}",
                        "name": "{name}",
                        "enabled": true,
                        "eventFilter": "{types}"
                    },
                    "secret": {
                        "from_response": "{secret}"
                    },
                    "expect": {
                        "enabled": true
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /v1/webhooks/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "eventFilter",
                    "response_example": {
                        "source": "https://api-docs.render.com/reference/create-webhook",
                        "request_url": "https://example.test/callback",
                        "request_events": [
                            "deploy_ended"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.render.com/v1/webhooks",
                            "inputs": {
                                "ownerId": "tea-exampleworkspace",
                                "name": "Fixture webhook"
                            },
                            "body": {
                                "ownerId": "tea-exampleworkspace",
                                "url": "https://example.test/callback",
                                "name": "Fixture webhook",
                                "enabled": true,
                                "eventFilter": [
                                    "deploy_ended"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.render.com/v1/webhooks/whk-00000000000000000001"
                        },
                        "body": {
                            "id": "whk-00000000000000000001",
                            "name": "Fixture webhook",
                            "url": "https://example.test/callback",
                            "secret": "whsec_CwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCws=",
                            "enabled": true,
                            "eventFilter": [
                                "deploy_ended"
                            ]
                        }
                    }
                },
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "event_type": "{body.type}",
                "event_id": "{body.data.id}",
                "event_account": "{body.data.serviceId}",
                "require_equal": [
                    [
                        "{header.webhook-id}",
                        "{body.data.id}"
                    ]
                ],
                "field_formats": {
                    "id": "opaque_id",
                    "account": "opaque_id"
                },
                "examples": [
                    {
                        "name": "Deploy completion fields signed using Render's documented Standard Webhooks format",
                        "source": "https://render.com/docs/webhooks",
                        "at": "2026-12-07T00:00:05.000Z",
                        "secret": "whsec_CwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCws=",
                        "headers": {
                            "webhook-id": "evt-00000000000000000001",
                            "webhook-timestamp": "1796601605",
                            "webhook-signature": "v1,4dwWPhFBkefgAh7cJhcKzcDQdreGzko6LvsEuNr6vy4="
                        },
                        "body": "{\"type\":\"deploy_ended\",\"timestamp\":\"2026-12-07T00:00:00.000Z\",\"data\":{\"id\":\"evt-00000000000000000001\",\"serviceId\":\"srv-00000000000000000001\",\"serviceName\":\"Fixture service\",\"status\":\"succeeded\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "deploy_ended",
                            "id": "evt-00000000000000000001",
                            "account": "srv-00000000000000000001"
                        }
                    }
                ],
                "occurred_at": {
                    "value": "{body.timestamp}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "branch_deleted",
                        "summary": "The linked Git branch was deleted; auto-deploys are disabled."
                    },
                    {
                        "type": "build_started",
                        "summary": "A build began."
                    },
                    {
                        "type": "build_ended",
                        "summary": "A build finished; data.status is succeeded, failed or canceled."
                    },
                    {
                        "type": "commit_ignored",
                        "summary": "Auto-deploy was skipped for a commit based on its message."
                    },
                    {
                        "type": "deploy_started",
                        "summary": "A deploy began."
                    },
                    {
                        "type": "deploy_ended",
                        "summary": "A deploy finished; data.status is succeeded, failed or canceled."
                    },
                    {
                        "type": "image_pull_failed",
                        "summary": "Render could not pull an image-backed service's Docker image."
                    },
                    {
                        "type": "job_run_ended",
                        "summary": "A one-off job run finished; data.status is succeeded, failed or canceled."
                    },
                    {
                        "type": "pipeline_minutes_exhausted",
                        "summary": "A build was blocked because pipeline minutes ran out."
                    },
                    {
                        "type": "pre_deploy_started",
                        "summary": "A pre-deploy command began."
                    },
                    {
                        "type": "pre_deploy_ended",
                        "summary": "A pre-deploy command finished."
                    },
                    {
                        "type": "maintenance_started",
                        "summary": "A platform maintenance window began."
                    },
                    {
                        "type": "maintenance_ended",
                        "summary": "A platform maintenance window ended."
                    },
                    {
                        "type": "maintenance_mode_enabled",
                        "summary": "User-initiated maintenance mode was turned on for a web service."
                    },
                    {
                        "type": "maintenance_mode_uri_updated",
                        "summary": "The maintenance page URL was changed."
                    },
                    {
                        "type": "server_available",
                        "summary": "A previously unavailable service became available."
                    },
                    {
                        "type": "server_failed",
                        "summary": "A service became unavailable, usually from a runtime error."
                    },
                    {
                        "type": "server_hardware_failure",
                        "summary": "A service became unavailable due to hardware failure."
                    },
                    {
                        "type": "server_restarted",
                        "summary": "A service restarted."
                    },
                    {
                        "type": "service_suspended",
                        "summary": "A service was suspended."
                    },
                    {
                        "type": "service_resumed",
                        "summary": "A service was resumed."
                    },
                    {
                        "type": "zero_downtime_redeploy_started",
                        "summary": "A Render-initiated zero-downtime deploy began."
                    },
                    {
                        "type": "zero_downtime_redeploy_ended",
                        "summary": "A Render-initiated zero-downtime deploy finished."
                    },
                    {
                        "type": "instance_count_changed",
                        "summary": "A manually scaled service's instance count changed; not triggered for autoscaled services."
                    },
                    {
                        "type": "autoscaling_started",
                        "summary": "Autoscaling began adding or removing instances."
                    },
                    {
                        "type": "autoscaling_ended",
                        "summary": "Autoscaling finished adding or removing instances."
                    },
                    {
                        "type": "autoscaling_config_changed",
                        "summary": "The autoscaling configuration changed."
                    },
                    {
                        "type": "plan_changed",
                        "summary": "The compute plan changed (labeled Instance Type Changed in the Dashboard)."
                    },
                    {
                        "type": "cron_job_run_started",
                        "summary": "A cron job run began."
                    },
                    {
                        "type": "cron_job_run_ended",
                        "summary": "A cron job run finished; data.status is succeeded, failed or canceled."
                    },
                    {
                        "type": "postgres_created",
                        "summary": "A Render Postgres database was created."
                    },
                    {
                        "type": "postgres_available",
                        "summary": "A database became available."
                    },
                    {
                        "type": "postgres_unavailable",
                        "summary": "A database became unavailable."
                    },
                    {
                        "type": "postgres_restarted",
                        "summary": "A database restarted."
                    },
                    {
                        "type": "postgres_backup_started",
                        "summary": "A manual export started."
                    },
                    {
                        "type": "postgres_backup_completed",
                        "summary": "A manual export completed."
                    },
                    {
                        "type": "postgres_backup_failed",
                        "summary": "A manual export failed."
                    },
                    {
                        "type": "postgres_pitr_checkpoint_started",
                        "summary": "A point-in-time recovery daily checkpoint started."
                    },
                    {
                        "type": "postgres_pitr_checkpoint_completed",
                        "summary": "A point-in-time recovery daily checkpoint completed."
                    },
                    {
                        "type": "postgres_pitr_checkpoint_failed",
                        "summary": "A point-in-time recovery daily checkpoint failed."
                    },
                    {
                        "type": "postgres_wal_archive_failed",
                        "summary": "A point-in-time recovery WAL archive failed."
                    },
                    {
                        "type": "postgres_restore_failed",
                        "summary": "A point-in-time restore failed."
                    },
                    {
                        "type": "postgres_restore_succeeded",
                        "summary": "A point-in-time restore succeeded."
                    },
                    {
                        "type": "postgres_upgrade_started",
                        "summary": "A version upgrade started."
                    },
                    {
                        "type": "postgres_upgrade_succeeded",
                        "summary": "A version upgrade succeeded."
                    },
                    {
                        "type": "postgres_upgrade_failed",
                        "summary": "A version upgrade failed."
                    },
                    {
                        "type": "postgres_cluster_leader_changed",
                        "summary": "A high-availability database failed over to its standby."
                    },
                    {
                        "type": "postgres_ha_status_changed",
                        "summary": "High availability was turned on or off."
                    },
                    {
                        "type": "postgres_connection_pool_changed",
                        "summary": "The connection pool configuration changed."
                    },
                    {
                        "type": "postgres_connection_pool_enabled_changed",
                        "summary": "Connection pooling was toggled."
                    },
                    {
                        "type": "postgres_credentials_created",
                        "summary": "A PostgreSQL user was created."
                    },
                    {
                        "type": "postgres_credentials_deleted",
                        "summary": "A PostgreSQL user was deleted."
                    },
                    {
                        "type": "postgres_disk_size_changed",
                        "summary": "Storage capacity changed."
                    },
                    {
                        "type": "postgres_disk_autoscaling_enabled_changed",
                        "summary": "Storage autoscaling was toggled."
                    },
                    {
                        "type": "postgres_read_replicas_changed",
                        "summary": "The number of read replicas changed."
                    },
                    {
                        "type": "postgres_read_replica_stale",
                        "summary": "A read replica stopped syncing with its primary."
                    },
                    {
                        "type": "key_value_available",
                        "summary": "A Render Key Value instance became available."
                    },
                    {
                        "type": "key_value_config_restart",
                        "summary": "A Render Key Value instance restarted."
                    },
                    {
                        "type": "key_value_unhealthy",
                        "summary": "A Render Key Value instance became unhealthy."
                    },
                    {
                        "type": "disk_created",
                        "summary": "A persistent disk was added."
                    },
                    {
                        "type": "disk_updated",
                        "summary": "A persistent disk was changed."
                    },
                    {
                        "type": "disk_deleted",
                        "summary": "A persistent disk was removed."
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Render API key",
                "permissions": "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In the Render Dashboard open Account Settings and choose Create API key; the full key is shown only once."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Lets the holder verify that a webhook delivery came from Render. It cannot call Render.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Shown on the webhook's Settings page; it begins whsec_."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://render.com/docs/api",
                    "https://render.com/docs/api-keys",
                    "https://render.com/docs/webhooks"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://render.com/docs/mcp-server",
                    "https://mcp.render.com/.well-known/oauth-protected-resource"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://render.com/docs/api",
                    "https://api-docs.render.com/openapi/render-public-api-1.json",
                    "https://api-docs.render.com/reference/list-owners.md"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://render.com/docs/webhooks",
                    "https://api-docs.render.com/reference/create-webhook.md",
                    "https://api-docs.render.com/reference/delete-webhook.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.render_live_delivery_and_subscription",
                "detail": "A workspace admin must qualify live registration, delivery and removal. The signed event identifies a service and does not identify the workspace selected when creating the subscription."
            }
        ]
    }
};
