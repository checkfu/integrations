export default {
    "format": 1,
    "id": "sinch",
    "name": "Sinch",
    "reference": {
        "domain": "sinch.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "credentials": {},
        "surfaces": {
            "mcp": {
                "url": "https://developers.sinch.com/mcp"
            }
        },
        "sources": {
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.sinch.com/",
                    "https://sinch.com/ai/agent-tools/mcp/"
                ],
                "quote": "No sign-in needed."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.sinch.com/docs/conversation/api-reference/conversation",
                    "https://developers.sinch.com/docs/conversation/getting-started",
                    "https://developers.sinch.com/docs/sms"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.sinch.com/docs/conversation/callbacks"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sinch_conversation_regional_token_receipt",
                "detail": "Use the current Conversation API for new messaging integrations. Verify a bounded read in the selected app region and the exact project and app scope of the token. The standalone SMS API is end of sale."
            },
            {
                "surface": "mcp",
                "needs": "mcp.sinch_build_local_transport",
                "detail": "The hosted connector serves documentation without account credentials. Sinch Build actions use a separate locally deployed server. Account actions are unavailable through the documentation connector."
            },
            {
                "surface": "events",
                "needs": "events.sinch_conversation_callback_binding",
                "detail": "Verify the credential used for inbound Conversation API callbacks, the app identity and region, replay behavior, and authorized webhook removal in an owner account."
            }
        ]
    }
};
