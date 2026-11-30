# SOURCES-LEDGER · 来源账本（S 编号）

> 作用：`primer-data.js` / `README.md` / `docs/USER-RESEARCH.md` 里出现的每一个事实，都能回到这里的 S 编号。
> 采集方式：2026-11-30 逐条检索 → **逐条发 HTTP 请求核对可达性与 content-type** → 只把「点开就是文件本身」且本台实际读过的记作 `original: true`。
> **没拿到原件的写「未取得原件」**，只据检索摘要的写「仅据检索摘要」，不编。
> **遇到浏览器验证页（反爬/人机验证）的站点，本台不绕过、不代为通过验证**，如实记为「未取得」。
> `check-primer-links.mjs`（静态）与 `--http`（联网实测）都对着 `primer-data.js` 跑；本文件是它的**人读版**。

## 0. 本次实测结论速览

| 编号 | 机构 / 文件 | 链接形态 | 实测结果 | 本台账判定 |
|---|---|---|---|---|
| S1 | 国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》合订 PDF · **第 83 章 Von Hippel-Lindau 综合征** | `nhc.gov.cn/.../*.pdf` | **200 · PDF · 15,611,195 B**，已下载并逐页提取文字 | 原件；本章在**合订 PDF 第 498–503 页（印刷页码 494–499）**，正文已读完 |
| S2 | NCBI GeneReviews · Von Hippel-Lindau Syndrome（NBK1463） | `ncbi.nlm.nih.gov/books/NBK1463/` | 自动请求返回 **「Checking your browser · reCAPTCHA」验证页**（200，约 21 KB，非正文） | **未取得全文**；本台**不绕过**验证；链接保留供读者在浏览器打开；摘要段据 S3 转载 |
| S3 | NCBI MedGen · Von Hippel-Lindau syndrome（C0019562） | `ncbi.nlm.nih.gov/medgen/C0019562` | **200 · `text/html` · 149 KB**，标题「Von Hippel-Lindau syndrome (Concept Id: C0019562) - MedGen - NCBI」 | 原件（条目页）；页内含 GeneReviews 摘要段、OMIM 段与编号 OMIM 193300 / ORPHA892 / MONDO:0008667 |
| S4 | MedlinePlus Genetics · Von Hippel-Lindau syndrome | `medlineplus.gov/genetics/condition/von-hippel-lindau-syndrome/` | **200 · `text/html` · 41 KB**，标题核对一致 | 原件；只作公众可读性参照 |
| S5 | VHL Alliance · Resources / The VHL Handbook / Surveillance Guidelines | `vhl.org/care-treatment/resources/` | **200 · `text/html` · 166 KB**，标题「Resources \| The VHL Handbook \| Surveillance Guidelines」 | **入口页（kind=hub）**，不是指南原文；本台未逐页核对其下的指南 PDF |
| S6 | FDA · WELIREG（belzutifan）处方信息 08/2021 版 | `accessdata.fda.gov/drugsatfda_docs/label/2021/215383s000lbl.pdf` | **200 · `application/pdf` · 802,204 B**，已提取第 1 页「Highlights」 | 原件；黑框警告、适应证、贫血/低氧监测、常见不良反应均据此页 |
| S7 | FDA · FDA approves belzutifan for advanced renal cell carcinoma | `fda.gov/drugs/resources-information-approved-drugs/...-advanced-renal-cell-carcinoma` | **200 · `text/html`**；页面正文含「On December 14, 2023 … LITESPARK-005 (NCT04195750)」 | 原件（公告页） |
| S8 | FDA · FDA approves belzutifan for pheochromocytoma or paraganglioma | `fda.gov/drugs/resources-information-approved-drugs/...-pheochromocytoma-or-paraganglioma` | **200 · `text/html`**；页面正文含「On May 14, 2025 … 12 years and older … LITESPARK-015 (NCT04924075)」 | 原件（公告页） |
| S9 | ClinicalTrials.gov · LITESPARK-004（NCT03401788） | `clinicaltrials.gov/study/NCT03401788` | 官方 API v2 **200**，briefTitle 与登记一致（见 §2） | 原件（登记记录） |
| S10 | NEJM 2021;385(22):2036-2046 Jonasch E 等 · Belzutifan for RCC in VHL disease | 无 | NEJM 对自动请求 **403**；PubMed 对自动请求返回验证页 | **未取得原件** → `nolink` + note；仅据 S1 参考文献 [2] |
| S11 | 中华医学杂志 2018;98(28):2220-2224 · 中国 VHL 病诊治专家共识 | 无 | 未取得链接 | **未取得原件** → `nolink` + note；仅据 S1 参考文献 [1] |
| S12 | Cancer 2023-10 · International VHL Surveillance Guidelines Consortium / VHL Alliance 监测指南共识（Daniels AB, Tirosh A, Huntoon K 等） | 无 | 仅见检索摘要，未取得链接 | **未取得原件** → `nolink` + note；仅据检索摘要 |
| S13 | Orphanet · Von Hippel-Lindau disease（ORPHA:892） | `orpha.net/en/disease/detail/892` | 自动请求返回 **「Vérification de la connexion…」验证页**（非正文） | **入口页（kind=hub）**，本台未读取内容，不绕过验证；仅登记编号（编号据 S3） |

