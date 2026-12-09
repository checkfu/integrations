export declare const channel_resource_notifications: {
    readonly "microsoft-teams": {
        readonly base_url: "https://graph.microsoft.com";
        readonly credential: "graph_channel";
        readonly inputs: {
            readonly team: "^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$";
            readonly channel: "^19:[A-Za-z0-9_-]+@thread[.][A-Za-z0-9.]+$";
        };
        readonly id_pattern: "^[0-9]{1,24}$";
        readonly request: "/v1.0/teams/{team}/channels/{channel}/messages/{id}";
        readonly resource_template: "teams('{team}')/channels('{channel}')/messages('{id}')";
        readonly registration: {
            readonly collection: "/v1.0/subscriptions";
            readonly resource: "/teams/{team}/channels/{channel}/messages";
            readonly min_lifetime_seconds: 2700;
            readonly max_lifetime_seconds: 259200;
            readonly validation_query: "validationToken";
            readonly setup: {
                readonly tenant_label: "Tenant ID";
                readonly input_labels: {
                    readonly team: "Team ID";
                    readonly channel: "Channel ID";
                };
            };
            readonly list: {
                readonly items: "value";
                readonly next_link: "@odata.nextLink";
                readonly cursor_query: readonly ["$skiptoken", "$skip"];
            };
            readonly create: {
                readonly resource: "{resource}";
                readonly changeType: "created";
                readonly notificationUrl: "{callback}";
                readonly lifecycleNotificationUrl: "{lifecycle_callback}";
                readonly includeResourceData: false;
                readonly expirationDateTime: "{expires_at}";
                readonly clientState: "{secret}";
            };
            readonly renew: {
                readonly expirationDateTime: "{expires_at}";
            };
            readonly receipt: {
                readonly id: "id";
                readonly resource: "resource";
                readonly callback: "notificationUrl";
                readonly lifecycle_callback: "lifecycleNotificationUrl";
                readonly creator: "creatorId";
                readonly expires_at: "expirationDateTime";
                readonly token: "clientState";
                readonly when: {
                    readonly changeType: "created";
                };
            };
            readonly lifecycle: {
                readonly event: "lifecycleEvent";
                readonly actions: {
                    readonly reauthorizationRequired: "renew";
                    readonly subscriptionRemoved: "recreate";
                };
            };
        };
        readonly notification: {
            readonly items: "value";
            readonly token: "clientState";
            readonly token_max_length: 128;
            readonly subscription: "subscriptionId";
            readonly tenant: "tenantId";
            readonly resource: "resource";
            readonly id: "resourceData.id";
            readonly when: {
                readonly changeType: "created";
            };
        };
        readonly response: {
            readonly inputs: {
                readonly team: "channelIdentity.teamId";
                readonly channel: "channelIdentity.channelId";
            };
            readonly id: "id";
            readonly sender: "from.user.id";
            readonly text: "body.content";
            readonly content_format: "body.contentType";
            readonly occurred_at: "createdDateTime";
            readonly when: {
                readonly messageType: "message";
                readonly deletedDateTime: null;
                readonly replyToId: null;
            };
        };
        readonly reply: {
            readonly suffix: "/replies";
            readonly body: {
                readonly body: {
                    readonly contentType: "text";
                    readonly content: "{text}";
                };
            };
            readonly id: "id";
            readonly parent: "replyToId";
            readonly sender: "from.user.id";
            readonly tenant: "from.user.tenantId";
            readonly identity: {
                readonly request: "/v1.0/me";
                readonly id: "id";
            };
        };
    };
};
