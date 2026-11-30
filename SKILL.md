---
name: vhl-workbench
description: 小荷宝 VHLPal（罕见病 #83 Von Hippel-Lindau 综合征工作台）：嗜铬细胞瘤术前先查 MN·NMN 与 α 阻滞优先（禁 β 先行）、肾肿瘤 3 cm 规则核对与贝组替凡孕期禁忌/双重避孕/贫血低氧监测、多器官年度筛查矩阵、9 项指标一图秀与临床试验粗筛。
---

# 小荷宝 VHLPal Skill

- 包名：`@xyb-community/vhl-workbench`
- 插件 ID：`vhl-main`（`API_PREFIX`: `vhl`）
- 数据层：`schema/0001_initial.sql`（17 张表，零判读列，三出口私密隔离 `lib/privacy.mjs`）
- 双红线：红线 1 嗜铬细胞瘤（术前/麻醉前/造影前先查 MN·NMN，α 阻滞优先，禁 β 先行）；红线 2 肾肿瘤 3 cm 核对 + 贝组替凡致畸与贫血/低氧监测 + 中枢神经急症
- 验证命令：`npm run check && npm test && npm run verify:m2`