> 说明：「实测」列是**本次请求的真实返回**，不是推测。NCBI（GeneReviews）与 Orphanet 的 200 状态码来自验证页而不是正文，因此**不能**据此判定为「已取得」。

## 1. 逐条明细

### S1 · 国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》· 第 83 章

- 全名：86 个罕见病病种诊疗指南（2025 年版）（国卫办医政函〔2025〕252 号；2025-06-17 印发，2025-07-10 公开发布）
- 链接：<https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf>
- 形态：`kind: 'pdf'`，`original: true`
- 页码：目录第 3 页写「83.Von Hippel-Lindau 综合征 …… 494」；该章在 PDF 里占第 498–503 页（页脚印刷页码 494–499，图 83-1 诊疗流程在第 499 页）。**页码为本台逐页提取核对，非转抄**。
- 本章结构：概述 / 病因和流行病学 / 临床表现 / 辅助检查 / 诊断 / 鉴别诊断 / 治疗 / 诊疗流程（图 83-1）/ 参考文献（5 条，其中 [1] 龚侃等 2018 中华医学杂志专家共识、[2] Jonasch 等 2021 NEJM）。
- 本台引用的要点（均读自 PDF 正文）：
  - 命名与定义：「VHL 综合征，又称希佩尔-林道综合征、林岛综合征」；VHL 基因 3p25-26、三个外显子、1993 年 Latif 等克隆；Knudson 二次打击；pVHL–Elongin C/B–Cul-2（VEC）复合体与 HIF-α 降解；VEGF、GLUT1、PDGF、TGF-β、EPO 等下游因子。
  - 流行病学：发病率约 1/36000；70 岁后外显率接近 100%；荷兰研究 95% 以上 34 岁前出现首发症状；遗传早现。
  - 受累：中国患者 CNS 61.3%、胰腺 46.7%、肾脏 42.7%、视网膜 22.3%、肾上腺 13.0%；七类临床表现的平均发病年龄与比例（CNS 平均约 31 岁；视网膜国外 73%/国内 22%，平均约 28 岁；肾癌平均约 40 岁；胰腺平均约 34 岁；嗜铬细胞瘤平均约 34 岁，双侧约 44%；内淋巴囊肿瘤 3%–16%；附睾囊腺瘤 25%–60%）。
  - 诊断：临床诊断标准（有/无家族史两款）；基因诊断「金标准」；中国患者约 20% 大片段缺失与嵌合体；PCR 直接测序不能检出大片段缺失、二代测序「已在一定程度上成为首选」。
  - 鉴别：遗传性副神经节瘤、结节性硬化症。
  - 治疗：CNS 手术、实性肿瘤不能穿刺或活检、放疗存在争议；视网膜激光/冷冻与抗血管生成药；肾脏四类处置（主动监测、保留肾单位、根治性、药物）；胰腺囊肿一般无需手术、pNET 结合大小/速度/基因型；嗜铬细胞瘤腹腔镜保留肾上腺手术与术前药物准备；「目前，国内尚无针对 VHL 综合征的药物」；FDA 已批准 belzutifan。
