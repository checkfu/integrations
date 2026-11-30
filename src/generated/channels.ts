// Generated from catalog/services/ by bun run generate.
import type { ChannelDefinition } from "../channels.ts"

export const channels = {
  "discord": {
    "name": "Discord",
    "channel": {
      "protocol": "discord-interactions",
      "apiBaseUrl": "https://discord.com/api/v10",
      "toleranceSeconds": 300
    }
  }
} as const satisfies Readonly<Record<string, ChannelDefinition>>
