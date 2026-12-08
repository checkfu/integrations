export default {
    "format": 1,
    "id": "jenkins",
    "name": "Jenkins",
    "reference": {
        "domain": "jenkins.io",
        "categories": [
            "ci-cd"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Jenkins server hostname",
                "placeholder": "ci.example.com",
                "host": {
                    "owner_named": true
                },
                "help": "Enter the hostname of a Jenkins installation served at the root of its own HTTPS address."
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Jenkins user API token",
                "permissions": "API authority follows the Jenkins user and its assigned permissions. Use a dedicated user with access limited to the intended controller resources.",
                "fields": [
                    {
                        "id": "user",
                        "label": "Jenkins user ID",
                        "secret": false,
                        "help": "Use the Jenkins username associated with the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create an API token through the dedicated user's Jenkins account settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "basic": {
                                "username": "{user}",
                                "password": "{token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /whoAmI/api/json?tree=name,authenticated,anonymous",
                    "account": "{name}",
                    "expect": {
                        "authenticated": true,
                        "anonymous": false
                    }
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /whoAmI/api/json?tree=name,authenticated,anonymous",
                        "summary": "Read the current Jenkins username and authentication state from this controller."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.jenkins.io/doc/book/using/remote-access-api/",
                    "https://www.jenkins.io/doc/book/security/access-control/permissions/",
                    "https://javadoc.jenkins.io/hudson/security/WhoAmI.html",
                    "https://raw.githubusercontent.com/jenkinsci/jenkins/master/core/src/main/java/hudson/security/WhoAmI.java"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.jenkins.io/doc/book/system-administration/authenticating-scripted-clients/"
                ],
                "quote": "HTTP BASIC authentication"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.jenkins_owner_controller_token",
                "detail": "Verify an actual limited user token against its intended controller. Hosted entry and checks for two-field Basic credentials need separate support. The declared address covers a controller served at the root of its own HTTPS hostname."
            }
        ]
    }
};
