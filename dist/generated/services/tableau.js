export default {
    "format": 1,
    "id": "tableau",
    "name": "Tableau",
    "reference": {
        "domain": "tableau.com",
        "categories": [
            "analytics"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Tableau Cloud pod",
                "placeholder": "prod-ca-a.online.tableau.com",
                "host": {
                    "suffixes": [
                        "online.tableau.com"
                    ]
                },
                "help": "Enter the hostname of the Tableau Cloud pod where your site resides."
            },
            {
                "id": "site_id",
                "label": "Tableau site ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Use the site ID returned by the REST API sign-in response."
            }
        ],
        "credentials": {
            "session_token": {
                "type": "secret",
                "label": "Tableau REST session token",
                "permissions": "Uses the signed-in user's project permissions on this site. JWT-backed sessions require tableau:content:read for this operation.",
                "fields": [
                    {
                        "id": "token",
                        "label": "REST session token",
                        "secret": true,
                        "help": "Use the credentials token returned by REST API sign-in for this site and pod."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_projects.htm",
                "base_url": "https://{host}/api/3.30",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "session_token",
                        "send": {
                            "header": "X-Tableau-Auth",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "session_token",
                            "settings": {
                                "host": "prod-ca-a.online.tableau.com",
                                "site_id": "00000000-0000-4000-8000-000000000000"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://prod-ca-a.online.tableau.com/api/3.30/sites/00000000-0000-4000-8000-000000000000/projects?pageSize=1&pageNumber=1",
                                "headers": {
                                    "Accept": "application/json"
                                }
                            },
                            "auth_headers": {
                                "X-Tableau-Auth": "fixture"
                            },
                            "response": {
                                "body": {
                                    "pagination": {
                                        "totalAvailable": "0"
                                    },
                                    "projects": {}
                                },
                                "account": null
                            },
                            "action": "list_first_project"
                        }
                    ],
                    "request": "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1",
                    "response_fields": [
                        "pagination",
                        "projects"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_project",
                        "request": "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1",
                        "response_media_type": "application/json",
                        "summary": "Read up to one project available to the signed-in user."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_projects.htm",
                    "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm",
                    "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_authentication.htm"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.tableau_owner_session_receipt",
                "detail": "Check an owner-authorized Cloud site including session expiry. Session issuance, refresh and Tableau Server deployments require separate qualification."
            }
        ]
    }
};
