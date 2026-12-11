// Generated from catalog/services/servicenow.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "servicenow",
  "name": "ServiceNow",
  "reference": {
    "domain": "servicenow.com",
    "categories": [
      "it-service-management"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://{host}",
        "accepts": [
          {
            "credential": "oauth_app"
          },
          {
            "credential": "basic",
            "send": {
              "basic": {
                "username": "{username}",
                "password": "{password}"
              }
            }
          }
        ],
        "headers": {
          "Accept": "application/json"
        },
        "check": {
          "request": "GET /api/now/table/sys_user?sysparm_limit=1",
          "account": "{result.0.sys_id}"
        },
        "actions": [
          {
            "name": "list_users",
            "request": "GET /api/now/table/sys_user",
            "response_media_type": "application/json",
            "examples": [
              {
                "settings": {
                  "host": "myinstance.service-now.com"
                },
                "input": {},
                "request": {
                  "method": "GET",
                  "url": "https://myinstance.service-now.com/api/now/table/sys_user",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/api/now/table/sys_user",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Retrieve multiple records from the sys_user table, the same table the connection check reads.",
            "input": {
              "sysparm_query": {
                "type": "string",
                "description": "Encoded query used to filter the result set."
              },
              "sysparm_fields": {
                "type": "string",
                "description": "Comma-separated list of fields to return in the response."
              },
              "sysparm_limit": {
                "type": "number",
                "description": "Maximum number of records to return."
              }
            }
          },
          {
            "name": "list_records",
            "request": "GET /api/now/table/{tableName}",
            "response_media_type": "application/json",
            "examples": [
              {
                "settings": {
                  "host": "myinstance.service-now.com"
                },
                "input": {
                  "tableName": "incident"
                },
                "request": {
                  "method": "GET",
                  "url": "https://myinstance.service-now.com/api/now/table/incident",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/api/now/table/{tableName}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Retrieve multiple records from the named table.",
            "input": {
              "sysparm_query": {
                "type": "string",
                "description": "Encoded query used to filter the result set."
              },
              "sysparm_fields": {
                "type": "string",
                "description": "Comma-separated list of fields to return in the response."
              },
              "sysparm_limit": {
                "type": "number",
                "description": "Maximum number of records to return."
              },
              "sysparm_offset": {
                "type": "number",
                "description": "Starting record index for which to begin retrieving records. Use this value to paginate record retrieval."
              },
              "sysparm_display_value": {
                "type": "string",
                "description": "Determines the type of data returned, either the actual values from the database or the display values of the fields.",
                "enum": [
                  "true",
                  "false",
                  "all"
                ]
              }
            }
          },
          {
            "name": "get_record",
            "request": "GET /api/now/table/{tableName}/{sys_id}",
            "response_media_type": "application/json",
            "examples": [
              {
                "settings": {
                  "host": "myinstance.service-now.com"
                },
                "input": {
                  "tableName": "incident",
                  "sys_id": "1234567890abcdef1234567890abcdef"
                },
                "request": {
                  "method": "GET",
                  "url": "https://myinstance.service-now.com/api/now/table/incident/1234567890abcdef1234567890abcdef",
                  "headers": {
                    "Accept": "application/json"
                  }
                },
                "operation": {
                  "path": "/api/now/table/{tableName}/{sys_id}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Retrieve the record identified by the sys_id from the named table.",
            "input": {
              "sysparm_fields": {
                "type": "string",
                "description": "Comma-separated list of fields to return in the response."
              },
              "sysparm_display_value": {
                "type": "string",
                "description": "Determines the type of data returned, either the actual values from the database or the display values of the fields.",
                "enum": [
                  "true",
                  "false",
                  "all"
                ]
              }
            }
          }
        ]
      }
    },
    "settings": [
      {
        "id": "host",
        "label": "Instance host",
        "placeholder": "myinstance.service-now.com",
        "help": "The host name of your ServiceNow instance, without https:// and without a path, such as myinstance.service-now.com or the custom domain you set up for it.",
        "host": {
          "owner_named": true,
          "suffixes": [
            "service-now.com"
          ]
        }
      }
    ],
    "credentials": {
      "oauth_app": {
        "type": "oauth",
        "label": "Sign in with your ServiceNow OAuth app",
        "permissions": "Whatever the person who approves the sign-in can do through the instance's REST APIs, as that person. The app is one you register on your own instance, and the instance lets the person allow or deny access and revoke the tokens it issued.",
        "authorization_url": "https://{host}/oauth_auth.do",
        "token_url": "https://{host}/oauth_token.do",
        "scopes": [],
        "client": {
          "setup": [
            "On the instance you entered above (register the application on that same instance), activate the OAuth 2.0 plugin and set the system property com.snc.platform.security.oauth.is.active to true.",
            "Open System OAuth, then Application Registry, click New, and click Create an OAuth API endpoint for external clients.",
            "Set Redirect URL to {redirect_url} and make sure Active is selected.",
            "Leave Client Secret blank to have the instance generate one, submit the form, then copy the Client ID and Client Secret it shows (the lock icon displays the secret)."
          ]
        }
      },
      "basic": {
        "type": "secret",
        "label": "User name and password",
        "permissions": "Everything the instance user can do through the REST APIs, according to that user's roles. The password is sent with every request.",
        "fields": [
          {
            "id": "username",
            "label": "User name",
            "help": "The user name of an instance user that may call the REST APIs."
          },
          {
            "id": "password",
            "label": "Password",
            "secret": true,
            "help": "That user's password."
          }
        ]
      }
    },
    "sources": {
      "settings": {
        "read": "2026-11-30",
        "from": [
          "https://www.servicenow.com/docs/api/khub/maps/oL66E_cwDD_tnWQYzYPRdA/topics/PtOrXooh~NtwD5GLDI6RaA/content",
          "https://www.servicenow.com/docs/api/khub/maps/GOfWgam_hnLy1~sy07BOkA/topics/60K~4vtRjpLbzwFE4Nk5Bg/content"
        ]
      },
      "credentials": {
        "read": "2026-11-30",
        "from": [
          "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/iEWwA3AJ~k5FlENWjZrU3g/content",
          "https://www.servicenow.com/docs/api/khub/maps/oL66E_cwDD_tnWQYzYPRdA/topics/Ylslr8U9Mt8TKYFaw0X8JQ/content",
          "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/sdN7s7eThki5zJq6LAmssA/content"
        ]
      },
      "api": {
        "read": "2026-11-30",
        "from": [
          "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/sdN7s7eThki5zJq6LAmssA/content",
          "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/zBcMrm_L_50lh2HSrk5mhg/content",
          "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/Lt8E1KZ6FaQmkukbog4LaA/content"
        ]
      },
      "mcp": {
        "read": "2026-11-30",
        "from": [
          "https://www.servicenow.com/docs/api/khub/maps/XRgEFx7nPN6ciT_BBIvnbg/topics/Y7MoKV0btfMX_GTIzo7_Qw/content"
        ]
      },
      "events": {
        "read": "2026-11-30",
        "from": [
          "https://www.servicenow.com/docs/api/khub/maps/sPnEbors95h6DhgBlE~f0A/topics/H0tZcIAl~P7kHehB2i56bA/content"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
