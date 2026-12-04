import { expect, test } from "@lightning-js/lightning";
import { renderToStaticMarkup } from "react-dom/server";
import { EightImmortalsLotusOutline, EightImmortalsSword } from "../src/index";

test("renders a decorative SVG that inherits its size and color", () => {
  const svg = renderToStaticMarkup(<EightImmortalsSword />);

  expect(svg).toMatch(/^<svg\b/);
  expect(svg).toContain('viewBox="0 0 64 64"');
  expect(svg).toContain('width="1em"');
  expect(svg).toContain('height="1em"');
  expect(svg).toContain('fill="currentColor"');
  expect(svg).toContain('focusable="false"');
  expect(svg).toContain('aria-hidden="true"');
  expect(svg).toContain("<path ");
});

test("accepts SVG props and exposes a supplied accessible name", () => {
  const svg = renderToStaticMarkup(
    <EightImmortalsLotusOutline
      aria-label="荷花"
      className="motif"
      color="rebeccapurple"
      size={48}
      width={56}
    />,
  );

  expect(svg).toContain('width="56"');
  expect(svg).toContain('height="48"');
  expect(svg).toContain('class="motif"');
  expect(svg).toContain('color="rebeccapurple"');
  expect(svg).toContain('role="img"');
  expect(svg).toContain('aria-label="荷花"');
  expect(svg).not.toContain("aria-hidden");
});

test("accepts an accessible name from another element", () => {
  const svg = renderToStaticMarkup(
    <EightImmortalsSword aria-labelledby="sword-label" />,
  );

  expect(svg).toContain('role="img"');
  expect(svg).toContain('aria-labelledby="sword-label"');
  expect(svg).not.toContain("aria-hidden");
});
