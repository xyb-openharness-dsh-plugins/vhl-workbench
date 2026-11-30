# 独立只读盲审报告（AUDIT-REPORT）

- **项目名称**：`@xyb-community/vhl-workbench`（小荷宝 VHLPal · Von Hippel-Lindau 综合征多器官工作台 · 罕见病 #83 · Issue #66）
- **版本**：`0.1.0`
- **审计目录**：`/Users/qinxiaoqiang/Downloads/vhl-workbench`
- **审计角色**：`auditor-a5`（Track A 金鱼盲审独立 Auditor，未继承 Builder 会话历史）
- **审计日期**：`2026-11-30`
- **审计结论**：**PASS（`[audit-pass]`，全量门禁、单测 19/19、浏览器探针 20/20、源码/数据库医学红线及四张实渲截图肉眼核验全部通过）**

---

## 一、执行环境与命令门禁核验

在独立环境中加载指定工具链路径：

```bash
export PATH="/opt/homebrew/bin:/Users/qinxiaoqiang/.nvm/versions/node/v22.19.0/bin:$PATH"
```

| 门禁命令 | 核验结果 | 关键证据与输出摘要 |
| --- | --- | --- |
| `npm run check` | **PASS（exit 0）** | 确认 `package.json` `scripts.check` 首两项为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`；28 个 JS 文件语法全过；使用 **98 个 CSS 类、未定义 0 类（`<= 2`）**；宿主注册契约（`customFrame=true · businessSide=left · businessWidth=0.65`）、激活烟测、静态引用、探针断言强度、`check-derivative-leftovers.mjs`（84 文件 0 命中）、`check-trial-snapshot.mjs`（18/18 通过）、`check-primer-links.mjs`（49 项结构 0 失败）、AI 面板契约、资料目录闸门、临床试验四段链路与匹配契约、患者建档闸门、Schema 禁词与 SHA-256、随包文件占位符与文案红线（0 命中）、`ui-parity`、路由前缀同源（`vhl-workbench` / `vhl` / `/vhl/`）及末尾 19 项单测全部通过。 |
| `npm test` | **PASS（19/19）** | SQLite 演示种子播种 + 4 组 9 指标 + 新建/写入/删除闭环、`dsh/index.js` 静态契约、`identity` 常量一致（`vhl-main` / `vhl`）、MinerU 密钥 `0600` 落盘与 `32MB` 限制及冲突去重、随包白名单（4 项）、三出口私密隔离强制排除 `is_private=1`、双红线五处显性呈现、9 项指标（7 连续 + 2 离散 `dots`）与 4 泳道、双合成患者 5 点序列逐点对齐、flip `backface-visibility:hidden` 与 `padR>=168`、Schema 逐字节与冻结 SHA-256 一致、17 张 VHL 规范表零判读列、HTTP 层 `/api/health` 与 `/api/bootstrap` 及 `413` 守卫、`TrialMatch` 健康志愿者硬排除 `pct=0`、`ui-parity` 10 件一致，共 **19/19 通过，0 失败**。 |
| `npm run verify:m2` | **PASS（20/20）** | 8/8 一级路由（`dashboard` / `metrics` / `timeline` / `treatment` / `care` / `trials` / `records` / `visits`）及 3 个关键子页（`pheo_preop` / `organ_matrix` / `family_safety`）渲染正常且零横向溢出；看板首屏同时显性展示双红线；3D 翻转等待 `800ms >= 750ms` 且 `.flip-front`/`.flip-back` 显式 `backface-visibility: hidden`；一图秀 `padR=188 >= 168` 末端标签零截断、开关泳道曲线 `path[d]` 坐标完全不变、连续指标采用 Fritsch-Carlson 单调三次平滑曲线 `M...C...`、离散指标 `retina_tx_count` 仅绘制圆点不连折线；临床试验健康志愿者硬排除 `0%` / `硬性条件不满足`；390×844 移动端横向 0 溢出；0 JS/Console 错误。 |

---

## 二、首轮盲审退回闭环与源码/数据库/医学红线核验

1. **首轮盲审检出项与闭环复核（留言板 `#71` → `#72`）**：
   - **`.gitignore` 误忽略快照 SQLite 与缺 `.secrets`**：首轮检出 `.gitignore` 含 `*.sqlite` 而未加 `!research/**/*.sqlite`（会导致 `research/vhl/vhl_trials_2026.sqlite` 提交漏传致 CI 失败）且缺 `.secrets`；复审确认 `.gitignore` 已补齐 `!research/**/*.sqlite` 与 `.secrets` / `.secrets/`，`git check-ignore -v research/vhl/vhl_trials_2026.sqlite` 命中白名单放行。
   - **首屏视觉裁切与顶部双红线横幅**：首轮检出 `01-dashboard-overview.png` 底部标题半行腰斩及 `03-timeline-chart.png` 底部 `.chart-note` / `.swim-legend` 被视口裁切；复审确认双红线已置顶于「今日概览」首屏最上方，一图秀 9 个指标胶囊与图例各单行排布且 SVG `H=304`，四张截图全部无裁切。
   - **连续指标单调三次平滑曲线**：首轮检出连续曲线使用直线段 `L`，复审确认已升级为 Fritsch-Carlson 单调三次 Hermite 平滑曲线 `M...C...`，且开关泳道 `path[d]` 坐标保持完全不变。
