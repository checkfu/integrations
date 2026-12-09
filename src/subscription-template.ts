export const subscriptionRequestPattern = /^(POST|PUT|PATCH|DELETE) (\/[^\s\\]*)$/u
export const subscriptionResponseFieldPattern = /^\{([A-Za-z0-9_.-]+)\}$/u

export function subscriptionPath(template: unknown): readonly string[] | undefined {
  const request = typeof template === "string" ? subscriptionRequestPattern.exec(template)?.[2] : undefined
  if (request === undefined || request.startsWith("//") || request.includes("#")) return undefined
  const segments = request.split("?", 1)[0]?.split("/")
  return segments?.some(segment => /^(?:\.|%2e){1,2}$/iu.test(segment)) ? undefined : segments
}

export function hasExactValue(value: unknown, template: string): boolean {
  return value === template || (value !== null && typeof value === "object" &&
    Object.values(value).some(child => hasExactValue(child, template)))
}
