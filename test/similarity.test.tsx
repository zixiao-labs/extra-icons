import { fileURLToPath } from "node:url";
import { expect, test } from "@lightning-js/lightning";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import * as icons from "../src/index";

const size = 256;
const eightImmortalsReference = fileURLToPath(new URL(
  "./fixtures/eight-immortals-reference.png", import.meta.url,
));
const baguaReference = fileURLToPath(new URL("./fixtures/bagua-reference.png", import.meta.url));

// The atlas follows the source image order. Each column contains the bold
// motif on top and the fine-line motif below.
const eightImmortals = [
  [icons.EightImmortalsSword, icons.EightImmortalsSwordOutline],
  [icons.EightImmortalsGourd, icons.EightImmortalsGourdOutline],
  [icons.EightImmortalsRoundFan, icons.EightImmortalsRoundFanOutline],
  [icons.EightImmortalsLotus, icons.EightImmortalsLotusOutline],
  [icons.EightImmortalsFishDrum, icons.EightImmortalsFishDrumOutline],
  [icons.EightImmortalsFlowerBasket, icons.EightImmortalsFlowerBasketOutline],
  [icons.EightImmortalsJadeClappers, icons.EightImmortalsJadeClappersOutline],
  [icons.EightImmortalsFlute, icons.EightImmortalsFluteOutline],
] as const;

const thresholds = [0.96, 0.92] as const;

// The Bagua atlas contains only the eight thresholded glyph crops, top to
// bottom in the reference screenshot and left to right in the atlas.
const bagua = [
  icons.BaguaQian,
  icons.BaguaKun,
  icons.BaguaZhen,
  icons.BaguaXun,
  icons.BaguaKan,
  icons.BaguaLi,
  icons.BaguaGen,
  icons.BaguaDui,
];

async function expectSourceMatch(
  svg: string,
  reference: string,
  column: number,
  row: number,
  threshold: number,
) {
  const [actual, expected] = await Promise.all([
    sharp(Buffer.from(svg)).ensureAlpha().extractChannel("alpha").raw().toBuffer(),
    sharp(reference)
      .extract({ left: column * size, top: row * size, width: size, height: size })
      .greyscale()
      .raw()
      .toBuffer(),
  ]);

  expect(actual).toHaveLength(size * size);
  expect(expected).toHaveLength(size * size);

  // Alpha-weighted intersection over union excludes shared blank pixels.
  let intersection = 0;
  let union = 0;
  for (let pixel = 0; pixel < expected.length; pixel++) {
    intersection += Math.min(actual[pixel], expected[pixel]);
    union += Math.max(actual[pixel], expected[pixel]);
  }

  expect(union).toBeGreaterThan(0);
  expect(intersection / union).toBeGreaterThanOrEqual(threshold);
}

for (const [column, variants] of eightImmortals.entries()) {
  for (const [row, Icon] of variants.entries()) {
    test(`${Icon.displayName} matches its source motif`, async () => {
      const svg = renderToStaticMarkup(<Icon size={size} />);
      await expectSourceMatch(svg, eightImmortalsReference, column, row, thresholds[row]);
    });
  }
}

for (const [column, Icon] of bagua.entries()) {
  test(`${Icon.displayName} matches its source trigram`, async () => {
    const svg = renderToStaticMarkup(<Icon size={size} />);
    await expectSourceMatch(svg, baguaReference, column, 0, 0.93);
  });
}
