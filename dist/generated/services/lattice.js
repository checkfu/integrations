export default {
    "format": 1,
    "id": "lattice",
    "name": "Lattice",
    "reference": {
        "domain": "lattice.com",
        "categories": [
            "hr"
        ],
        "settings": [
            {
                "id": "department_id",
                "label": "Lattice department ID",
                "placeholder": "fixture-department",
                "help": "Use the API ID of one department in the organization whose administrator created the credential."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Lattice API key",
                "permissions": "A key carries the same privileges as its creator. Use one dedicated to the intended integration and protect it as an administrator credential.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Generate the key in the intended organization's Lattice admin dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.latticehq.com/v1",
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
                    "request": "GET /department/{department_id}",
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_department",
                        "request": "GET /department/{department_id}",
                        "summary": "Read one department's ID, name, description, URL, and recorded creation time."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.lattice.com/reference/api_department.md"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.lattice.com/docs/authentication-1.md"
                ],
                "quote": "Provide your API key as the bearer auth value."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.lattice_owner_department",
                "detail": "Verify an administrator-issued key against a real department in the intended organization."
            }
        ]
    }
};
