# Screen Implementation Checklist

Use this checklist for every future GoodHealth screen implementation task.

## REFERENCE

- [ ] Correct SVG identified
- [ ] SVG inspected
- [ ] Reference dimensions understood
- [ ] Assets identified
- [ ] Layout regions identified
- [ ] Navigation pattern identified
- [ ] Repeated visual patterns identified

## ARCHITECTURE

- [ ] Correct role identified
- [ ] Correct platform identified
- [ ] Correct route identified
- [ ] Correct shell identified
- [ ] Authorization requirement identified
- [ ] Authentication requirement identified
- [ ] Server/client boundary respected

## DESIGN

- [ ] Existing tokens used
- [ ] Existing primitives reused
- [ ] Typography hierarchy matched
- [ ] Colors matched
- [ ] Spacing matched
- [ ] Radii matched
- [ ] Shadows matched
- [ ] Icons/assets matched
- [ ] Responsive composition matches reference

## FUNCTIONALITY

- [ ] Correct data source identified
- [ ] Authentication integrated
- [ ] Authorization integrated
- [ ] Validation implemented
- [ ] Loading state handled where required
- [ ] Error state handled where required
- [ ] Empty state handled where required
- [ ] Server-side enforcement preserved

## RESPONSIVE

- [ ] Desktop behavior validated
- [ ] Mobile behavior validated
- [ ] Responsive composition matches references
- [ ] Layout differences preserved by platform

## QUALITY

- [ ] Typecheck passes
- [ ] Tests pass
- [ ] Lint passes
- [ ] Production build passes
- [ ] Visual comparison completed
- [ ] No unsupported screens added
- [ ] No placeholder product behavior introduced

## FINAL GATE

A screen is not ready for completion until all of the above items are checked and the implementation passes the visual and functional validation process.
