import { forwardRef } from "react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";
import { createIcon, renderIcon, type IconComponent, type IconProps } from "./create-icon";

export type BaguaLine = "yin" | "yang";

// All line sequences start at the bottom (初爻).
const trigramLines = {
  qian: ["yang", "yang", "yang"],
  kun: ["yin", "yin", "yin"],
  zhen: ["yang", "yin", "yin"],
  xun: ["yin", "yang", "yang"],
  kan: ["yin", "yang", "yin"],
  li: ["yang", "yin", "yang"],
  gen: ["yin", "yin", "yang"],
  dui: ["yang", "yang", "yin"],
} as const;

export type BaguaTrigramName = keyof typeof trigramLines;

type SixLines = readonly [BaguaLine, BaguaLine, BaguaLine, BaguaLine, BaguaLine, BaguaLine];

export type BaguaHexagramProps = IconProps & (
  | { lines: SixLines; lower?: never; upper?: never }
  | { lines?: never; lower: BaguaTrigramName; upper: BaguaTrigramName }
);

// Proportions measured from the cropped reference, normalized to a 64-unit canvas.
const canvasSize = 64;
const lineWidth = 49.5;
const lineHeight = 6.75;
const linePitch = 10.625;
const cornerRadius = 0.75;
const yinSegmentWidth = 20.25;
const yinInset = 0.5;
const lineLeft = (canvasSize - lineWidth) / 2;
const singleLineViewBox = `0 ${(canvasSize - linePitch) / 2} ${canvasSize} ${linePitch}`;

function barPath(x: number, y: number, width: number): string {
  const radius = cornerRadius;
  const horizontal = width - 2 * radius;
  const vertical = lineHeight - 2 * radius;

  return `M ${x + radius} ${y} h ${horizontal}
    q ${radius} 0 ${radius} ${radius} v ${vertical}
    q 0 ${radius} ${-radius} ${radius} h ${-horizontal}
    q ${-radius} 0 ${-radius} ${-radius} v ${-vertical}
    q 0 ${-radius} ${radius} ${-radius} z`;
}

function linesPath(lines: readonly BaguaLine[]): string {
  const lastIndex = lines.length - 1;
  const top = (canvasSize - lineHeight - lastIndex * linePitch) / 2;

  return lines.map((line, index) => {
    const y = top + (lastIndex - index) * linePitch;
    if (line === "yang") return barPath(lineLeft, y, lineWidth);

    const left = barPath(lineLeft + yinInset, y, yinSegmentWidth);
    const right = barPath(lineLeft + lineWidth - yinInset - yinSegmentWidth, y, yinSegmentWidth);
    return `${left} ${right}`;
  }).join(" ");
}

function createBaguaIcon(name: string, lines: readonly BaguaLine[], viewBox?: string): IconComponent {
  return createIcon(name, linesPath(lines), viewBox);
}

export const BaguaQian: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaQian", trigramLines.qian);
export const BaguaKun: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaKun", trigramLines.kun);
export const BaguaZhen: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaZhen", trigramLines.zhen);
export const BaguaXun: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaXun", trigramLines.xun);
export const BaguaKan: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaKan", trigramLines.kan);
export const BaguaLi: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaLi", trigramLines.li);
export const BaguaGen: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaGen", trigramLines.gen);
export const BaguaDui: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaDui", trigramLines.dui);

export const BaguaYangLine: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaYangLine", ["yang"], singleLineViewBox);
export const BaguaYinLine: IconComponent = /* @__PURE__ */ createBaguaIcon("BaguaYinLine", ["yin"], singleLineViewBox);

export const BaguaHexagram: ForwardRefExoticComponent<
  BaguaHexagramProps & RefAttributes<SVGSVGElement>
> = /* @__PURE__ */ forwardRef<SVGSVGElement, BaguaHexagramProps>(function BaguaHexagram(
  { lines, lower, upper, ...props },
  ref,
) {
  const pattern = lines ?? [...trigramLines[lower], ...trigramLines[upper]];
  return renderIcon(linesPath(pattern), props, ref);
});
