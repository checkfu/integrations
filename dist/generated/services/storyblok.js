export default {
    "format": 1,
    "id": "storyblok",
    "name": "Storyblok",
    "reference": {
        "domain": "storyblok.com",
        "categories": [
            "cms"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Storyblok space region",
                "default": "eu",
                "choices": [
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "mapi.storyblok.com"
                        }
                    },
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api-us.storyblok.com"
                        }
                    },
                    {
                        "value": "ca",
                        "label": "Canada",
                        "hosts": {
                            "api": "api-ca.storyblok.com"
                        }
                    },
                    {
                        "value": "ap",
                        "label": "Australia",
                        "hosts": {
                            "api": "api-ap.storyblok.com"
                        }
                    },
                    {
                        "value": "cn",
                        "label": "China",
                        "hosts": {
                            "api": "app.storyblokchina.cn"
                        }
                    }
                ]
            },
            {
                "id": "space_id",
                "label": "Space ID",
                "placeholder": "288868932106293",
                "pattern": "^[1-9][0-9]{0,19}$",
                "help": "Copy the numeric ID of the Storyblok space in the selected region."
            }
        ],
        "credentials": {
            "personal_token": {
                "type": "secret",
                "label": "Storyblok personal access token",
                "permissions": "Acts on the spaces the user can access. Changes available to the token depend on the user's role.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Use a personal Management API token from your account settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.storyblok.com/docs/api/management/spaces/retrieve-a-single-space",
                "base_url": "https://{region.api}/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "personal_token",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "personal_token",
                            "settings": {
                                "region": "ca",
                                "space_id": "1234"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api-ca.storyblok.com/v1/spaces/1234"
                            },
                            "auth_headers": {
                                "Authorization": "fixture"
                            },
                            "response": {
                                "body": {
                                    "space": {
                                        "id": 1234
                                    }
                                },
                                "account": "1234"
                            }
                        }
                    ],
                    "request": "GET /spaces/{space_id}",
                    "account": "{space.id}"
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.storyblok.com/docs/api/management",
                    "https://www.storyblok.com/docs/api/management/spaces/retrieve-a-single-space",
                    "https://www.storyblok.com/docs/concepts/access-tokens"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://www.storyblok.com/docs/concepts/webhooks",
                    "https://www.storyblok.com/docs/api/management/webhooks/add-a-webhook",
                    "https://www.storyblok.com/docs/api/management/webhooks"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.storyblok_owner_space_receipt",
                "detail": "Confirm the selected space with an authorized token in its own region. The credential check returns the space identifier only."
            },
            {
                "surface": "events",
                "needs": "events.storyblok_delivery_identity",
                "detail": "Paid webhook plans support signing. Establish a stable delivery identity, exact signed bytes, and an owner-authorized create and remove lifecycle."
            }
        ]
    }
};
