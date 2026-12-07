# Integration decisions

Give each decision a dated heading. In three to six lines, record the decision,
the evidence behind it, and the alternative considered.

## 2026-12-07 · Patch releases

The owner directed each package release to increment its patch number by one.
Record breaking changes under **Breaking** in the changelog.
This supersedes the roadmap's minor-release and fixed launch-version proposals.

## 2026-12-07 · Target list in the repository

The roadmap and the owner's CSV arrived together. Keep the 500 ranked targets
and 175 reserve entries in `catalog/targets.csv` from the first pull request.
This gives the catalog work a versioned input before the seeding gates land.
