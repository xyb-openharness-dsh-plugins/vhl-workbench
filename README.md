# 小荷宝 VHLPal · Von Hippel-Lindau（VHL）综合征工作台

> 罕见病 #83 · Von Hippel-Lindau 综合征（VHL · OMIM #193300 · Issue #66）
> 本机 SQLite 优先、零临床裁定、私密记录三出口强制隔离（`is_private=1`）。固定出口句：**这一句需要问你的医生**。

## 1. 疾病定位与双安全红线

- **红线 1：嗜铬细胞瘤——术前/麻醉前/有创操作/碘造影前必须先查 MN·NMN，且 α 阻滞优先、禁 β 阻滞先行**：VHL 患者可能存在隐匿嗜铬细胞瘤/副神经节瘤，未排查而直接手术、麻醉、分娩或有创操作可诱发高血压危象与致死性心律失常；确诊后围手术准备须 α 受体阻滞剂优先，严禁 β 阻滞剂先行或单用。工作台只登记检验日期与医嘱原话，不生成用药建议；MN/NMN 参考区间以检测实验室报告为准。
- **红线 2：肾肿瘤 3 cm 规则核对 + 贝组替凡致畸与贫血/低氧监测 + 中枢神经急症**：
  - VHL 相关透明细胞肾癌（ccRCC）以主动监测为主，单发最大实性肿瘤径达约 30 mm（3 cm）才由泌尿外科/肾脏外科 MDT 讨论保留肾单位手术或消融（囊性成分不计入实性径，工作台不判断手术指征）；
  - 贝组替凡（Belzutifan / Welireg）具胚胎-胎儿毒性黑框警告，孕前孕期绝对禁忌，用药前须孕检阴性、全程双重避孕（激素类避孕药可能失效，须加用屏障法）及末次给药后至少 1 周避孕（以说明书当版为准），并持续监测血红蛋白（Hb）与血氧饱和度（SpO₂）；
  - 头痛、呕吐、步态不稳、视物改变、新发肢体无力/麻木、大小便障碍或颈背痛须**立即急诊就医并行 MRI/CT**。

## 2. 核心设计纪律（零自动临床裁定）

- **17 张规范表零判读列**：`schema/0001_initial.sql` 与 `schema/schema.sql` 逐字节一致，严禁 `diagnosis` / `risk_level` / `eligible` / `suitability` / `match_score` / `is_conclusion` / `severity` / `surgery_indicated` 等判读列。
- **9 项核心指标 + 4 条治疗泳道**：7 项连续曲线（`max_renal_tumor_mm`、`cns_hb_max_mm`、`plasma_mn`、`plasma_nmn`、`hb`、`egfr`、`sbp`）+ 2 项离散散点（`retina_tx_count`、`neuro_alert_count`，`chartMode: 'dots'`）；一图秀顶部 4 条泳道开关不改下方曲线 `path[d]`。
- **多器官年度筛查与家族三态矩阵**：按视网膜、脑脊髓 MRI、嗜铬细胞瘤 MN/NMN、肾与胰腺影像、听力逐项回显本年度是否已登记；亲属仅记录受控三态（`已评估` / `未评估` / `不清楚`），不计算遗传概率。
- **临床试验粗筛硬排除**：健康志愿者与预防性疫苗试验一律返回 `{ pct: 0, tier: '硬性条件不满足' }`；所有登记状态标注「登记状态，未核实 · 不是入组资格」。

## 3. 快速验证

```bash
npm run build:version && npm run build
npm run check
npm test
npm run verify:m2
```

## 4. 界面实渲截图

- [01-dashboard-overview.png](docs/shots/01-dashboard-overview.png)
- [02-metrics-cards-flip.png](docs/shots/02-metrics-cards-flip.png)
- [03-timeline-chart.png](docs/shots/03-timeline-chart.png)
- [04-mobile-390.png](docs/shots/04-mobile-390.png)

## 疾病概要

### 定义
Von Hippel-Lindau（VHL）综合征（OMIM #193300）是由 3p25.3 抑癌基因 *VHL* 胚系致病变异引起的常染色体显性遗传多系统肿瘤易感综合征，可累及视网膜、小脑/脑干/脊髓血管母细胞瘤、透明细胞肾癌与肾囊肿、嗜铬细胞瘤/副神经节瘤、胰腺神经内分泌瘤/囊肿及内淋巴囊肿瘤等。

### 医学资料规范和指南情况
主要依据国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》第 83 章 VHL 综合征、NCBI GeneReviews（NBK1463）、VHL Alliance《VHL Surveillance Guidelines》（2020 修订版）、NCCN Kidney Cancer 指南（VHL 部分）及 FDA Belzutifan（Welireg）说明书与 LITESPARK-004 研究。

### 目前治疗全景概要
按受累器官与病情轻重排列手段类别：多器官年度无辐射优先（MRI/超声）主动监测、视网膜激光/冷冻/抗 VEGF、肾实性肿瘤达约 3 cm 后的保留肾单位手术或消融、贝组替凡（HIF-2α 抑制剂）靶向治疗、嗜铬细胞瘤 α 阻滞准备与手术切除、症状性中枢神经血管母细胞瘤神经外科切除；具体方案需问主诊医生。

### 发展趋势
2021 年 8 月 FDA 批准首个 HIF-2α 抑制剂贝组替凡（Belzutifan / Welireg）用于 VHL 相关 RCC、中枢神经血管母细胞瘤与 pNET（基于 LITESPARK-004）；2025 年国家卫健委《罕见病诊疗指南》纳入 VHL 综合征规范。
