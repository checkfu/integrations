export function projectReference(input, { revision, path, folder }) {
  const sources = Object.fromEntries(
    Object.entries(input.sources).map(([key, { read, from }]) => [key, { read, from }]),
  )
  const publicDefinition = folder === "services"
    ? { categories: input.categories, surfaces: input.surfaces }
    : { kind: input.kind, speaks: input.speaks, models: input.models }
  // Keep the event caveats that the retained setup instructions explicitly point to.
  const setup = input.surfaces?.events?.setup
  const refersToEventGaps = Array.isArray(setup) &&
    setup.some(step => typeof step === "string" && /\bsee the gap on events\b/iu.test(step))
  const gaps = input.gaps?.filter(gap => gap.surface === "settings" ||
    gap.needs.startsWith("settings.") || (refersToEventGaps && gap.surface === "events"))
  return {
    revision,
    path,
    domain: input.domain,
    ...publicDefinition,
    ...(input.settings === undefined ? {} : { settings: input.settings }),
    ...(gaps?.length ? { gaps } : {}),
    credentials: input.credentials,
    sources,
  }
}
