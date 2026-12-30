# Design notes (Figma "UI foundations" vs implementation)

Source: Figma "Team Task Management: UI Handoff", marked as an initial direction.

## Implemented as designed
- Colors, 12px card radius, 26px bold heading, 13px body text, 8px spacing base (tokens in `src/index.css`).
- Login: brand panel on the left, "Welcome back" card on the right, approval note under the card.



## Deviations made for accessibility (need designer approval)
| Figma | Implemented | Reason |
|---|---|---|
| Input border `#E2E8F0` | `#7B8AA0` | Contrast against white is 1.2:1; a field boundary needs 3:1 |
| Muted text on the canvas (`#64748B`, 4.4:1) | `#475569` | Below the 4.5:1 minimum for normal text |
| Light placeholder text | `#64748B` (4.8:1 on white) | Light grey placeholders are hard to read |
| 13px input text on phones | 16px below the `sm` breakpoint | Smaller input text makes iOS Safari zoom in on focus |

## Colors that are not in Figma (derived)
`primary-hover #1D4ED8`, `success-ink #047857`, `warning-ink #92400E`, `danger-ink #B91C1C`, `muted-strong #475569`,
`field-border #7B8AA0`. Danger background `#FEF2F2` comes from the Figma color list.
