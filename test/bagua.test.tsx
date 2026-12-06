import { expect, test } from "@lightning-js/lightning";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { BaguaHexagram, BaguaYangLine, BaguaYinLine } from "../src/index";

const width = 64;

function renderAlpha(svg: string): Promise<Buffer> {
  return sharp(Buffer.from(svg)).ensureAlpha().extractChannel("alpha").raw().toBuffer();
}

test("renders 益 from either trigrams or six lines counted from the bottom", async () => {
  const trigrams = renderToStaticMarkup(
    <BaguaHexagram lower="zhen" upper="xun" size={width} aria-label="风雷益" />,
  );
  const lines = renderToStaticMarkup(
    <BaguaHexagram
      lines={["yang", "yin", "yin", "yin", "yang", "yang"]}
      size={width}
      aria-label="风雷益"
    />,
  );

  expect(trigrams).toBe(lines);
  expect(trigrams).toContain('role="img"');
  expect(trigrams).toContain('aria-label="风雷益"');

  const alpha = await renderAlpha(trigrams);
  // Read the centers of the rows in SVG order (top down).
  const rows = [5, 16, 26, 37, 48, 58];
  expect(rows.map((y) => alpha[y * width + 8])).toEqual([255, 255, 255, 255, 255, 255]);
  expect(rows.map((y) => alpha[y * width + 32])).toEqual([255, 255, 0, 0, 0, 255]);
});

test("renders standalone strokes at full width in a compact viewport", async () => {
  const [yin, yang] = await Promise.all([
    renderAlpha(renderToStaticMarkup(<BaguaYinLine size={width} height={11} />)),
    renderAlpha(renderToStaticMarkup(<BaguaYangLine size={width} height={11} />)),
  ]);

  const centerRow = 5 * width;
  expect([8, 32, 55].map((x) => yin[centerRow + x])).toEqual([255, 0, 255]);
  expect([8, 32, 55].map((x) => yang[centerRow + x])).toEqual([255, 255, 255]);
});