- **刻意未采用**：①手术指征具体数字（3 cm、4 cm、500 天、3.5 cm 等）——属处置阈值，按 36 号 §2.2 landscape 不写指征；②平均预期寿命数字与死因构成——属预后表述，本台不写。
- 证据强度：医学措辞**未经医生审校**。

### S2 · GeneReviews · Von Hippel-Lindau Syndrome（NBK1463）

- 链接：<https://www.ncbi.nlm.nih.gov/books/NBK1463/>
- 实测：本台自动请求（桌面 UA、跟随重定向）返回的是 **reCAPTCHA「Checking your browser」验证页**。**本台不绕过、不解题、不换通道取得**，因此未取得 GeneReviews 全文。
- 处置：`original: false` + `secondaryUrl`（读者可在浏览器中自行打开）；`note` 写明「未取得全文；摘要据 MedGen 页转载」。
- 本台实际用到的 GeneReviews 内容只有 S3 页内转载的「Disease characteristics」摘要段（涵盖脑、脊髓、视网膜血管母细胞瘤；肾囊肿与透明细胞肾癌；嗜铬细胞瘤与副神经节瘤；胰腺囊肿与神经内分泌肿瘤；内淋巴囊肿瘤；附睾与阔韧带囊腺瘤）。**不引用任何其他 GeneReviews 数字**（例如新发变异比例、具体患病率区间）。

### S3 · NCBI MedGen · C0019562

- 链接：<https://www.ncbi.nlm.nih.gov/medgen/C0019562>
- 页内核对：Synonyms「VHL syndrome; VHLS; Von Hippel-Lindau」；MONDO:0008667；OMIM® 193300；Orphanet: ORPHA892；基因 VHL（3p25.3）。
- OMIM 段（页内转载）：Neumann 与 Wiestler（1991）分 1 型（无嗜铬细胞瘤）与 2 型（有）；Brauch 等（1995）把 2 型再分 2A、2B；Hoffman 等（2001）提出 2C（仅嗜铬细胞瘤）。本台「分型」一条据此。

### S4 · MedlinePlus Genetics

- 链接：<https://medlineplus.gov/genetics/condition/von-hippel-lindau-syndrome/>
- 用途：只用于**公众可读性参照**（名称写法）。**不作临床依据。**

### S5 · VHL Alliance 资源页

- 链接：<https://vhl.org/care-treatment/resources/>（页面标题含 The VHL Handbook、Surveillance Guidelines）
- 形态：`kind: 'hub'`（机构入口），**不是**指南原文；表内原件列文字写「入口，非指南原文」并带 `note`。
- 同站另有 <https://vhl.org/care-treatment/welireg-and-vhl-disease/>（200，患者教育页，本台未引用）。
- 探测过的无效路径（均 404，弃用）：`/patients/vhl-clinical-care-guidelines/`、`/clinical-care-guidelines`、`/about-vhl/`、`/about-vhl/vhl-surveillance-guidelines/`、`/surveillance-guidelines/`。

### S6 · FDA WELIREG 说明书（08/2021 版）

