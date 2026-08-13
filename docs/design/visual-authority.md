# Visual Authority

This document defines the visual-authority hierarchy for future GoodHealth UI work. It is intentionally conservative and tied to documented evidence in the repo.

## Hierarchy

1. Exact SVG reference for the specific screen or screen group
2. Other SVG references for the same product / role / platform
3. Existing design-system specification
4. Existing UX specification
5. Existing product architecture
6. General implementation conventions

## Rule

When a specific SVG conflicts with a generic convention, the specific reference wins unless it clearly violates a product or technical requirement.

This means the implementation should prefer:

- the actual imported SVG layout and composition
- the same-role and same-platform reference patterns
- the design-system semantic tokens already supported by the reference set
- only then the broader architecture and generic conventions

## Direct authority from the current reference set

The current reference set is the strongest available direct evidence for layout, spacing, and component composition. It is more authoritative than any generic healthcare UI template because it reflects the product-specific GoodHealth visual structure.

### What the SVGs explicitly establish

- pale neutral surface backgrounds with a distinct text-dark neutral palette
- strong blue primary CTA emphasis
- soft and rounded control geometry
- healthcare workflows with minimal decorative noise
- patient and doctor role-specific workflow composition with different density levels
- mobile-first stacked flow patterns and desktop shell patterns

### What the SVGs do not establish

- exact final font family
- exact icon library ownership
- exact source of brand treatments beyond the observed palette and structure
- a final canonical brand or stock asset source

## Practical implementation rule

When a specific icon, form treatment, panel arrangement, or spacing pattern appears in the exact reference for the screen you are implementing, the reference wins over any generic convention. If a value or asset cannot be established from the reference, document the uncertainty rather than inventing a replacement.

## Authority precedence examples

- Specific patient desktop dashboard reference beats generic dashboard conventions.
- Specific doctor mobile flow reference beats a general “all healthcare mobile screens should look the same” assumption.
- General design-system token guidance is useful only when it is consistent with the SVG evidence.
- Exact visual details in the SVG override broader architecture intent when not contradicted by a technical or product requirement.

## Non-authority boundaries

The following do not outrank the SVG evidence without explicit repo approval:

- general CSS defaults
- popular UI libraries or trend-based design choices
- arbitrary font substitution
- generic stock illustrations
- replacement asset libraries that are not present in the reference set

## Final principle

The SVG reference is the highest authority for visual structure, but it is not a license to invent missing details. Where the reference is silent, the repo should document uncertainty instead of guessing.
