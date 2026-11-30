# Read-only reference import preview

## Review workflow

Run the preview against an existing checkout and a full reference commit SHA. Review endpoint, credential-schema, and capability changes. Resolve conflicts in a separate catalog change, then rerun the preview against the same SHA.

## Output contract

JSON contains the revision, sorted changes, conflicts, and notices. A change includes its folder, ID, action, and sorted structural fields grouped by purpose. Text shows the same information. Exit status 0 means the comparison succeeded, 2 means it found unresolved conflicts, and 1 means it could not compare the inputs.

## Examples

```text
update services/example
  endpoints: reference.surfaces.mcp.url
  credential-schema: reference.credentials.token.fields.0.label
services/retired removed-reference
```

Run a no-op fixture with `node prototypes/reference-preview/prototype.mjs --fixture prototypes/reference-preview/fixtures/noop.json --json`. For a local review, use `--checkout /path/to/reference --revision <full-commit-sha> --json`.

## Read-only guarantee

The preview reads local catalog files and committed Git objects. It uses the same comparison as the writing importer. It has no writer, network step, or generator. Tests compare recursive file hashes before and after both a no-op and a conflicting review.

## Privacy

The report contains identifiers, field paths, structural conflict details, and opt-in review dates. Candidate YAML, template values, endpoint values, and payloads stay out of output. Invalid input produces a short error so parser excerpts stay private.

## Source-age semantics

Provide both `--as-of YYYY-MM-DD` and `--max-age-days N`. Age is the difference between UTC calendar days. Equality with the threshold is recent. A date after the given day is future-dated. These dates document source review and carry no live health claim.

## Integration proposal

A production dry-run mode could share the importer's arguments and comparison, then stop before the writer. A standalone review command leaves the writer's interface smaller. Either approach can preserve the same conflict exit status for both text and JSON.

## Recommendation

Try the prototype on a real catalog review, then design a production entrypoint around the existing plan object. Keep output limited to structural paths and leave conflict resolution to the reviewer.
