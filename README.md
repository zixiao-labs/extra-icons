# @zixiao-labs/extra-icons

React SVG 图标库。首批收录「暗八仙」8 种纹样，每种各有粗线版和细线版。第二批收录「八卦」8 个卦象，支持单独绘制阴阳爻，也可组合成六爻卦。

安装：`npm install @zixiao-labs/extra-icons`。完整用法见[英文文档](https://github.com/zixiao-labs/extra-icons/blob/main/docs/getting-started.md)。

```tsx
import { EightImmortalsSword, EightImmortalsLotusOutline } from "@zixiao-labs/extra-icons";

<EightImmortalsSword size={32} aria-label="宝剑" />;
<EightImmortalsLotusOutline size={48} color="#385d47" />;
```

组件支持 React 18、19，默认大小为 `1em`，颜色继承 `currentColor`。可传入 `size`、`width`、`height` 和其他标准 SVG 属性。图标默认按装饰处理；传入 `aria-label` 或 `aria-labelledby` 可提供无障碍名称。

## 暗八仙

| 纹样 | 粗线版 | 细线版 |
| --- | --- | --- |
| 宝剑 | `EightImmortalsSword` | `EightImmortalsSwordOutline` |
| 葫芦 | `EightImmortalsGourd` | `EightImmortalsGourdOutline` |
| 团扇 | `EightImmortalsRoundFan` | `EightImmortalsRoundFanOutline` |
| 荷花 | `EightImmortalsLotus` | `EightImmortalsLotusOutline` |
| 鱼鼓 | `EightImmortalsFishDrum` | `EightImmortalsFishDrumOutline` |
| 花篮 | `EightImmortalsFlowerBasket` | `EightImmortalsFlowerBasketOutline` |
| 玉板 | `EightImmortalsJadeClappers` | `EightImmortalsJadeClappersOutline` |
| 洞箫 | `EightImmortalsFlute` | `EightImmortalsFluteOutline` |

## 八卦与六爻

| 卦象 | 组件 | 组合时使用的卦名 |
| --- | --- | --- |
| ☰ 乾为天 | `BaguaQian` | `qian` |
| ☷ 坤为地 | `BaguaKun` | `kun` |
| ☳ 震为雷 | `BaguaZhen` | `zhen` |
| ☴ 巽为风 | `BaguaXun` | `xun` |
| ☵ 坎为水 | `BaguaKan` | `kan` |
| ☲ 离为火 | `BaguaLi` | `li` |
| ☶ 艮为山 | `BaguaGen` | `gen` |
| ☱ 兑为泽 | `BaguaDui` | `dui` |

阳爻是一条连续横线（`BaguaYangLine`），阴爻是中间断开的横线（`BaguaYinLine`）。`BaguaHexagram` 可传入 `lower`（下卦）和 `upper`（上卦），也可通过 `lines` 传入恰好六条阴阳爻，顺序是**从下到上**（初爻到上爻）。下面两种写法都画出风雷益（䷩）：

```tsx
import { BaguaHexagram, BaguaYinLine } from "@zixiao-labs/extra-icons";

<BaguaHexagram lower="zhen" upper="xun" size={64} aria-label="风雷益" />;
<BaguaHexagram
  lines={["yang", "yin", "yin", "yin", "yang", "yang"]}
  size={64}
  aria-label="风雷益"
/>;
<BaguaYinLine width={64} height={10.625} aria-label="阴爻" />;
```

单爻默认占用方形图标空间；自行排六爻时可按 `64:10.625` 设置宽高，让每行紧凑排列。

## 本地验证

本地运行 `pnpm test` 执行 Lightning 测试，运行 `pnpm build` 用 tsdown 生成 ESM 和 TypeScript 声明。相似度门禁逐个比对组件渲染结果和从参考图裁出的独立像素基准，按前景交并比（IoU）计算：暗八仙粗线版须达到 96%，细线版须达到 92%，八卦须达到 93%。`pnpm pack` 会先运行类型检查、构建及测试。
