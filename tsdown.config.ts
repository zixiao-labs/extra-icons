import type { UserConfig } from "tsdown";

const config: UserConfig = {
  entry: ["src/index.ts"],
  format: "esm",
  platform: "neutral",
  dts: true,
  deps: {
    neverBundle: [/^react(?:\/|$)/],
  },
};

export default config;