- 链接：<https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215383s000lbl.pdf>
- 实测：`application/pdf`，802,204 B；第 1 页「Highlights」原文：
  - **WARNING: EMBRYO-FETAL TOXICITY**：Exposure during pregnancy can cause embryo-fetal harm；Verify pregnancy status prior to initiation；**need for effective non-hormonal contraception；WELIREG can render some hormonal contraceptives ineffective**。
  - 适应证：adult patients with VHL disease who require therapy for associated RCC, CNS hemangioblastomas, or pNET, **not requiring immediate surgery**。
  - 警告与注意事项：Anemia（用药前与用药期间监测）、Hypoxia（用药前与用药期间监测血氧饱和度）。
  - 最常见（≥25%）不良反应：decreased hemoglobin, anemia, fatigue, increased creatinine, headache, dizziness, increased glucose, nausea。
- 说明：本台**只转述安全提示**，未转述剂量与减量方案。后续适应证（2023、2025）见 S7、S8；2021 年首批版不含这两项。
- 探测过的无效路径：`.../label/2023/215383s005lbl.pdf`、`.../label/2025/215383s011lbl.pdf`（均 404，弃用）；`fda.gov/.../fda-approves-belzutifan-cancers-associated-von-hippel-lindau-disease`（404，弃用——2021-08 批准公告页本台未找到有效直链，批准日 2021-08-13 据检索摘要，且与说明书 08/2021 修订日期相容）。

### S7 / S8 · FDA 批准公告页

- S7 <https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-belzutifan-advanced-renal-cell-carcinoma>：**2023-12-14**，既往接受 PD-1/PD-L1 抑制剂和 VEGF-TKI 的晚期 RCC；依据 LITESPARK-005（NCT04195750）。**该适应证不限于 VHL 患者**。
- S8 <https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-belzutifan-pheochromocytoma-or-paraganglioma>：**2025-05-14**，12 岁及以上局部晚期、不可切除或转移性 PPGL；依据 LITESPARK-015（NCT04924075）。

### S9 · LITESPARK-004（NCT03401788）

- 登记：A Phase 2 Study of Belzutifan (PT2977, MK-6482) for the Treatment of Von Hippel Lindau (VHL) Disease-Associated Renal Cell Carcinoma (RCC) (MK-6482-004)（briefTitle 取自 ClinicalTrials.gov API v2 返回）。链接 <https://clinicaltrials.gov/study/NCT03401788>。

### S10–S12 · 未取得原件的期刊条目

- S10：Jonasch E, Donskov F, Iliopoulos O, et al. *Belzutifan for renal cell carcinoma in von Hippel–Lindau disease.* N Engl J Med 2021;385(22):2036-2046。见 S1 参考文献 [2]。
- S11：龚侃, 王江宜. 中国 von Hippel-Lindau 病诊治专家共识. 中华医学杂志 2018;98(28):2220-2224。见 S1 参考文献 [1]。
- S12：Daniels AB, Tirosh A, Huntoon K, et al. *Guidelines for surveillance of patients with von Hippel-Lindau disease: Consensus statement of the International VHL Surveillance Guidelines Consortium and VHL Alliance.* Cancer 2023-10。**只据检索摘要**，卷期页码本台未核到，因此**不写卷期页**。本台「监测与随访」里的节点数字（眼科 1 岁内起、MRI 约 11 岁起每 2 年、MN/NMN 约 5 岁起每年、腹部约 15 岁前后起每年、听力每 2–3 年）均来自该检索摘要，页面里已写明「本台未逐页核对其原文」。

### S13 · Orphanet ORPHA:892

- 链接：<https://www.orpha.net/en/disease/detail/892>
- 实测：自动请求返回验证页（标题「Vérification de la connexion…」）。**未绕过**，未读取内容。仅登记编号 ORPHA:892（编号来源 S3 页）。

## 2. 临床试验快照（research/vhl/）

- 采集：2026-11-28 快照日；经 ClinicalTrials.gov **官方 API v2**（`query.cond=von Hippel-Lindau`、`query.intr=belzutifan`）检索，再逐条 `GET /api/v2/studies/{NCT}` 取标题、状态、分期、赞助方、起止日期、入排年龄与性别、是否接受健康志愿者、研究地点国家。
- 收录 18 条（见 `research/vhl/README.md` 表）。**全部 NCT 号均来自该 API 的真实返回，无自编。**
- 登记状态一律标「登记状态，未核实」。
- 健康志愿者：NCT06903715、NCT07121959 两条为 belzutifan 在**健康受试者**中的 1 期药代/相互作用研究，标 `acceptsHealthyVolunteersOnly: true`，用于展示层硬排除（`pct: 0, tier: '硬性条件不满足'`）。

