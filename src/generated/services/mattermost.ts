// Generated from catalog/services/mattermost.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "mattermost",
  "name": "Mattermost",
  "reference": {
    "domain": "mattermost.com",
    "categories": [
      "chat"
    ],
    "surfaces": {
      "mcp": {
        "url": "https://{host}/plugins/mattermost-ai/mcp-server/mcp",
        "accepts": [
          {
            "credential": "sign_in"
          },
          {
            "credential": "personal_access_token",
            "send": {
              "header": "Authorization",
              "value": "Bearer {token}"
            }
          }
        ]
      },
      "api": {
        "type": "actions",
        "base_url": "https://{host}",
        "accepts": [
          {
            "credential": "personal_access_token",
            "send": {
              "header": "Authorization",
              "value": "Bearer {token}"
            }
          },
          {
            "credential": "app"
          }
        ],
        "actions": [
          {
            "name": "GetUser",
            "request": "GET /api/v4/users/me",
            "examples": [
              {
                "settings": {
                  "host": "chat.example.com"
                },
                "input": {},
                "request": {
                  "method": "GET",
                  "url": "https://chat.example.com/api/v4/users/me"
                }
              }
            ],
            "summary": "Get the signed-in user. Sensitive information is sanitized out."
          },
          {
            "name": "GetTeamsForUser",
            "request": "GET /api/v4/users/{user_id}/teams",
            "examples": [
              {
                "settings": {
                  "host": "chat.example.com"
                },
                "input": {
                  "user_id": "fixture-user"
                },
                "request": {
                  "method": "GET",
                  "url": "https://chat.example.com/api/v4/users/fixture-user/teams"
                }
              }
            ],
            "summary": "Get a list of teams that a user is on."
          },
          {
            "name": "GetChannelsForTeamForUser",
            "request": "GET /api/v4/users/{user_id}/teams/{team_id}/channels",
            "examples": [
              {
                "settings": {
                  "host": "chat.example.com"
                },
                "input": {
                  "user_id": "fixture-user",
                  "team_id": "fixture-team"
                },
                "request": {
                  "method": "GET",
                  "url": "https://chat.example.com/api/v4/users/fixture-user/teams/fixture-team/channels"
                }
              }
            ],
            "summary": "Get all the channels on a team for a user.",
            "input": {
              "include_deleted": {
                "type": "boolean",
                "description": "Defines if deleted channels should be returned or not."
              },
              "last_delete_at": {
                "type": "integer",
                "description": "Filters the deleted channels by this time in epoch format. Does not have any effect if include_deleted is set to false."
              }
            }
          },
          {
            "name": "GetPostsForChannel",
            "request": "GET /api/v4/channels/{channel_id}/posts",
            "examples": [
              {
                "settings": {
                  "host": "chat.example.com"
                },
                "input": {
                  "channel_id": "fixture-channel"
                },
                "request": {
                  "method": "GET",
                  "url": "https://chat.example.com/api/v4/channels/fixture-channel/posts"
                }
              }
            ],
            "summary": "Get a page of posts in a channel. since must not be used with before, after, page or per_page.",
            "input": {
              "page": {
                "type": "integer",
                "description": "The page to select."
              },
              "per_page": {
                "type": "integer",
                "description": "The number of posts per page."
              },
              "since": {
                "type": "integer",
                "description": "Provide a non-zero value in Unix time milliseconds to select posts modified after that time."
              },
              "before": {
                "type": "string",
                "description": "A post id to select the posts that came before this one."
              },
              "after": {
                "type": "string",
                "description": "A post id to select the posts that came after this one."
              }
            }
          },
          {
            "name": "GetPostThread",
            "request": "GET /api/v4/posts/{post_id}/thread",
            "examples": [
              {
                "settings": {
                  "host": "chat.example.com"
                },
                "input": {
                  "post_id": "fixture-post"
                },
                "request": {
                  "method": "GET",
                  "url": "https://chat.example.com/api/v4/posts/fixture-post/thread"
                }
              }
            ],
            "summary": "Get a post and the rest of the posts in the same thread."
          },
          {
            "name": "CreatePost",
            "request": "POST /api/v4/posts",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 201,
            "examples": [
              {
                "source": "https://docs.mattermost.com/api",
                "settings": {
                  "host": "chat.example.com"
                },
                "input": {
                  "channel_id": "ch-123",
                  "message": "Hello from Mattermost"
                },
                "request": {
                  "method": "POST",
                  "url": "https://chat.example.com/api/v4/posts",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "channel_id": "ch-123",
                    "message": "Hello from Mattermost"
                  }
                },
                "operation": {
                  "path": "/api/v4/posts",
                  "status": 201,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create a new post in a channel. To create the post as a comment on another post, provide root_id.",
            "input": {
              "channel_id": {
                "type": "string",
                "required": true,
                "description": "The channel ID to post in."
              },
              "message": {
                "type": "string",
                "required": true,
                "description": "The message contents, can be formatted with Markdown."
              },
              "root_id": {
                "type": "string",
                "description": "The post ID to comment on."
              }
            }
          }
        ],
        "check": {
          "request": "GET /api/v4/users/me",
          "account": "{username}"
        }
      }
    },
    "settings": [
      {
        "id": "host",
        "label": "Mattermost host",
        "placeholder": "chat.example.com",
        "help": "The host name of your Mattermost server's Site URL, without https:// and without a path.",
        "host": {
          "owner_named": true
        }
      }
    ],
    "credentials": {
      "personal_access_token": {
        "type": "secret",
        "label": "Personal access token",
        "permissions": "Everything the Mattermost account it belongs to can do through the REST API and the MCP server, until it is revoked. A token made for a System Admin account has System Admin privileges.",
        "fields": [
          {
            "id": "token",
            "label": "Personal access token",
            "secret": true,
            "help": "A System Admin first enables personal access tokens in System Console > Integrations > Integration Management; by default only System Admins may create them. Sign in as the account the agent should act as, go to Profile > Security > Personal Access Tokens, select Create Token, enter a description and select Save. Copy the token now: Mattermost does not show it again. A bot account's access token, copied when the bot is created under Integrations > Bot Accounts, works the same way."
          }
        ]
      },
      "sign_in": {
        "type": "oauth_discovered",
        "label": "Sign in with Mattermost",
        "permissions": "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only.",
        "discover": "https://{host}/plugins/mattermost-ai/mcp-server/mcp"
      },
      "app": {
        "type": "oauth",
        "label": "Sign in with your Mattermost OAuth 2.0 application",
        "permissions": "Any action the person who signs in has permission for, through the REST API. Mattermost OAuth 2.0 has no scopes. This sign-in is used on the API only.",
        "authorization_url": "https://{host}/oauth/authorize",
        "token_url": "https://{host}/oauth/access_token",
        "client_auth": "client_secret_post",
        "scopes": [],
        "client": {
          "setup": [
            "A System Admin first sets Enable OAuth 2.0 Service Provider to True in System Console > Integrations > Integration Management.",
            "On your Mattermost server, go to Product menu > Integrations, select OAuth 2.0 Applications, then choose Add OAuth 2.0 Application.",
            "Leave Is Public Client set to No. Enter a Display Name, a Description and a Homepage.",
            "Under Callback URLs, enter: {redirect_url}",
            "Select Save, then copy the Client ID and Client Secret into the boxes below."
          ]
        }
      }
    },
    "sources": {
      "client_auth": {
        "read": "2026-12-12",
        "from": [
          "https://docs.mattermost.com/developers/integrate/apps/authentication/oauth2"
        ]
      },
      "brand": {
        "read": "2026-11-30",
        "from": [
          "https://mattermost.com/",
          "https://mattermost.com/newsroom/"
        ]
      },
      "settings": {
        "read": "2026-11-30",
        "from": [
          "https://docs.mattermost.com/agents/docs/mcp_server",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/introduction.yaml"
        ]
      },
      "mcp": {
        "read": "2026-11-30",
        "from": [
          "https://docs.mattermost.com/agents/docs/mcp_server"
        ]
      },
      "credentials": {
        "read": "2026-11-30",
        "from": [
          "https://docs.mattermost.com/developers/integrate/reference/personal-access-token",
          "https://docs.mattermost.com/developers/integrate/reference/bot-accounts",
          "https://docs.mattermost.com/developers/integrate/apps/authentication/oauth2"
        ]
      },
      "api": {
        "read": "2026-11-30",
        "from": [
          "https://docs.mattermost.com/api",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/introduction.yaml",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/users.yaml",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/teams.yaml",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/channels.yaml",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/posts.yaml"
        ]
      },
      "events": {
        "read": "2026-11-30",
        "from": [
          "https://docs.mattermost.com/developers/integrate/slash-commands/custom",
          "https://docs.mattermost.com/developers/integrate/webhooks/outgoing",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/commands.yaml",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/definitions.yaml",
          "https://docs.mattermost.com/developers/integrate/reference/bot-accounts"
        ]
      },
      "channel": {
        "read": "2026-11-30",
        "from": [
          "https://docs.mattermost.com/developers/integrate/slash-commands/custom",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/posts.yaml",
          "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/definitions.yaml"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