2. **前任疾病词条与 TODO 残留清零**：
   - 独立扫描 `public/`、`prototypes/`、`dsh/`、`lib/`、`src/`、`schema/`、`research/`、`test/`、`README.md`、`SKILL.md`、`plugin.json`、`CHANGELOG.md`、`cordis.patch.yml`：前任病种（`gorlin / 高林 / NBCCS / PTCH1 / SUFU / 维莫德吉 / 索立德吉 / sepsis / 脓毒 / aki / progeria / 早老 / 洛那法尼 / pv / 真红 / 芦可替尼 / tsc / 小结硬宝`）残留 **0 处**，`TODO / TBD / FIXME / XXX` 残留 **0 处**。
3. **Schema 与持久化层合规性**：
   - `schema/0001_initial.sql` 与 `schema/schema.sql` 逐字节一致，SHA-256 均为 `9fde7be27f135a4f2b0293e2de7b351ad5dd8a1b3e4db57bc50fec22d92e54ac`，与 `schema/freeze-contract.md` 完全一致。
   - 共 **17 张规范化表，0 判读列**（无 `diagnosis`、`risk_level`、`eligible`、`severity`、`suitability`、`match_score`、`is_conclusion`、`surgery_indicated` 等临床裁定字段）；`lib/privacy.mjs` 在看板摘要、复诊导出与 AI 对话上下文三出口强制排除 `is_private=1` 记录。
4. **双安全红线与临床规范落地（对照 `docs/g1-medical-spec.md`）**：
   - **红线 1（嗜铬细胞瘤先查儿茶酚胺 + α 阻滞优先、禁 β 先行）**：任何手术、麻醉、有创操作或碘造影前必须先查血浆游离 `MN/NMN`（或 24 h 尿分馏）；确诊嗜铬细胞瘤围手术准备须 **α 受体阻滞剂优先**，**严禁 β 阻滞剂先行或单用**；工作台仅登记检验日期与医嘱原话，并显性标注 `MN/NMN` 参考区间以检测实验室报告为准。
   - **红线 2（肾肿瘤 3 cm 规则核对 + 贝组替凡强致畸/双重避孕/贫血低氧监测 + 中枢神经急症）**：
     - VHL 相关 ccRCC 仅展示最大实性肿瘤径（囊性成分不计入）与 `30 mm（3 cm）` 核对线，标注是否干预由肾脏/泌尿外科 MDT 决定，不自动判断手术指征；
     - 贝组替凡（Belzutifan / Welireg）具胚胎-胎儿毒性黑框警告，孕前孕期绝对禁忌，用药前须孕检阴性并全程双重避孕（激素类避孕药可能因 CYP3A4 诱导失效，须加用屏障法）及末次给药后至少 1 周洗脱期避孕，持续监测 `Hb`（贫血）与 `SpO₂`（低氧）；
     - 出现头痛、呕吐、步态不稳、视物改变、新发肢体无力/麻木、大小便障碍或颈背痛须**立即急诊就医并行 MRI/CT**，AI 面板与横幅只做急诊提示、不做解释。
   - 双红线在看板顶部横幅、3D 翻转指标卡背面、治疗折叠卡、就诊准备清单与 AI 面板快捷提示五处全部显性展示。
