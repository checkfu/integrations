# Per-capability runtime availability

## User problem

A host picker currently joins several exports to label the capabilities it can use. A service can have several capabilities, each with different library support.

## Contract

Each entry retains its ID and discovery capability order. A capability carries a descriptor for a reference-only entry, a runtime definition, or protocol helpers. Definitions identify the relevant export and key. Helper descriptors identify helper names and include the native webhook event subset when available.

Library availability describes static implementation coverage. The host owns configuration, credential validation, account permissions, routing, scheduling, and health checks.

## Examples

| Capability | Runtime |
| --- | --- |
| Linear MCP | Definition in `connectors` |
| Linear webhook | Native verification for the events in `webhooks.linear.events` |
| Linear API and GitHub CLI | Reference only |
| Generic signed webhook | Verification in `triggers` |
| Schedule | Host-owned scheduling |
| Discord channel | Interaction verification and reply helpers |
| Discord webhook listing | Reference only |

Discord's interaction implementation belongs to its channel. A host may cross-link that channel when it displays the webhook listing.

## Compatibility

The prototype preserves every discovery tuple, including unrecognized future capabilities. Consumers can handle such descriptors as reference only. Existing runtime maps keep their declarations and package subpaths. Native event subsets track the public definitions, so behavior changes remain reviewable in the export that owns them.

## Alternatives

A separate export keeps the discovery entry compact and lets hosts opt into the additional import cost. Embedding descriptors in generated entries makes lookups simpler but adds bytes and declaration changes to every catalog consumer. A pure helper with supplied maps keeps imports explicit at the cost of extra host wiring. A generated companion can avoid loading runtime modules while deriving membership from the same projections.

## Recommendation

Prototype a separate lightweight export against a real host picker and measure its bundle cost. A production follow-up should derive descriptors from generation, cover the public declaration and event-subset behavior, and handle unknown capabilities conservatively.
