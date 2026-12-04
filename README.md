# @zixiao-labs/extra-icons

React SVG 图标库。首批收录「暗八仙」8 种纹样，每种各有粗线版和细线版。

安装：`npm install @zixiao-labs/extra-icons`。完整用法见[英文文档](https://github.com/zixiao-labs/extra-icons/blob/main/docs/getting-started.md)。

```tsx
import { EightImmortalsSword, EightImmortalsLotusOutline } from "@zixiao-labs/extra-icons";

<EightImmortalsSword size={32} aria-label="宝剑" />;
<EightImmortalsLotusOutline size={48} color="#385d47" />;
```

组件支持 React 18、19，默认大小为 `1em`，颜色继承 `currentColor`。可传入 `size`、`width`、`height` 和其他标准 SVG 属性。图标默认按装饰处理；传入 `aria-label` 或 `aria-labelledby` 可提供无障碍名称。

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

本地运行 `pnpm test` 执行 Lightning 测试，运行 `pnpm build` 用 tsdown 生成 ESM 和 TypeScript 声明。相似度门禁逐个比对组件渲染结果和从参考图裁出的独立像素基准，按前景交并比（IoU）计算，粗线版须达到 96%，细线版须达到 92%。`pnpm pack` 会先运行类型检查、构建及测试。
