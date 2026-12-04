# Extra Icons: install and use the Hidden Eight Immortals icons

`@zixiao-labs/extra-icons` is an ESM package of React SVG icons inspired by
traditional Chinese decorative motifs. It supports React 18 and 19 and
includes TypeScript declarations. The first collection depicts the eight
objects associated with the Eight Immortals, each in a bold and a fine-line
variant.

## Install

```sh
npm install @zixiao-labs/extra-icons
```

## Import and render an icon

Import named components from the package root. Use the component name ending
in `Outline` for the fine-line variant.

```tsx
import {
  EightImmortalsLotusOutline,
  EightImmortalsSword,
} from "@zixiao-labs/extra-icons";

export function Motifs() {
  return (
    <div>
      <EightImmortalsSword size={32} aria-label="Sword motif" />
      <EightImmortalsLotusOutline size="3rem" color="#385d47" />
    </div>
  );
}
```

## Size, color, and SVG props

Each icon has a `0 0 64 64` view box. The `size` prop sets both `width` and
`height` and defaults to `1em`. Use a number for pixels or a CSS length string
such as `"2rem"`. Pass `width` or `height` to override either dimension.
Icons use `currentColor` by default, so they inherit text color. Pass a
`className`, `color`, or `fill` to customize them.

The package exports `IconProps` for wrapper components. Icons accept standard
SVG props except `children` and `dangerouslySetInnerHTML`, and forward refs to
the `SVGSVGElement`.

```tsx
import { EightImmortalsGourd, type IconProps } from "@zixiao-labs/extra-icons";

export function GourdBadge(props: IconProps) {
  return <EightImmortalsGourd size={24} className="motif" {...props} />;
}
```

## Accessibility

Icons are decorative by default (`aria-hidden`). For an icon beside visible
text, leave the icon unlabeled. For an icon-only button, label the button and
leave the icon decorative. When the icon itself conveys meaning, pass
`aria-label` or `aria-labelledby`; the component then renders with `role="img"`.

```tsx
import { EightImmortalsRoundFan } from "@zixiao-labs/extra-icons";

export function MotifButton() {
  return (
    <button type="button" aria-label="Select the round fan motif">
      <EightImmortalsRoundFan />
    </button>
  );
}
```

## Icon catalog

| Motif | Bold component | Fine-line component |
| --- | --- | --- |
| Sword (宝剑) | `EightImmortalsSword` | `EightImmortalsSwordOutline` |
| Gourd (葫芦) | `EightImmortalsGourd` | `EightImmortalsGourdOutline` |
| Round fan (团扇) | `EightImmortalsRoundFan` | `EightImmortalsRoundFanOutline` |
| Lotus (荷花) | `EightImmortalsLotus` | `EightImmortalsLotusOutline` |
| Fish drum (鱼鼓) | `EightImmortalsFishDrum` | `EightImmortalsFishDrumOutline` |
| Flower basket (花篮) | `EightImmortalsFlowerBasket` | `EightImmortalsFlowerBasketOutline` |
| Jade clappers (玉板) | `EightImmortalsJadeClappers` | `EightImmortalsJadeClappersOutline` |
| Flute (洞箫) | `EightImmortalsFlute` | `EightImmortalsFluteOutline` |