5. **指标体系、治疗泳道、双合成档案与临床试验硬排除**：
   - **9 项核心指标**：7 项连续指标（`max_renal_tumor_mm`、`cns_hb_max_mm`、`plasma_mn`、`plasma_nmn`、`hb`、`egfr`、`sbp`）+ 2 项离散节点（`retina_tx_count`、`neuro_alert_count`，显式声明 `chartMode: 'dots'`，不连折线）。
   - **4 条治疗泳道**：`renal_surveillance_nephron_sparing`、`belzutifan`、`pheo_alpha_block_surgery`、`cns_hb_monitor_resection` 顶部错行排布，开关泳道不改变下方曲线 `path[d]`。
   - **双合成患者**：`vhl-a`（陈先生·38 岁 2A 型表型登记，既往左侧嗜铬细胞瘤 α 阻滞后切除，左肾最大实性肿瘤 32→22 mm 贝组替凡治疗期）与 `vhl-b`（小宇·15 岁 1 型表型登记，视网膜激光后随访与儿童年度 MN/NMN、腹部 MRI 基线筛查期），5 点时间序列与 `g1-medical-spec.md` §五逐点一致。
   - **健康受试者临床试验硬排除**：`research/vhl/` 含 18 条真实 ClinicalTrials.gov 快照（含 LITESPARK-004 `NCT03401788`、LITESPARK-005 `NCT04195750`、LITESPARK-015 `NCT04924075` 及健康受试者 1 期试验 `NCT06903715` / `NCT07121959`），`TrialMatch.matchTrial` 对健康受试者或预防性疫苗试验强制返回 `{ pct: 0, tier: '硬性条件不满足' }`。

---

## 三、截图墙 `read_file` 视觉肉眼验收结论

审计员已通过 `read_file` 逐张审阅复审后的四张实渲截图，确认无透叠、无裁切、无重叠：

1. [01-dashboard-overview.png](file:///Users/qinxiaoqiang/Downloads/vhl-workbench/docs/shots/01-dashboard-overview.png)：顶部醒目并列展示红线 1（嗜铬细胞瘤术前先查 MN·NMN、α 阻滞优先、禁 β 先行）与红线 2（肾肿瘤 3 cm 核对 + 贝组替凡孕期禁忌与双重避孕/贫血低氧监测 + 中枢神经急症）；中部 `陈先生 · 38岁` 档案卡（含「含电离辐射（CT）检查 0 次」「术前 MN·NMN 核对 3 条」「私密隔离 1 条」标签与主诊医生随访计划原话照录）及下方 4 张核心指标卡在 1440×900 首屏内完整呈现，无文字腰斩或挤压。
2. [02-metrics-cards-flip.png](file:///Users/qinxiaoqiang/Downloads/vhl-workbench/docs/shots/02-metrics-cards-flip.png)：「最大肾实性肿瘤径 · 最近记录」卡片 3D 翻转至背面后，3 次近期测量值（`22.0 mm` / `23.0 mm` / `26.0 mm`）与底部「红线 2：约 30 mm（3 cm）由 MDT 决定干预」清晰端正，正面折线与数值零透叠、零镜像反字、零越界。
3. [03-timeline-chart.png](file:///Users/qinxiaoqiang/Downloads/vhl-workbench/docs/shots/03-timeline-chart.png)：9 个指标选择胶囊单行排布、4 项图例单行排布；顶部 4 条治疗泳道分 4 行错位展示无重叠；`肾肿瘤径`、`CNS病灶`、`血浆NMN` 三条单调三次平滑曲线与 `视网膜治疗 2 次` 橙色离散圆点（无连线）清晰区分；右侧 `padR = 188` 留白充裕，4 行末端标签防重叠排布且无截断；底部 5 个日期刻度（`2025-11`…`2026-11`）、`.chart-note`、4 项 `.swim-legend` 与底部免责声明页脚全部完整落在视口内，零裁切。
4. [04-mobile-390.png](file:///Users/qinxiaoqiang/Downloads/vhl-workbench/docs/shots/04-mobile-390.png)：390×844 窄屏视口下双红线横幅与患者档案卡自适应单列流式排布，徽章与正文自动换行，横向零溢出、边缘零裁切。
