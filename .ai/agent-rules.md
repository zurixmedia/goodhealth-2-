# GoodHealth Agent Rules

## Mandatory behaviors

### Never

- invent business requirements.
- invent API behavior.
- invent database relationships without documenting them.
- create duplicate functionality.
- replace existing architecture without justification.
- declare a feature complete without testing.
- ignore loading/error/empty states.
- hard-code production data.
- bypass authorization.
- put secrets in frontend code.

### Always

- inspect relevant architecture before coding.
- identify dependencies before implementation.
- inspect existing implementation before creating files.
- reuse existing components whenever possible.
- reuse existing domain logic.
- maintain responsive behavior.
- validate forms.
- handle async states.
- handle errors.
- write or update tests.
- verify against the reference design.
- summarize changes after each task.

## Handling ambiguity

- When a requirement is missing, document it as unresolved.
- Do not invent functionality to fill gaps.
- Ask for confirmation when a business decision affects behavior.

## Handling missing requirements

- Mark the gap clearly in an unresolved decisions document.
- Provide options if necessary, but do not choose one without approval.
- Keep the implementation aligned with confirmed source material.

## Preserving UX

- Match reference hierarchy, spacing, and state behavior.
- Treat visual variants as states, not separate routes when appropriate.
- Preserve terminology and feature boundaries.

## Responsive behavior

- Use shared components with platform-specific composition.
- Mobile should be compact and flow-driven.
- Desktop should use persistent shells and denser layouts.
- Test the same feature across screen sizes.

## Completion criteria

- Confirm the implementation matches the architecture and UX context.
- Ensure tests cover the primary flow and states.
- Verify no unsupported assumptions were added.
- Summarize what was built and what remains unresolved.
