# Responsive UX

## Supported approach

The architecture explicitly says that mobile and desktop should be responsive compositions of the same underlying product semantics, not separate product designs. This is consistent with the supplied SVG references.

## Matrix

| Flow                            | Desktop                                    | Mobile                                 | Same Behavior? | Difference                                                              |
| ------------------------------- | ------------------------------------------ | -------------------------------------- | -------------- | ----------------------------------------------------------------------- |
| Public landing                  | marketing layout with overview sections    | marketing layout with stacked sections | Yes            | Desktop expands into multi-column composition; mobile stacks vertically |
| Patient onboarding              | broader form/layout and summary            | full-screen step flow                  | Yes            | Desktop uses wider layout; mobile uses sequential screens               |
| Patient appointment booking     | dashboard and multi-panel layout           | sequential booking steps               | Yes            | Desktop preserves more context; mobile reduces context to steps         |
| Patient subscription management | summary cards and richer data tables       | condensed cards and stacked detail     | Yes            | Information density differs by screen width                             |
| Doctor dashboard                | role-specific desktop shell and dense data | compact mobile dashboard               | Yes            | Desktop has more persistent shell and dense metadata                    |
| Doctor messaging/calls          | higher data density and multiple contexts  | compact communication stack            | Yes            | View composition changes, but message and call semantics remain         |

## Explicit rules

- Do not treat mobile as a reduced desktop clone.
- Do not invent new product features for responsiveness.
- The same feature semantics should remain consistent across variants.
- Navigation patterns should adapt to device constraints rather than alter product meaning.
