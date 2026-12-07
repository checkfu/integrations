# Contributing

## Add a service

1. Run `bun run new service <id>` and complete the draft using the [definition format](docs/format.md).
2. Add vendor documentation URLs and their review dates. Record missing details in `gaps`.
3. Run `bun run generate`, `bun run build`, and `bun run stats --write`.
4. Run `bun run verify` and include the generated source and distribution.

The shared suites run against catalog definitions. Add a host journey when
a transport, credential flow, or lifecycle changes. Use a native emulate.dev
service when it covers the behavior under test. See [curating a service](docs/seeding.md).

## Add a provider

1. Create `catalog/providers/<id>.yaml` with its inference routes and credential requirements.
2. Record the vendor documentation that supports the addresses and authentication.
3. Run `bun run generate`, `bun run build`, `bun run stats --write`, and `bun run verify`.

## Enable a webhook source

1. Add vendor verification evidence to the definition. Extend the shared test
   suite when a source needs a new verification rule.
2. Verify a signed SDK sample or a documented example. Include wrong-secret,
   changed-body, and stale-timestamp cases where the scheme supports them.
3. Update the catalog evidence, run `bun run generate` and `bun run build`,
   then run `bun run stats --write` and `bun run verify`.
