# Extra Icons: Hidden Eight Immortals and Bagua

`@zixiao-labs/extra-icons` is an ESM package of React SVG icons inspired by
traditional Chinese decorative motifs. It supports React 18 and 19 and
includes TypeScript declarations. The first collection depicts the eight
objects associated with the Eight Immortals, each in a bold and a fine-line
variant. The second collection includes the eight Bagua trigrams, standalone
yin and yang lines, and a component for composing a hexagram.

## Install

```sh
npm install @zixiao-labs/extra-icons
```

## Import and render an icon

Import named components from the package root. For Hidden Eight Immortals
icons, use the component name ending in `Outline` for the fine-line variant.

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

The `size` prop sets both `width` and `height` and defaults to `1em`. Use a
number for pixels or a CSS length string such as `"2rem"`. Pass `width` or
`height` to override either dimension. The view box is `0 0 64 64` except for
the standalone Bagua lines, which use a short viewport so they can be stacked.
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

## Hidden Eight Immortals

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

## Bagua trigrams

The eight trigrams were redrawn as SVGs using the line shapes measured from
the reference image. Each trigram stacks three lines: a solid yang line (阳爻)
or a broken yin line (阴爻) with a gap in the middle.

| Trigram | Component | Name for composition |
| --- | --- | --- |
| ☰ Qian (乾, Heaven) | `BaguaQian` | `"qian"` |
| ☷ Kun (坤, Earth) | `BaguaKun` | `"kun"` |
| ☳ Zhen (震, Thunder) | `BaguaZhen` | `"zhen"` |
| ☴ Xun (巽, Wind) | `BaguaXun` | `"xun"` |
| ☵ Kan (坎, Water) | `BaguaKan` | `"kan"` |
| ☲ Li (离, Fire) | `BaguaLi` | `"li"` |
| ☶ Gen (艮, Mountain) | `BaguaGen` | `"gen"` |
| ☱ Dui (兑, Lake) | `BaguaDui` | `"dui"` |

### Compose a hexagram

An [*I Ching* hexagram](https://en.wikipedia.org/wiki/Hexagram_(I_Ching))
stacks two trigrams. Its lines are counted from the **bottom up**: lines 1–3
form the lower trigram and lines 4–6 form the upper trigram.

Pass `lower` and `upper` using the names above, or pass `lines` as a tuple of
exactly six `"yin"` or `"yang"` values, from bottom to top. The two examples
below render the same hexagram: Increase (益, ䷩), Wind over Thunder.

```tsx
import { BaguaHexagram } from "@zixiao-labs/extra-icons";

<BaguaHexagram lower="zhen" upper="xun" size={64} aria-label="Wind over Thunder" />;
<BaguaHexagram
  lines={["yang", "yin", "yin", "yin", "yang", "yang"]}
  size={64}
  aria-label="Wind over Thunder"
/>;
```

TypeScript consumers can import `BaguaHexagramProps`, `BaguaTrigramName`, and
`BaguaLine` from the package root.

### Render individual lines

Use `BaguaYangLine` for a solid line and `BaguaYinLine` for a broken line. Both
accept the same size and SVG props as other icons. For a compact custom stack
where each line can be styled individually, use a width-to-height ratio of
`64:10.625`. The line at the bottom is line 1.

```tsx
import { BaguaYangLine, BaguaYinLine } from "@zixiao-labs/extra-icons";

<div style={{ display: "grid" }}>
  <BaguaYinLine width={64} height={10.625} aria-label="Yin line" />
  <BaguaYangLine width={64} height={10.625} aria-label="Yang line" />
</div>;
```
