export default {
    "format": 1,
    "id": "drupal",
    "name": "Drupal",
    "reference": {
        "domain": "drupal.org",
        "categories": [
            "cms"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module",
                    "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/what-jsonapi-doesnt-do",
                    "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/security-considerations"
                ],
                "quote": "The Drupal core JSON:API module implements the JSON:API spec for Drupal entities."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/creating-new-resources-post"
                ],
                "quote": "Enable the HTTP Basic Authentication"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.drupal_positive_site_protected_read",
                "detail": "The site owner supplies an HTTPS installation URL, chooses enabled authentication modules, and assigns access to entity types, bundles and fields. Public entities can read successfully without authentication. Verify a known private resource with a limited API role, both authenticated and anonymously, before defining a credential check. JSON:API entities do not provide a universal current-user or login endpoint."
            }
        ]
    }
};
