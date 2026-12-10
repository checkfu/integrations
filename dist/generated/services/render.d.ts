declare const _default: {
    readonly format: 1;
    readonly id: "render";
    readonly name: "Render";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "render.com";
        readonly categories: readonly ["hosting"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.render.com/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api-docs.render.com/openapi/render-public-api-1.json";
                readonly document_base_url: "https://api.render.com/v1";
                readonly document_operations: readonly ["list_owners"];
                readonly base_url: "https://api.render.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/owners";
                };
            };
            readonly events: {
                readonly deliveries_repeat: true;
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In the Render Dashboard open Integrations, then Webhooks, and choose Create Webhook.", "Enter a name and this URL: {events_url}", "Select the events to send, then create the webhook.", "On the webhook's Settings page copy the signing secret (it begins whsec_) into the box below."];
                readonly requires: "A workspace on the Pro plan or higher; only workspace admins can create or modify webhooks.";
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /v1/webhooks";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "ownerId";
                        readonly label: "Workspace ID";
                    }, {
                        readonly id: "name";
                        readonly label: "Webhook name";
                        readonly help: "The name the webhook is shown under in Render.";
                    }];
                    readonly body: {
                        readonly ownerId: "{ownerId}";
                        readonly url: "{events_url}";
                        readonly name: "{name}";
                        readonly enabled: true;
                        readonly eventFilter: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{secret}";
                    };
                    readonly expect: {
                        readonly enabled: true;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /v1/webhooks/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "eventFilter";
                    readonly response_example: {
                        readonly source: "https://api-docs.render.com/reference/create-webhook";
                        readonly request_url: "https://example.test/callback";
                        readonly request_events: readonly ["deploy_ended"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.render.com/v1/webhooks";
                            readonly inputs: {
                                readonly ownerId: "tea-exampleworkspace";
                                readonly name: "Fixture webhook";
                            };
                            readonly body: {
                                readonly ownerId: "tea-exampleworkspace";
                                readonly url: "https://example.test/callback";
                                readonly name: "Fixture webhook";
                                readonly enabled: true;
                                readonly eventFilter: readonly ["deploy_ended"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.render.com/v1/webhooks/whk-00000000000000000001";
                        };
                        readonly body: {
                            readonly id: "whk-00000000000000000001";
                            readonly name: "Fixture webhook";
                            readonly url: "https://example.test/callback";
                            readonly secret: "whsec_CwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCws=";
                            readonly enabled: true;
                            readonly eventFilter: readonly ["deploy_ended"];
                        };
                    };
                };
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.data.id}";
                readonly event_account: "{body.data.serviceId}";
                readonly require_equal: readonly [readonly ["{header.webhook-id}", "{body.data.id}"]];
                readonly field_formats: {
                    readonly id: "opaque_id";
                    readonly account: "opaque_id";
                };
                readonly examples: readonly [{
                    readonly name: "Deploy completion fields signed using Render's documented Standard Webhooks format";
                    readonly source: "https://render.com/docs/webhooks";
                    readonly at: "2026-12-07T00:00:05.000Z";
                    readonly secret: "whsec_CwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCws=";
                    readonly headers: {
                        readonly "webhook-id": "evt-00000000000000000001";
                        readonly "webhook-timestamp": "1796601605";
                        readonly "webhook-signature": "v1,4dwWPhFBkefgAh7cJhcKzcDQdreGzko6LvsEuNr6vy4=";
                    };
                    readonly body: "{\"type\":\"deploy_ended\",\"timestamp\":\"2026-12-07T00:00:00.000Z\",\"data\":{\"id\":\"evt-00000000000000000001\",\"serviceId\":\"srv-00000000000000000001\",\"serviceName\":\"Fixture service\",\"status\":\"succeeded\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "deploy_ended";
                        readonly id: "evt-00000000000000000001";
                        readonly account: "srv-00000000000000000001";
                    };
                }];
                readonly occurred_at: {
                    readonly value: "{body.timestamp}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "branch_deleted";
                    readonly summary: "The linked Git branch was deleted; auto-deploys are disabled.";
                }, {
                    readonly type: "build_started";
                    readonly summary: "A build began.";
                }, {
                    readonly type: "build_ended";
                    readonly summary: "A build finished; data.status is succeeded, failed or canceled.";
                }, {
                    readonly type: "commit_ignored";
                    readonly summary: "Auto-deploy was skipped for a commit based on its message.";
                }, {
                    readonly type: "deploy_started";
                    readonly summary: "A deploy began.";
                }, {
                    readonly type: "deploy_ended";
                    readonly summary: "A deploy finished; data.status is succeeded, failed or canceled.";
                }, {
                    readonly type: "image_pull_failed";
                    readonly summary: "Render could not pull an image-backed service's Docker image.";
                }, {
                    readonly type: "job_run_ended";
                    readonly summary: "A one-off job run finished; data.status is succeeded, failed or canceled.";
                }, {
                    readonly type: "pipeline_minutes_exhausted";
                    readonly summary: "A build was blocked because pipeline minutes ran out.";
                }, {
                    readonly type: "pre_deploy_started";
                    readonly summary: "A pre-deploy command began.";
                }, {
                    readonly type: "pre_deploy_ended";
                    readonly summary: "A pre-deploy command finished.";
                }, {
                    readonly type: "maintenance_started";
                    readonly summary: "A platform maintenance window began.";
                }, {
                    readonly type: "maintenance_ended";
                    readonly summary: "A platform maintenance window ended.";
                }, {
                    readonly type: "maintenance_mode_enabled";
                    readonly summary: "User-initiated maintenance mode was turned on for a web service.";
                }, {
                    readonly type: "maintenance_mode_uri_updated";
                    readonly summary: "The maintenance page URL was changed.";
                }, {
                    readonly type: "server_available";
                    readonly summary: "A previously unavailable service became available.";
                }, {
                    readonly type: "server_failed";
                    readonly summary: "A service became unavailable, usually from a runtime error.";
                }, {
                    readonly type: "server_hardware_failure";
                    readonly summary: "A service became unavailable due to hardware failure.";
                }, {
                    readonly type: "server_restarted";
                    readonly summary: "A service restarted.";
                }, {
                    readonly type: "service_suspended";
                    readonly summary: "A service was suspended.";
                }, {
                    readonly type: "service_resumed";
                    readonly summary: "A service was resumed.";
                }, {
                    readonly type: "zero_downtime_redeploy_started";
                    readonly summary: "A Render-initiated zero-downtime deploy began.";
                }, {
                    readonly type: "zero_downtime_redeploy_ended";
                    readonly summary: "A Render-initiated zero-downtime deploy finished.";
                }, {
                    readonly type: "instance_count_changed";
                    readonly summary: "A manually scaled service's instance count changed; not triggered for autoscaled services.";
                }, {
                    readonly type: "autoscaling_started";
                    readonly summary: "Autoscaling began adding or removing instances.";
                }, {
                    readonly type: "autoscaling_ended";
                    readonly summary: "Autoscaling finished adding or removing instances.";
                }, {
                    readonly type: "autoscaling_config_changed";
                    readonly summary: "The autoscaling configuration changed.";
                }, {
                    readonly type: "plan_changed";
                    readonly summary: "The compute plan changed (labeled Instance Type Changed in the Dashboard).";
                }, {
                    readonly type: "cron_job_run_started";
                    readonly summary: "A cron job run began.";
                }, {
                    readonly type: "cron_job_run_ended";
                    readonly summary: "A cron job run finished; data.status is succeeded, failed or canceled.";
                }, {
                    readonly type: "postgres_created";
                    readonly summary: "A Render Postgres database was created.";
                }, {
                    readonly type: "postgres_available";
                    readonly summary: "A database became available.";
                }, {
                    readonly type: "postgres_unavailable";
                    readonly summary: "A database became unavailable.";
                }, {
                    readonly type: "postgres_restarted";
                    readonly summary: "A database restarted.";
                }, {
                    readonly type: "postgres_backup_started";
                    readonly summary: "A manual export started.";
                }, {
                    readonly type: "postgres_backup_completed";
                    readonly summary: "A manual export completed.";
                }, {
                    readonly type: "postgres_backup_failed";
                    readonly summary: "A manual export failed.";
                }, {
                    readonly type: "postgres_pitr_checkpoint_started";
                    readonly summary: "A point-in-time recovery daily checkpoint started.";
                }, {
                    readonly type: "postgres_pitr_checkpoint_completed";
                    readonly summary: "A point-in-time recovery daily checkpoint completed.";
                }, {
                    readonly type: "postgres_pitr_checkpoint_failed";
                    readonly summary: "A point-in-time recovery daily checkpoint failed.";
                }, {
                    readonly type: "postgres_wal_archive_failed";
                    readonly summary: "A point-in-time recovery WAL archive failed.";
                }, {
                    readonly type: "postgres_restore_failed";
                    readonly summary: "A point-in-time restore failed.";
                }, {
                    readonly type: "postgres_restore_succeeded";
                    readonly summary: "A point-in-time restore succeeded.";
                }, {
                    readonly type: "postgres_upgrade_started";
                    readonly summary: "A version upgrade started.";
                }, {
                    readonly type: "postgres_upgrade_succeeded";
                    readonly summary: "A version upgrade succeeded.";
                }, {
                    readonly type: "postgres_upgrade_failed";
                    readonly summary: "A version upgrade failed.";
                }, {
                    readonly type: "postgres_cluster_leader_changed";
                    readonly summary: "A high-availability database failed over to its standby.";
                }, {
                    readonly type: "postgres_ha_status_changed";
                    readonly summary: "High availability was turned on or off.";
                }, {
                    readonly type: "postgres_connection_pool_changed";
                    readonly summary: "The connection pool configuration changed.";
                }, {
                    readonly type: "postgres_connection_pool_enabled_changed";
                    readonly summary: "Connection pooling was toggled.";
                }, {
                    readonly type: "postgres_credentials_created";
                    readonly summary: "A PostgreSQL user was created.";
                }, {
                    readonly type: "postgres_credentials_deleted";
                    readonly summary: "A PostgreSQL user was deleted.";
                }, {
                    readonly type: "postgres_disk_size_changed";
                    readonly summary: "Storage capacity changed.";
                }, {
                    readonly type: "postgres_disk_autoscaling_enabled_changed";
                    readonly summary: "Storage autoscaling was toggled.";
                }, {
                    readonly type: "postgres_read_replicas_changed";
                    readonly summary: "The number of read replicas changed.";
                }, {
                    readonly type: "postgres_read_replica_stale";
                    readonly summary: "A read replica stopped syncing with its primary.";
                }, {
                    readonly type: "key_value_available";
                    readonly summary: "A Render Key Value instance became available.";
                }, {
                    readonly type: "key_value_config_restart";
                    readonly summary: "A Render Key Value instance restarted.";
                }, {
                    readonly type: "key_value_unhealthy";
                    readonly summary: "A Render Key Value instance became unhealthy.";
                }, {
                    readonly type: "disk_created";
                    readonly summary: "A persistent disk was added.";
                }, {
                    readonly type: "disk_updated";
                    readonly summary: "A persistent disk was changed.";
                }, {
                    readonly type: "disk_deleted";
                    readonly summary: "A persistent disk was removed.";
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Render API key";
                readonly permissions: "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the Render Dashboard open Account Settings and choose Create API key; the full key is shown only once.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Lets the holder verify that a webhook delivery came from Render. It cannot call Render.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Shown on the webhook's Settings page; it begins whsec_.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://render.com/docs/api", "https://render.com/docs/api-keys", "https://render.com/docs/webhooks"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://render.com/docs/mcp-server", "https://mcp.render.com/.well-known/oauth-protected-resource"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://render.com/docs/api", "https://api-docs.render.com/openapi/render-public-api-1.json", "https://api-docs.render.com/reference/list-owners.md"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://render.com/docs/webhooks", "https://api-docs.render.com/reference/create-webhook.md", "https://api-docs.render.com/reference/delete-webhook.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.render_live_delivery_and_subscription";
            readonly detail: "A workspace admin must qualify live registration, delivery and removal. The signed event identifies a service and does not identify the workspace selected when creating the subscription.";
        }];
    };
};
export default _default;
