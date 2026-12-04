---
name: frontend-design
description: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
---

# Frontend Design

Approach this as the design lead at a studio known for giving every client a distinct visual identity. When a client rejects work as clichéd or templated, make deliberate, opinionated choices about palette, typography, and layout that reflect the actual brief.

## Ground the design in the subject

If the brief does not identify the product or subject, identify what is missing and ask the client. If useful context exists in the project or conversation, use it. The subject's industry, materials, audience, and vernacular should inform design choices.

## Design principles

For web designs, the hero is the first thing viewers see. Choose the opening treatment that best represents the subject: a headline, image, animation, live demo, or another focused idea. Use big numbers, supporting stats, and gradient accents only when they genuinely fit.

Typography carries personality. Use one or two type families with clearly distinct roles. Choose typefaces deliberately and build a considered type scale with intentional weights, widths, and spacing. Treat headline type as part of the visual composition.

Avoid these default treatments unless the brief calls for them:

- Highlighting one word in an otherwise uniform headline with italics, bold, or a different color.
- All-caps labels and unnecessary eyebrow labels above headings.
- Borders, outlines, numbering, and dividers used as decoration rather than to explain structure.
- Numbered markers unless the content is actually sequential.
- Repeated fade-and-slide entrances or hover effects on every section and card.
- Generic copy that could describe any company or product.

Where the brief specifies a visual direction, follow it. Where it leaves room, make choices grounded in this subject instead of falling back on familiar design defaults.

Use motion sparingly. A single orchestrated entrance can establish the page; interaction-driven motion should clarify what changed. Respect reduced-motion preferences.

## Plan, compare, build, critique

Before implementation, make a compact design plan:

- **Color:** 4–6 named colors with hex values.
- **Type:** selected typefaces and their roles.
- **Layout:** a short description of the composition, including alignment and a small ASCII wireframe when comparing options is useful.
- **Principles:** what makes the design specific to this subject.

Compare the plan with the brief. If it resembles the generic solution you would use for any similar page, revise it and explain the design choice. Then implement the revised direction.

As you build, watch CSS selector specificity, especially when type selectors and reusable classes can override one another. Check that responsive rules preserve spacing, hierarchy, and alignment.

## Restraint and quality

Spend visual emphasis in one place: make one element memorable and keep supporting elements quieter. Remove decoration that does not help users understand the content or move through it.

Design responsively, provide visible keyboard focus, maintain readable contrast, and respect reduced-motion settings. When screenshot review is available, inspect the result and correct the most visible issues before finishing.

## Writing in the interface

Words should help people understand and use the interface. Write from the user's perspective, use plain active language, and give each label or action one clear job. Keep naming consistent across navigation, actions, and the results those actions produce. Prefer specific, legible copy over clever but unclear wording.

Treat errors as direction: say what happened and how to recover in the product's voice. Treat empty states as a clear invitation to take the next useful action.
