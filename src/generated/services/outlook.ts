// Generated from catalog/services/outlook.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "outlook",
  "name": "Microsoft Outlook",
  "reference": {
    "domain": "microsoft.com",
    "categories": [
      "email"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://graph.microsoft.com",
        "accepts": [
          {
            "credential": "sign_in"
          }
        ],
        "check": {
          "request": "GET /v1.0/me",
          "account": "{userPrincipalName}",
          "examples": [
            {
              "source": "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0",
              "credential": "sign_in",
              "credential_values": {
                "access_token": "sample_token"
              },
              "setup_credentials": [],
              "request": {
                "method": "GET",
                "url": "https://graph.microsoft.com/v1.0/me"
              },
              "auth_headers": {},
              "response": {
                "body": {
                  "businessPhones": [
                    "+1 425 555 0109"
                  ],
                  "displayName": "Adele Vance",
                  "givenName": "Adele",
                  "jobTitle": "Retail Manager",
                  "mail": "AdeleV@contoso.com",
                  "mobilePhone": "+1 425 555 0109",
                  "officeLocation": "18/2111",
                  "preferredLanguage": "en-US",
                  "surname": "Vance",
                  "userPrincipalName": "AdeleV@contoso.com",
                  "id": "87d349ed-44d7-43e1-9a83-5f2406dee5bd"
                },
                "account": "AdeleV@contoso.com"
              }
            }
          ]
        },
        "actions": [
          {
            "name": "list_messages",
            "request": "GET /v1.0/me/messages",
            "summary": "List messages in the signed-in user's mailbox. Takes OData query parameters such as $top (1 to 1000, default 10), $select, $filter and $orderby; follow @odata.nextLink for the next page."
          },
          {
            "name": "get_message",
            "request": "GET /v1.0/me/messages/{id}",
            "summary": "Get one message by its id. $select limits the properties returned.",
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/message-get?view=graph-rest-1.0",
                "input": {
                  "id": "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OABGAAAAAAAiQ8W967B7TKBjgx9rVEURBwAiIsqMbYjsT5e-T7KzowPTAAAAAAEMAAAiIsqMbYjsT5e-T7KzowPTAASoXUT3AAA="
                },
                "request": {
                  "method": "GET",
                  "url": "https://graph.microsoft.com/v1.0/me/messages/AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OABGAAAAAAAiQ8W967B7TKBjgx9rVEURBwAiIsqMbYjsT5e-T7KzowPTAAAAAAEMAAAiIsqMbYjsT5e-T7KzowPTAASoXUT3AAA%3D",
                  "headers": {}
                }
              }
            ]
          },
          {
            "name": "send_mail",
            "request": "POST /v1.0/me/sendMail",
            "request_media_type": "application/json",
            "success_status": 202,
            "summary": "Send a message as the signed-in user. The body holds message (required) and optionally saveToSentItems; answers 202 with no body.",
            "input": {
              "message": {
                "type": "object",
                "required": true,
                "description": "The message to send."
              },
              "saveToSentItems": {
                "type": "boolean",
                "description": "Whether to save the message in Sent Items."
              }
            },
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0",
                "input": {
                  "message": {
                    "subject": "9/9/2018: concert",
                    "body": {
                      "contentType": "HTML",
                      "content": "The group represents Nevada."
                    },
                    "toRecipients": [
                      {
                        "emailAddress": {
                          "address": "AlexW@contoso.com"
                        }
                      }
                    ],
                    "internetMessageHeaders": [
                      {
                        "name": "x-custom-header-group-name",
                        "value": "Nevada"
                      },
                      {
                        "name": "x-custom-header-group-id",
                        "value": "NV001"
                      }
                    ]
                  }
                },
                "request": {
                  "method": "POST",
                  "url": "https://graph.microsoft.com/v1.0/me/sendMail",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "message": {
                      "subject": "9/9/2018: concert",
                      "body": {
                        "contentType": "HTML",
                        "content": "The group represents Nevada."
                      },
                      "toRecipients": [
                        {
                          "emailAddress": {
                            "address": "AlexW@contoso.com"
                          }
                        }
                      ],
                      "internetMessageHeaders": [
                        {
                          "name": "x-custom-header-group-name",
                          "value": "Nevada"
                        },
                        {
                          "name": "x-custom-header-group-id",
                          "value": "NV001"
                        }
                      ]
                    }
                  }
                },
                "operation": {
                  "path": "/v1.0/me/sendMail",
                  "status": 202
                }
              }
            ]
          },
          {
            "name": "reply_to_message",
            "request": "POST /v1.0/me/messages/{id}/reply",
            "request_media_type": "application/json",
            "success_status": 202,
            "summary": "Reply to the sender of a message. The body holds comment, or a message with the body, but not both; answers 202 with no body and saves the reply in Sent Items.",
            "input": {
              "comment": {
                "type": "string",
                "description": "A comment to include. Give comment or the message body, not both."
              },
              "message": {
                "type": "object",
                "description": "A message with the reply's recipients or body. Give comment or the message body, not both."
              }
            },
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/message-reply?view=graph-rest-1.0",
                "input": {
                  "id": "AAMkADA1MTAAAAqldOAAA=",
                  "message": {
                    "toRecipients": [
                      {
                        "emailAddress": {
                          "address": "samanthab@contoso.com",
                          "name": "Samantha Booth"
                        }
                      },
                      {
                        "emailAddress": {
                          "address": "randiw@contoso.com",
                          "name": "Randi Welch"
                        }
                      }
                    ]
                  },
                  "comment": "Samantha, Randi, would you name the group please?"
                },
                "request": {
                  "method": "POST",
                  "url": "https://graph.microsoft.com/v1.0/me/messages/AAMkADA1MTAAAAqldOAAA%3D/reply",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "message": {
                      "toRecipients": [
                        {
                          "emailAddress": {
                            "address": "samanthab@contoso.com",
                            "name": "Samantha Booth"
                          }
                        },
                        {
                          "emailAddress": {
                            "address": "randiw@contoso.com",
                            "name": "Randi Welch"
                          }
                        }
                      ]
                    },
                    "comment": "Samantha, Randi, would you name the group please?"
                  }
                },
                "operation": {
                  "path": "/v1.0/me/messages/{id}/reply",
                  "status": 202
                }
              }
            ]
          },
          {
            "name": "list_events",
            "request": "GET /v1.0/me/events",
            "summary": "List events in the signed-in user's default calendar, as single instances and series masters, not expanded occurrences. Takes OData query parameters."
          },
          {
            "name": "list_calendar_view",
            "request": "GET /v1.0/me/calendar/calendarView?startDateTime={startDateTime}&endDateTime={endDateTime}",
            "response_media_type": "application/json",
            "summary": "List the events, including occurrences of recurring ones, between two ISO 8601 times. A time with no offset is read as UTC.",
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/calendar-list-calendarview?view=graph-rest-1.0",
                "input": {
                  "startDateTime": "2017-01-01T19:00:00-08:00",
                  "endDateTime": "2017-01-07T19:00:00-08:00"
                },
                "request": {
                  "method": "GET",
                  "url": "https://graph.microsoft.com/v1.0/me/calendar/calendarView?startDateTime=2017-01-01T19%3A00%3A00-08%3A00&endDateTime=2017-01-07T19%3A00%3A00-08%3A00",
                  "headers": {}
                },
                "operation": {
                  "path": "/v1.0/me/calendar/calendarView",
                  "status": 200,
                  "media_type": "application/json"
                }
              },
              {
                "input": {
                  "startDateTime": "2026-12-10T10:00:00+01:00",
                  "endDateTime": "2026-12-10T11:00:00+01:00"
                },
                "request": {
                  "method": "GET",
                  "url": "https://graph.microsoft.com/v1.0/me/calendar/calendarView?startDateTime=2026-12-10T10%3A00%3A00%2B01%3A00&endDateTime=2026-12-10T11%3A00%3A00%2B01%3A00"
                },
                "operation": {
                  "path": "/v1.0/me/calendar/calendarView",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ]
          },
          {
            "name": "create_event",
            "request": "POST /v1.0/me/events",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 201,
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/user-post-events?view=graph-rest-1.0",
                "input": {
                  "subject": "Let's go for lunch",
                  "start": {
                    "dateTime": "2026-12-10T12:00:00",
                    "timeZone": "Pacific Standard Time"
                  },
                  "end": {
                    "dateTime": "2026-12-10T14:00:00",
                    "timeZone": "Pacific Standard Time"
                  }
                },
                "request": {
                  "method": "POST",
                  "url": "https://graph.microsoft.com/v1.0/me/events",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "subject": "Let's go for lunch",
                    "start": {
                      "dateTime": "2026-12-10T12:00:00",
                      "timeZone": "Pacific Standard Time"
                    },
                    "end": {
                      "dateTime": "2026-12-10T14:00:00",
                      "timeZone": "Pacific Standard Time"
                    }
                  }
                },
                "operation": {
                  "path": "/v1.0/me/events",
                  "status": 201,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Create an event in the default calendar. The body holds subject, body, start and end (each a dateTime and timeZone), location and attendees; answers 201 with the event.",
            "input": {
              "subject": {
                "type": "string",
                "description": "The subject of the event."
              },
              "body": {
                "type": "object",
                "description": "The body of the event."
              },
              "start": {
                "type": "object",
                "description": "The start, as a dateTime and a timeZone."
              },
              "end": {
                "type": "object",
                "description": "The end, as a dateTime and a timeZone."
              },
              "location": {
                "type": "object",
                "description": "The location of the event."
              },
              "attendees": {
                "type": "array",
                "description": "The attendees of the event."
              }
            }
          },
          {
            "name": "update_event",
            "request": "PATCH /v1.0/me/events/{id}",
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://learn.microsoft.com/en-us/graph/api/event-update?view=graph-rest-1.0",
                "input": {
                  "id": "evt-123",
                  "subject": "Updated lunch",
                  "showAs": "busy"
                },
                "request": {
                  "method": "PATCH",
                  "url": "https://graph.microsoft.com/v1.0/me/events/evt-123",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "subject": "Updated lunch",
                    "showAs": "busy"
                  }
                },
                "operation": {
                  "path": "/v1.0/me/events/{id}",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
            "summary": "Change an event. The body holds only the properties to change, such as subject, start, end, attendees, location, body or showAs; answers 200 with the event.",
            "input": {
              "subject": {
                "type": "string",
                "description": "The subject of the event."
              },
              "body": {
                "type": "object",
                "description": "The body of the event."
              },
              "start": {
                "type": "object",
                "description": "The start, as a dateTime and a timeZone."
              },
              "end": {
                "type": "object",
                "description": "The end, as a dateTime and a timeZone."
              },
              "location": {
                "type": "object",
                "description": "The location of the event."
              },
              "attendees": {
                "type": "array",
                "description": "The attendees of the event."
              },
              "showAs": {
                "type": "string",
                "description": "The status to show for the event."
              }
            }
          }
        ]
      },
      "events": {
        "accepts": [
          {
            "credential": "change_secret"
          }
        ],
        "requires": "The subscribing app needs read permission on the resource: Mail.Read or Mail.ReadBasic for messages, Calendars.Read for events. The endpoint must be HTTPS.",
        "setup": [
          "Create the subscription with POST https://graph.microsoft.com/v1.0/subscriptions, for example for the resource me/mailFolders('Inbox')/messages or me/events, with changeType created, updated or deleted.",
          "Set notificationUrl to: {events_url}",
          "Set clientState to a secret text of your choice, up to 128 characters, and enter the same text as the client state below.",
          "Set expirationDateTime. Outlook message, event and contact subscriptions last at most 10,080 minutes, so renew before it passes.",
          "Microsoft Graph first sends a validation request carrying a validationToken query value; it is answered automatically with that token as plain text."
        ],
        "handshake": {
          "when": {
            "query": "validationToken"
          },
          "respond": {
            "status": 200,
            "headers": {
              "Content-Type": "text/plain"
            },
            "body": "{query.validationToken}"
          }
        },
        "verify": {
          "type": "token",
          "body_field": "value.0.clientState"
        },
        "batch": "body.value",
        "event_type": "{event.changeType}",
        "event_id": "{event.id}",
        "types": [
          {
            "type": "created",
            "summary": "A change of type created in the subscribed resource raises a change notification."
          },
          {
            "type": "updated",
            "summary": "A change of type updated in the subscribed resource raises a change notification."
          },
          {
            "type": "deleted",
            "summary": "A change of type deleted in the subscribed resource raises a change notification."
          }
        ],
        "subscribe": {
          "credential": "sign_in",
          "request": "POST /v1.0/subscriptions",
          "inputs": [
            {
              "id": "resource",
              "label": "Resource",
              "placeholder": "me/events",
              "help": "me/mailFolders('Inbox')/messages for new mail in the inbox, me/messages for every folder, or me/events for calendar events.",
              "pattern": "^me/(messages|events|mailFolders\\('[A-Za-z]+'\\)/messages)$"
            }
          ],
          "body": {
            "changeType": "{types}",
            "notificationUrl": "{events_url}",
            "resource": "{resource}",
            "expirationDateTime": "{expires_at}",
            "clientState": "{secret}"
          },
          "types_as": "comma",
          "lasts_seconds": 604800,
          "renew": {
            "request": "PATCH /v1.0/subscriptions/{subscription_id}",
            "response_id": "id",
            "body": {
              "expirationDateTime": "{expires_at}"
            }
          },
          "secret": {
            "generate": {
              "max_length": 128
            }
          },
          "id": "{id}",
          "expires_at": "{expirationDateTime}",
          "unsubscribe": "DELETE /v1.0/subscriptions/{subscription_id}",
          "response_callback_url": "notificationUrl",
          "response_events": "changeType",
          "response_events_format": "comma",
          "response_example": {
            "source": "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0",
            "request_url": "https://example.com/webhooks",
            "request_events": [
              "created"
            ],
            "cleanup_request": {
              "method": "DELETE",
              "url": "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07"
            },
            "cleanup_response": {
              "source": "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0",
              "status": 204
            },
            "request": {
              "method": "POST",
              "url": "https://graph.microsoft.com/v1.0/subscriptions",
              "at": "2026-12-07T12:00:00.000Z",
              "inputs": {
                "resource": "me/mailFolders('Inbox')/messages"
              },
              "secret": "fixture-client-state",
              "body": {
                "changeType": "created",
                "notificationUrl": "https://example.com/webhooks",
                "resource": "me/mailFolders('Inbox')/messages",
                "expirationDateTime": "2026-12-14T12:00:00.000Z",
                "clientState": "fixture-client-state"
              }
            },
            "renewal": {
              "source": "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0",
              "at": "2026-12-07T17:00:00.000Z",
              "request": {
                "method": "PATCH",
                "url": "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07",
                "body": {
                  "expirationDateTime": "2026-12-14T17:00:00.000Z"
                }
              },
              "body": {
                "id": "7f105c7d-2dc5-4530-97cd-4e7ae6534c07",
                "expirationDateTime": "2026-12-12T10:00:00.9825275+00:00"
              },
              "expires_at": "2026-12-12T10:00:00.982Z"
            },
            "body": {
              "id": "7f105c7d-2dc5-4530-97cd-4e7ae6534c07",
              "resource": "me/mailFolders('Inbox')/messages",
              "changeType": "created",
              "notificationUrl": "https://example.com/webhooks",
              "expirationDateTime": "2026-12-07T17:30:00.9825275+00:00"
            }
          }
        }
      }
    },
    "credentials": {
      "sign_in": {
        "type": "oauth",
        "label": "Sign in with your Microsoft Entra app",
        "permissions": "Acts as the person who signs in: it can read and write their mail messages (Mail.ReadWrite), send mail (Mail.Send), read and write their calendars and events (Calendars.ReadWrite), read their profile (User.Read), and renew itself without asking again (offline_access). It cannot reach other people's mailboxes through these delegated permissions.",
        "authorization_url": "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
        "token_url": "https://login.microsoftonline.com/common/oauth2/v2.0/token",
        "client_auth": "client_secret_post",
        "scopes": [
          "User.Read",
          "Mail.ReadWrite",
          "Mail.Send",
          "Calendars.ReadWrite",
          "offline_access"
        ],
        "client": {
          "setup": [
            "Sign in to the Microsoft Entra admin center, go to Entra ID > App registrations and choose New registration.",
            "Name the app. Under Supported account types, choose \"Any Entra ID Tenant + Personal Microsoft accounts\" to allow both work or school and personal sign-ins, or a narrower option if you only need some. The common address this entry uses serves any account type the app allows.",
            "On the app's Overview page, copy the Application (client) ID.",
            "Under Manage choose Authentication, then Add Redirect URI, select the Web tile and enter the address below, then choose Configure.",
            "Redirect address: {redirect_url}",
            "Under Certificates & secrets choose New client secret, add it, and copy the secret Value at once; it is shown only once.",
            "Paste the client ID and the secret value into the boxes below."
          ]
        }
      },
      "change_secret": {
        "type": "secret",
        "label": "Change notification client state",
        "permissions": "Proves a change notification came from Microsoft Graph. Grants no access to Outlook.",
        "fields": [
          {
            "id": "token",
            "label": "Client state",
            "secret": true,
            "help": "A secret text of up to 128 characters that you choose and send as clientState when you create the subscription."
          }
        ]
      }
    },
    "sources": {
      "client_auth": {
        "read": "2026-12-12",
        "from": [
          "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow"
        ]
      },
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://www.microsoft.com/en-us/microsoft-365/outlook/email-and-calendar-software-microsoft-outlook",
          "https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow",
          "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app",
          "https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri",
          "https://learn.microsoft.com/en-us/graph/api/user-list-messages?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-post-events?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0"
        ]
      },
      "mcp": {
        "read": "2026-11-29",
        "from": [
          "https://learn.microsoft.com/en-us/microsoft-agent-365/tooling-servers-overview",
          "https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-mail-tools"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-list-messages?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/message-get?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/message-reply?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-list-events?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/calendar-list-calendarview?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/user-post-events?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/event-update?view=graph-rest-1.0",
          "https://github.com/microsoftgraph/msgraph-metadata"
        ]
      },
      "events": {
        "read": "2026-12-08",
        "from": [
          "https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks",
          "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0",
          "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0"
        ]
      }
    },
    "gaps": [
      {
        "surface": "events",
        "needs": "events.outlook_owner_subscription_lifecycle",
        "detail": "Verify callback validation, credential scope, subscription creation, actual renewal expiry, accepted delivery, and removal on the selected tenant resource."
      }
    ]
  }
} as const satisfies ServiceDefinition
