export default {
    "format": 1,
    "id": "wordpress-site",
    "name": "WordPress (self-hosted site)",
    "reference": {
        "domain": "wordpress.org",
        "categories": [
            "website-builder"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "application_password",
                        "send": {
                            "basic": {
                                "username": "{username}",
                                "password": "{password}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /wp-json/wp/v2/users/me",
                    "account": "{name}"
                }
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "Site host",
                "placeholder": "example.com",
                "help": "The host name of your WordPress site, without https:// and without a path.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "application_password": {
                "type": "secret",
                "label": "Application password",
                "permissions": "Everything the WordPress user it was generated for can do through the REST API. Generated from that user's Edit User page in wp-admin, and the site must be served over https.",
                "fields": [
                    {
                        "id": "username",
                        "label": "WordPress username",
                        "help": "The username of the user the application password was generated for."
                    },
                    {
                        "id": "password",
                        "label": "Application password",
                        "secret": true,
                        "help": "Generated on the user's Edit User page in wp-admin (Users, then Edit User). It may be entered with or without its spaces."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/"
                ]
            },
            "brand": {
                "read": "2026-11-30",
                "from": [
                    "https://wordpress.org/",
                    "https://wordpress.org/about/logos/",
                    "https://developer.wordpress.org/",
                    "https://developer.wordpress.org/rest-api/"
                ]
            },
            "credentials": {
                "read": "2026-11-30",
                "from": [
                    "https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/",
                    "https://make.wordpress.org/core/2020/11/05/application-passwords-integration-guide/"
                ]
            },
            "api": {
                "read": "2026-11-30",
                "from": [
                    "https://developer.wordpress.org/rest-api/reference/users/",
                    "https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/"
                ]
            }
        }
    }
};