## 3. 「发展趋势」段每条事实与来源的对应

| 事实（带日期/版本） | 来源 |
|---|---|
| 1993 Latif 等克隆 VHL 基因，定位 3p25-26 | S1（正文「病因和流行病学」） |
| 2018 中国 VHL 病诊治专家共识（中华医学杂志 2018;98(28):2220-2224） | S1 参考文献 [1]（S11，未取得原件） |
| 2021-08-13 FDA 批准 belzutifan（VHL 相关 RCC / CNS 血管母细胞瘤 / pNET，无需立即手术）；说明书修订 08/2021 | S6（说明书 PDF）；批准日据检索摘要 |
| 2021 LITESPARK-004 结果刊于 NEJM 2021;385(22):2036-2046 | S1 参考文献 [2]（S10，未取得原件）+ S9 登记 |
| 2023-10 国际 VHL 监测指南共识刊于 Cancer | S12（仅检索摘要） |
| 2023-12-14 FDA 批准 belzutifan 用于晚期 RCC（依据 LITESPARK-005，NCT04195750；不限于 VHL） | S7 |
| 2025-05-14 FDA 批准 belzutifan 用于 12 岁及以上晚期 PPGL（依据 LITESPARK-015，NCT04924075） | S8 |
| 2025-06-17 印发 / 2025-07-10 公开《86 个罕见病病种诊疗指南（2025 年版）》，VHL 为第 83 章；该章写明「目前，国内尚无针对 VHL 综合征的药物」 | S1 |

> 这一段**只写已发生的事**：没有「即将」「有望」「前景」，也没有对任何药物做优劣比较。

## 4. 弃用 / 未采用的候选（留痕，避免下次重走）

| 候选 | 结果 | 处置 |
|---|---|---|
| `ncbi.nlm.nih.gov/books/NBK1463/` 自动抓取全文 | 验证页（reCAPTCHA） | **不绕过**；保留链接为 `original:false` + note |
| `orpha.net/en/disease/detail/892` 自动抓取 | 验证页 | **不绕过**；hub + note |
| `pubmed.ncbi.nlm.nih.gov/<PMID>/`（NEJM 2021、Cancer 2023 候选） | 对自动请求返回统一的 5,590 B 页面（非文献摘要） | 不引用，改 `nolink` |
| `nejm.org/doi/full/10.1056/NEJMoa2103425` | 403 | 不引用，改 `nolink` |
| `accessdata.fda.gov/.../label/2023/215383s005lbl.pdf`、`.../2025/215383s011lbl.pdf` | 404 | 弃用，只用 2021 版说明书 |
| `fda.gov/.../fda-approves-belzutifan-cancers-associated-von-hippel-lindau-disease` | 404 | 弃用，2021 批准用说明书 PDF 佐证 |
| `rarediseases.info.nih.gov/diseases/7864/...`、`cancer.gov/.../vhl-fact-sheet` | 404 | 弃用 |
| `omim.org/entry/193300` | 403 | 不引用（OMIM 段改用 MedGen 页内转载） |
| 各类病友组织/科普站点的「VHL 生存率/癌变率」说法 | 未取 | **不采用**：与本台「不写预后、不写概率」的边界冲突，且无法核到原始队列 |

## 5. 本台账不负责的事

- 不替代 `check-primer-links.mjs --http` 的自动断言（本文件是人读版，脚本是机器版，两者不能互相顶替）。
- 不证明医学内容**正确**：它只记录「我读到了什么、从哪读到、有没有拿到原件」。医学措辞**没有医生审校**（`ACCEPTANCE.md` §5）。
