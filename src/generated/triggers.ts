// Generated from catalog/triggers/ by bun run generate.
import type { TriggerDefinition } from "../triggers.js"

export const triggers = {
  "webhook": {
    "name": "Signed webhook",
    "protocol": "standard-webhooks",
    "toleranceSeconds": 300
  }
} as const satisfies Readonly<Record<string, TriggerDefinition>>
