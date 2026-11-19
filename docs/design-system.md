# Design System

A fonte de verdade é o Figma (página **04–05 · Wireframes & Design System**). No código, os tokens ficam em [`src/styles/tokens.css`](../src/styles/tokens.css) e os componentes em [`src/components/ui.tsx`](../src/components/ui.tsx).

## Cores

| Token | Hex | Uso |
|---|---|---|
| `--color-navy` | `#20243A` | Texto principal, botão primário, superfícies de destaque |
| `--color-bg` | `#F4F0E8` | Fundo do app (off-white) |
| `--color-lilac` | `#76618E` | Destaques, links, estado ativo |
| `--color-gold` | `#D9B968` | Conquistas e marcos (decorativo) |
| `--color-surface` | `#FFFFFF` | Cards e campos |
| `--color-line` | `#E4DED2` | Bordas e divisores |
| `--color-muted` / `--color-subtle` | `#5F6275` / `#8A8C99` | Texto secundário / terciário |
| `--color-success` / `--color-error` | `#3E7B5A` / `#B0473F` | Estados |

**Contraste (WCAG 2.2):** azul sobre off-white 13.4:1 · lilás sobre off-white 4.8:1 · branco sobre azul 15.8:1 · dourado sobre azul 8.1:1. **Dourado sobre off-white tem 1.7:1, então nunca leva texto.**

## Tipografia

| Estilo | Fonte | Tamanho / altura |
|---|---|---|
| Display | Manrope ExtraBold | 32 / 38 |
| H1 · H2 · H3 | Manrope Bold / SemiBold | 26/32 · 20/26 · 17/22 |
| Body Large · Body | Inter Regular | 16/24 · 14/20 |
| Label | Inter Semi Bold | 14/20 |
| Small · Caption | Inter Regular / Medium | 13/18 · 12/16 |
| Overline | Inter Semi Bold, caixa alta, +8% | 11/14 |

## Espaçamento, raios, elevação

- Escala de 4 pt: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48
- Raios: 8 · 12 (botões, campos) · 16–18 (cards) · 24 · full
- Elevação: `--elevation-1` (cards), `--elevation-2` (destaques), `--elevation-3` (overlays)

## Grid

Mobile 390 × 844 · 4 colunas · margem 24 · gutter 16 · navegação inferior de 84 px · áreas de toque ≥ 44 px.

## Componentes

`Button` (primary, secondary, tertiary) · `Field` · `Badge` (neutral, lilac, gold, success, error) · `DemoBadge` · `Chip` · `Progress` · `Meter` (4 etapas) · `ListItem` (default, external, locked) · `Card` · `TopBarLarge` / `TopBarBack` · `BottomNav` · dia do calendário · `Avatar` · medalha de conquista · `FeedbackState` (loading, empty, error, success).
