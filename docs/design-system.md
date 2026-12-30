# Design System

A fonte de verdade é o Figma (página **04–05 · Wireframes & Design System**). No código, os tokens ficam em [`src/styles/tokens.css`](../src/styles/tokens.css) e os componentes em [`src/components/ui.tsx`](../src/components/ui.tsx).

## Cores

| Token | Hex | Uso |
|---|---|---|
| `--color-navy` (ameixa) | `#3F3048` | Texto principal, botão primário, superfícies de destaque |
| `--color-bg` (creme) | `#F1EEDB` | Fundo do app |
| `--color-lilac` (terracota) | `#A24F41` | Destaques, links, estado ativo |
| `--color-lilac-soft` | `#F8E6E0` | Fundo de item ativo e escolha feita |
| `--color-gold` (rosa) | `#E7B8B5` | Botão sobre ameixa, detalhes |
| `--color-gold-soft` (sálvia) | `#E8E7D3` | Recado da professora |
| `--color-gold-deep` (oliva) | `#4F5639` | Texto sobre sálvia, conquistas |
| `--color-surface` | `#FFFEF8` | Cards e campos |
| `--color-line` | `#DDD8C0` | Bordas e divisores |
| `--color-muted` / `--color-subtle` | `#65566B` / `#76687A` | Texto secundário / terciário |
| `--color-success` / `--color-error` | `#566040` / `#9E2B25` | Estados |

Os nomes dos tokens vieram da v0.1 e foram mantidos; só os valores mudaram.

**Contraste (WCAG 2.2):** ameixa sobre creme 10.4:1 · terracota sobre creme 4.8:1 · branco sobre ameixa 12.0:1 · rosa sobre ameixa 6.9:1. **Rosa sobre creme tem 1.5:1, então nunca leva texto.**

## Tipografia

| Estilo | Fonte | Tamanho / altura |
|---|---|---|
| Display | Fraunces SemiBold | 32 / 38 |
| H1 · H2 · H3 | Fraunces SemiBold (H3: DM Sans) | 26/32 · 20/26 · 17/22 |
| Body Large · Body | DM Sans Regular | 16/24 · 14/20 |
| Label | DM Sans Semi Bold | 14/20 |
| Small · Caption | DM Sans Regular / Medium | 13/18 · 12/16 |
| Overline | DM Sans Semi Bold, caixa alta, +8% | 11/14 |

## Espaçamento, raios, elevação

- Escala de 4 pt: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48
- Raios: 8 · 12 (botões, campos) · 16–18 (cards) · 24 · full
- Elevação: `--elevation-1` (cards), `--elevation-2` (destaques), `--elevation-3` (overlays)

## Grid

Mobile 390 × 844 · 4 colunas · margem 24 · gutter 16 · navegação inferior de 84 px · áreas de toque ≥ 44 px.

## Componentes

`Button` (primary, secondary, tertiary) · `Field` · `Badge` (neutral, lilac, gold, success, error) · `DemoBadge` · `Chip` · `Progress` · `Meter` (4 etapas) · `ListItem` (default, external, locked) · `Card` · `TopBarLarge` / `TopBarBack` · `BottomNav` · dia do calendário · `Avatar` · medalha de conquista · `FeedbackState` (loading, empty, error, success).

Novos na v0.2: `TeacherNote` (recado da professora) · `Choice` (opção única) · `CanDoMeter` (não, com ajuda, sim).
