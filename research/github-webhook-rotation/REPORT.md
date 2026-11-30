# GitHub webhook receipt identity during signing-secret rotation

## Observed code behavior

The verifier authenticates the raw body and returns its verified MAC as the receipt ID. The synthetic probe authenticates the same body with two generated keys. Reusing a key produces the same receipt ID. Changing the signing key produces a different receipt ID. Changing unsigned delivery and event headers leaves the authenticated result unchanged.

## Provider evidence

GitHub documents how the signing secret and payload determine the MAC. Its redelivery guidance says the delivery header is retained. The REST reference describes editing webhook settings and redelivering a delivery. These sources leave the signing key for historical redeliveries after rotation unspecified. [Validating deliveries](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) · [Redelivery header](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks#use-the-x-github-delivery-header) · [Webhook REST reference](https://docs.github.com/en/rest/repos/webhooks)

## Decision

Provider behavior is inconclusive. Keep the existing receipt ID. The offline result establishes how this verifier would behave if an identical payload arrived under a different signing key.

## Compatibility

Hosts can persist the current signature-derived ID under a binding and provider namespace. A later identity migration would need to account for both legacy and new IDs over the host's replay-store retention window. A body-only digest could merge distinct deliveries with identical bytes. A design for different IDs should establish that behavior explicitly and calculate any candidate ID after authentication. The unsigned delivery header can help correlate observations.

## Next experiment

With separate authorization, use a disposable repository and webhook. Observe the same historical delivery before and after changing the test signing secret. Compare raw body equality and which key authenticates each attempt, then record whether the verified receipt remains the same. Record outcomes and provider scope without keeping secrets, signatures, or payloads in the report.
