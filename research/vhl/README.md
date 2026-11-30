# VHL 综合征临床试验登记快照（2026-11-28）

- 目录：`research/vhl/`
- 文件：`trials-2026.jsonl`、`vhl_trials_2026.sqlite`、`manifest.json`
- 来源：ClinicalTrials.gov 官方 API v2（`query.cond=von Hippel-Lindau`、`query.intr=belzutifan` 检索后逐条 `GET /api/v2/studies/{NCT}`），共 18 条；所有 NCT 号均来自该 API 返回，无自编。
- 声明：仅作展示层粗筛与登记状态核对参考，登记状态一律标为「未核实」；健康志愿者或预防性疫苗研究强制判定为 `pct: 0, tier: '硬性条件不满足'`。
- 健康志愿者硬排除样本：`NCT06903715`、`NCT07121959`（belzutifan 在健康受试者中的 1 期研究，`acceptsHealthyVolunteersOnly: true`）。
- 结构：JSONL 与 SQLite `trials` 表同源（字段见 `scripts/check-trial-snapshot.mjs`）；`manifest.json` 记录条数与 SHA-256；`source_statuses` 表 1 行（ClinicalTrials.gov · ok）。

| NCT | 状态 | 分期 | 类型 | 中国site | 仅健康志愿者 | 标题 |
|---|---|---|---|---|---|---|
| NCT03401788 | ACTIVE_NOT_RECRUITING | Phase 2 | INTERVENTIONAL | 否 | 否 | A Phase 2 Study of Belzutifan (PT2977, MK-6482) for the Treatment of Von Hippel Lindau (VHL) Disease-Associated Renal Cell Carcinoma (RCC) (MK-6482-004) |
| NCT04195750 | ACTIVE_NOT_RECRUITING | Phase 3 | INTERVENTIONAL | 否 | 否 | A Study of Belzutifan (MK-6482) Versus Everolimus in Participants With Advanced Renal Cell Carcinoma (MK-6482-005) |
| NCT04924075 | RECRUITING | Phase 2 | INTERVENTIONAL | 是 | 否 | Belzutifan/MK-6482 for the Treatment of Advanced Pheochromocytoma/Paraganglioma (PPGL), Pancreatic Neuroendocrine Tumor (pNET), Von Hippel-Lindau (VHL) Disease-Associated Tumors, Advanced Gastrointestinal Stromal Tumor (wt GIST), or Solid Tumors With HIF-2α Related Genetic Alterations (MK-6482-015) |
| NCT07167329 | RECRUITING | Phase 2 | INTERVENTIONAL | 否 | 否 | Real-World Effectiveness and Pharmacogenetics of Belzutifan in VHL Syndrome: The BELIEVE-VHL Trial |
| NCT06553339 | RECRUITING | Phase 1 | INTERVENTIONAL | 是 | 否 | A Study of HS-10516 in Patients With VHL Syndrome Associated Tumors |
| NCT04074135 | RECRUITING | Phase 2 | INTERVENTIONAL | 否 | 否 | Natural History and Management of Von Hippel-Lindau (VHL) Associated Pancreatic Neuroendocrine Tumors |
| NCT07405164 | RECRUITING | Phase 3 | INTERVENTIONAL | 否 | 否 | Extension Study for Participants in Studies That Include Belzutifan (MK-6482-043/LITESPARK-043) |
| NCT03108066 | COMPLETED | Phase 2 | INTERVENTIONAL | 否 | 否 | MK-3795 (PT2385) for the Treatment of Von Hippel-Lindau Disease-Associated Clear Cell Renal Cell Carcinoma (MK-3795-003) |
| NCT01436227 | COMPLETED | Phase 2 | INTERVENTIONAL | 否 | 否 | Pazopanib Hydrochloride in Treating Patients With Von Hippel-Lindau Syndrome |
| NCT03749980 | RECRUITING | N/A | OBSERVATIONAL | 否 | 否 | MyVHL: Patient Natural History Study |
| NCT00001238 | RECRUITING | N/A | OBSERVATIONAL | 否 | 否 | Von Hippel-Lindau (VHL): Clinical Manifestations, Diagnosis, Management and Molecular Bases of Inherited Renal and Other Urologic Malignant Disorders |
| NCT05810246 | UNKNOWN | Phase 2 | INTERVENTIONAL | 是 | 否 | 68Ga-NY104 PET/CT in Von Hippel-Lindau Disease |
| NCT02859441 | COMPLETED | Phase 1/Phase 2 | INTERVENTIONAL | 否 | 否 | A Phase I/II Trial for Intravitreous Treatment of Severe Ocular Von Hippel-Lindau Disease Using a Combination of the PDGF Antagonist E10030 and the VEGF Antagonist Ranibizumab |
| NCT07554508 | RECRUITING | N/A | OBSERVATIONAL | 否 | 否 | Belzutifan VHL RCC HK Prospective Registry |
| NCT07705529 | NOT_YET_RECRUITING | N/A | OBSERVATIONAL | 否 | 否 | Pediatric Von Hippel-Lindau Disease: Natural History, Predictive Factors, and Long-Term Functional Outcomes of Central Nervous System Hemangioblastomas |
| NCT05424016 | UNKNOWN | N/A | INTERVENTIONAL | 否 | 否 | Propranolol and Von Hippel-Lindau Disease |
| NCT06903715 | COMPLETED | Phase 1 | INTERVENTIONAL | 否 | 是 | A Clinical Study of Belzutifan (MK-6482) Alone or With Phenytoin in Healthy Participants (CA46602/MK-6482-035) |
| NCT07121959 | COMPLETED | Phase 1 | INTERVENTIONAL | 否 | 是 | A Study of Belzutifan (MK-6482) and Metformin in Healthy Adult Participants (MK-6482-039) |
