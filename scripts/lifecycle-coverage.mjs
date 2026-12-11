import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { pollSetups } from "@checkfu/integrations/polling"
import { subscriptionSetup } from "@checkfu/integrations/subscriptions"
import { defineService } from "@checkfu/integrations/validate"
import { parse } from "yaml"

const servicesDir = new URL("../catalog/services/", import.meta.url)

export function evaluateLifecycleCoverage() {
  const files = readdirSync(servicesDir).filter(file => file.endsWith(".yaml")).sort()
  const registrations = []
  const polls = []

  for (const file of files) {
    const definition = parse(readFileSync(new URL(file, servicesDir), "utf8"))
    const id = definition.id
    const custom = defineService({ ...definition, id: `custom-${id}` })
    const subscribe = definition.reference.surfaces.events?.subscribe
    if (subscribe !== undefined) {
      const curatedSetup = subscriptionSetup(id)
      const customSetup = subscriptionSetup(custom)
      assert.deepEqual(customSetup, curatedSetup, `${id}: subscriptionSetup custom parity`)
      const example = subscribe.response_example
      registrations.push({
        id,
        hasCreateReceipt: example !== undefined,
        hasCreateRequest: example?.request !== undefined,
        hasChallenge: subscribe.activate !== undefined || subscribe.challenge !== undefined,
        hasActivation: subscribe.activate !== undefined,
        hasRenewal: subscribe.renew !== undefined,
        hasRenewalFixture: example?.renewal !== undefined,
        hasDeactivation: subscribe.deactivate !== undefined,
        hasCleanup: subscribe.unsubscribe !== undefined,
        hasCleanupFixture: example?.cleanup_request !== undefined && example?.cleanup_response !== undefined,
        hasAccountCheck: subscribe.account_check === true,
        customParity: true,
      })
    }

    const declaredPolls = definition.reference.surfaces.poll ?? []
    if (declaredPolls.length > 0) {
      const curatedSetups = pollSetups(id)
      const customSetups = pollSetups(custom)
      assert.deepEqual(customSetups, curatedSetups, `${id}: pollSetups custom parity`)
      for (const poll of declaredPolls) {
        polls.push({
          id,
          pollId: poll.id,
          cursorKind: poll.cursor.kind ?? "watermark",
          examples: poll.examples?.length ?? 0,
          customParity: true,
        })
      }
    }
  }

  const cursorKinds = {}
  for (const poll of polls) {
    cursorKinds[poll.cursorKind] = (cursorKinds[poll.cursorKind] ?? 0) + 1
  }
  const pollServices = new Set(polls.map(poll => poll.id)).size

  return {
    summary: {
      registrationsTotal: registrations.length,
      registrationsWithCreateReceipt: registrations.filter(row => row.hasCreateReceipt).length,
      registrationsWithCreateRequest: registrations.filter(row => row.hasCreateRequest).length,
      registrationsWithActivation: registrations.filter(row => row.hasActivation).length,
      registrationsWithRenewal: registrations.filter(row => row.hasRenewal).length,
      registrationsWithRenewalFixture: registrations.filter(row => row.hasRenewalFixture).length,
      registrationsWithDeactivation: registrations.filter(row => row.hasDeactivation).length,
      registrationsWithCleanup: registrations.filter(row => row.hasCleanup).length,
      registrationsWithCleanupFixture: registrations.filter(row => row.hasCleanupFixture).length,
      pollsTotal: polls.length,
      pollServices,
      cursorKinds,
    },
    registrations,
    polls,
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(JSON.stringify(evaluateLifecycleCoverage().summary, null, 2))
}
