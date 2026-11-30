/* VHLPal · Von Hippel-Lindau（VHL）综合征患者与家属工作台 · 合成演示数据（window.DEMO_DATA）
 * 严格对齐 docs/g1-medical-spec.md（零自动临床裁定，全部为虚构合成数据）：
 *   - 9 项核心指标（7 连续 curve + 2 离散 dots：retina_tx_count、neuro_alert_count）
 *   - 4 条治疗与监测泳道（renal_surveillance_nephron_sparing、belzutifan、pheo_alpha_block_surgery、cns_hb_monitor_resection）
 *   - 双合成档案：vhl-a（38 岁 肾 ccRCC 多发伴嗜铬细胞瘤史 · 贝组替凡治疗期）与 vhl-b（15 岁 视网膜血管母细胞瘤激光后随访与儿童年度 MN/NMN 筛查期）
 *   - 时间点统一 5 点：2025-11-10 → 2026-02-12 → 2026-05-18 → 2026-08-20 → 2026-11-10
 *   - MN/NMN 参考区间以检测实验室报告为准；本工作台只并列登记，不判读。
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-28'

  var METRIC_GROUPS = [
    { key: 'tumor_burden', title: '1. 肾与中枢神经血管母细胞瘤病灶径（最大实性肾肿瘤 / CNS 血管母细胞瘤）' },
    { key: 'pheo_bp_screen', title: '2. 嗜铬细胞瘤筛查与血压（血浆 MN / NMN / SBP）' },
    { key: 'safety_renal', title: '3. 贝组替凡贫血监测与肾功能（Hb / eGFR）' },
    { key: 'discrete_nodes', title: '4. 离散治疗与警报节点（视网膜治疗节点 / 神经症状警报）' },
  ]

  var METRIC_DEFS = [
    {
      key: 'max_renal_tumor_mm', title: '最大肾实性肿瘤径', shortTitle: '肾肿瘤径', category: 'tumor_burden', unit: 'mm', decimals: 1,
      chartMode: 'curve', changeMode: 'abs', color: '#1f6a52', ctcaeTerm: null, checkLine: 30,
      note: '红线 2「3 cm 规则」核对线（30 mm）：仅展示腹部 MRI 测得的最大实性肿瘤径（囊性成分不计入）；是否干预由泌尿外科/肾脏外科 MDT 决定，工作台不自动判断手术指征。'
    },
    {
      key: 'cns_hb_max_mm', title: 'CNS 血管母细胞瘤最大径', shortTitle: 'CNS病灶', category: 'tumor_burden', unit: 'mm', decimals: 1,
      chartMode: 'curve', changeMode: 'abs', color: '#2b5f8c', ctcaeTerm: null,
      note: '脑/脊髓增强 MRI 测得的最大血管母细胞瘤径（0 表示登记时未见病灶）；与「神经症状警报」联读，不自动判断切除指征。'
    },
    {
      key: 'plasma_mn', title: '血浆游离 MN', shortTitle: '血浆MN', category: 'pheo_bp_screen', unit: 'nmol/L', decimals: 2,
      chartMode: 'curve', changeMode: 'abs', color: '#b96d1b', ctcaeTerm: null,
      note: '红线 1 核心筛查指标：术前/麻醉前/造影前须先登记；成人参考上限约 ≤0.5 nmol/L，儿童区间另计，以检测实验室报告为准；升高仅提示「问医生」，不判断嗜铬细胞瘤。'
    },
    {
      key: 'plasma_nmn', title: '血浆游离 NMN', shortTitle: '血浆NMN', category: 'pheo_bp_screen', unit: 'nmol/L', decimals: 2,
      chartMode: 'curve', changeMode: 'abs', color: '#a8422c', ctcaeTerm: null,
      note: '红线 1 核心筛查指标：VHL 相关嗜铬细胞瘤以去甲肾上腺素型为主；成人参考上限约 ≤0.9 nmol/L，以检测实验室报告为准，不自动判读。'
    },
    {
      key: 'hb', title: '血红蛋白 (Hb)', shortTitle: 'Hb', category: 'safety_renal', unit: 'g/L', decimals: 0,
      chartMode: 'curve', changeMode: 'abs', color: '#6b4c9a', ctcaeTerm: 'Anemia',
      note: '红线 2 贝组替凡贫血监测（EPO 下降致贫血，常见）：用药前与用药期间复查，是否减量/暂停/输血由医生决定；女 115–150 / 男 130–175 / 儿童 115–155 g/L。'
    },
    {
      key: 'egfr', title: 'eGFR 肾小球滤过率', shortTitle: 'eGFR', category: 'safety_renal', unit: 'mL/min/1.73m²', decimals: 0,
      chartMode: 'curve', changeMode: 'abs', color: '#2b7a78', ctcaeTerm: null,
      note: '保肾策略核心追踪：多次保留肾单位手术/消融后持续登记，参考 ≥90 mL/min/1.73m²。'
    },
    {
      key: 'sbp', title: '收缩压 (SBP)', shortTitle: 'SBP', category: 'pheo_bp_screen', unit: 'mmHg', decimals: 0,
      chartMode: 'curve', changeMode: 'abs', color: '#1e5a8a', ctcaeTerm: null,
      note: '红线 1 伴随指标：阵发或持续性高血压须问医生；成人参考 90–139 mmHg，儿童按年龄百分位，登记原值。'
    },
    {
      key: 'retina_tx_count', title: '视网膜治疗节点（累计）', shortTitle: '视网膜治疗', category: 'discrete_nodes', unit: '次', decimals: 0,
      chartMode: 'dots', changeMode: 'abs', color: '#b45309', ctcaeTerm: null,
      note: '离散节点（不连折线）：每次激光/冷冻/抗 VEGF 治疗登记，累计次数。'
    },
    {
      key: 'neuro_alert_count', title: '神经症状警报次数', shortTitle: '神经警报', category: 'discrete_nodes', unit: '次', decimals: 0,
      chartMode: 'dots', changeMode: 'abs', color: '#be123c', ctcaeTerm: null,
      note: '红线 2 离散节点（不连折线）：头痛呕吐、步态不稳、视物改变、新发肢体无力/麻木等警报登记；≥1 次须立即急诊就医并行 MRI/CT。'
    },
  ]

  var D = ['2025-11-10', '2026-02-12', '2026-05-18', '2026-08-20', '2026-11-10']

  /* 按指标键 + 5 点序列生成 labs（序列严格对齐 g1 规范 §五） */
  function series(metricKey, values, phases, unit, refLow, refHigh, method, org, note) {
    var out = []
    for (var i = 0; i < values.length; i++) {
      out.push({
        metricKey: metricKey, date: D[i], carePhase: phases[i], value: values[i], unit: unit,
        refLow: refLow, refHigh: refHigh, method: method, org: org, note: note || undefined
      })
    }
    return out
  }

  var PHASES_A = ['基线评估', '贝组替凡治疗与保肾监测期', '贝组替凡治疗与保肾监测期', '贝组替凡治疗与保肾监测期', '贝组替凡治疗与保肾监测期']
  var PHASES_B = ['基线评估', '儿童筛查随访期', '儿童筛查随访期', '儿童筛查随访期', '儿童筛查随访期']

  var profiles = [
    {
      id: 'vhl-a',
      name: '陈先生',
      ageYears: 38,
      tag: 'VHL 杂合错义变异 · 2A 型表型登记 · 贝组替凡治疗中',
      headline: '38 岁男性，VHL 杂合致病变异（错义，2A 型表型登记）；26 岁左侧肾上腺嗜铬细胞瘤切除（术前 α 阻滞充分）；双肾多发 ccRCC，最大实性肿瘤 32 mm 经贝组替凡 120 mg qd 治疗后回落至 22 mm；小脑血管母细胞瘤 8.4 mm 每 6 个月 MRI 监测。Hb 由 142 降至 118 g/L，医生评估后继续并加强监测。',
      geneVariantText: 'VHL 杂合致病性变异（错义，2A 型表型登记字段，常染色体显性遗传）；既往左侧肾上腺嗜铬细胞瘤切除、右肾射频消融 1 次、视网膜血管母细胞瘤激光 2 次。',
      anchorDate: '2025-12-01',
      anchorLabel: '贝组替凡 120 mg qd 启动日',
      actionPlan: '1) 贝组替凡 120 mg qd 口服，坚持屏障避孕（激素类避孕药可能失效，伴侣须双重避孕），末次给药后至少 1 周内保持避孕，伴侣孕检与洗脱期按说明书当版执行；2) 每 3 个月复查 Hb 与 SpO₂；3) 任何手术、麻醉、有创操作或碘造影前须先复查血浆 MN/NMN；若确诊嗜铬细胞瘤须 α 阻滞优先，严禁 β 阻滞剂先行或单用；4) 最大实性肾肿瘤达到约 3 cm 才讨论保留肾单位手术/消融，由泌尿外科 MDT 决定。',
      dashKeys: ['max_renal_tumor_mm', 'cns_hb_max_mm', 'plasma_nmn', 'hb'],
      isDemo: true,
      followups: [
        { followupDate: '2025-11-10', eventKind: 'renal_imaging', siteOrRegion: '左肾', lesionState: 'monitoring', imagingModality: '腹部MRI', ionizingRadiation: false, verbatimText: '【报告原文】左肾见实性肿块，最大径约 32 mm（囊性成分另计，不计入实性径）；右肾射频消融术区稳定，未见明确新发实性结节。', org: '演示医院 放射科' },
        { followupDate: '2025-11-10', eventKind: 'pancreas_imaging', siteOrRegion: '胰腺', lesionState: 'monitoring', imagingModality: '腹部MRI', ionizingRadiation: false, verbatimText: '【报告原文】胰腺见多发小囊肿，最大径约 8 mm，未见实性占位。', org: '演示医院 放射科' },
        { followupDate: '2025-11-10', eventKind: 'pheo_screen', siteOrRegion: '血浆游离甲氧基肾上腺素类', imagingModality: '血浆LC-MS/MS', ionizingRadiation: false, mnNmnCheckedOn: '2025-11-10', alphaBlockNote: '既往 26 岁手术前医嘱原话：酚苄明 α 阻滞充分后方可加用 β 阻滞；严禁 β 先行。', verbatimText: '【检验报告原文】血浆 MN 0.28 nmol/L，NMN 1.12 nmol/L（检测实验室标注 NMN 高于参考上限），建议内分泌科随诊。', org: '演示医院 检验科' },
        { followupDate: '2025-11-28', eventKind: 'belzutifan_safety', siteOrRegion: '用药前安全核对（男性患者）', ionizingRadiation: false, washoutNote: '登记使用屏障避孕；伴侣已登记孕检，末次给药后至少 1 周内保持避孕（以说明书当版为准）', spo2Text: '静息 SpO₂ 97%，无呼吸困难', verbatimText: '用药前核对：已告知胚胎-胎儿毒性黑框警告；伴侣孕检阴性登记；基线 Hb 142 g/L。', org: '演示医院 内分泌/泌尿 MDT' },
        { followupDate: '2026-02-12', eventKind: 'belzutifan_safety', siteOrRegion: '贝组替凡治疗第 10 周复查', ionizingRadiation: false, washoutNote: '屏障避孕持续；伴侣复查孕检阴性', spo2Text: 'SpO₂ 97%，无咳嗽气促', verbatimText: 'Hb 131 g/L（较基线下降），医生评估后继续用药并 6 周后复查。', org: '演示医院 内分泌/泌尿 MDT' },
        { followupDate: '2026-02-12', eventKind: 'ear_hearing', siteOrRegion: '双耳', imagingModality: '纯音听力图', ionizingRadiation: false, verbatimText: '【报告原文】双耳纯音听阈在正常范围，无耳鸣眩晕主诉。', org: '演示医院 耳鼻喉科' },
        { followupDate: '2026-05-18', eventKind: 'cns_mri', siteOrRegion: '小脑半球（右）', lesionState: 'monitoring', imagingModality: '脑脊髓增强MRI', ionizingRadiation: false, verbatimText: '【报告原文】右小脑半球实性强化结节，最大径约 8.6 mm，较前相仿，无脑积水。', org: '演示医院 放射科' },
        { followupDate: '2026-05-18', eventKind: 'renal_imaging', siteOrRegion: '左肾', lesionState: 'monitoring', imagingModality: '腹部MRI', ionizingRadiation: false, verbatimText: '【报告原文】左肾最大实性肿瘤径约 26 mm，较治疗前缩小。', org: '演示医院 放射科' },
        { followupDate: '2026-08-20', eventKind: 'retina', siteOrRegion: '双眼周边视网膜', lesionState: 'monitoring', imagingModality: '散瞳眼底检查', ionizingRadiation: false, verbatimText: '【眼科记录】双眼既往激光瘢痕稳定，未见新发血管母细胞瘤，累计治疗节点 2 次。', org: '演示医院 眼科' },
        { followupDate: '2026-08-20', eventKind: 'pheo_screen', siteOrRegion: '血浆游离甲氧基肾上腺素类', imagingModality: '血浆LC-MS/MS', ionizingRadiation: false, mnNmnCheckedOn: '2026-08-20', verbatimText: '【检验报告原文】血浆 MN 0.31 nmol/L，NMN 0.94 nmol/L，建议维持内分泌科年度复查。', org: '演示医院 检验科' },
        { followupDate: '2026-09-05', eventKind: 'procedure', siteOrRegion: '右肾增强 MRI 复查（钆造影）', lesionState: 'monitoring', imagingModality: '腹部增强MRI', ionizingRadiation: false, contrastNote: '钆造影剂；本次未使用碘造影剂', mnNmnCheckedOn: '2026-08-20', alphaBlockNote: '本次无肾上腺手术计划；既往医嘱：如确诊嗜铬细胞瘤须 α 阻滞优先，禁 β 阻滞先行。', verbatimText: '造影前已核对 2026-08-20 血浆 MN/NMN 结果并携带「VHL：先查 MN/NMN」提示卡。', org: '演示医院 放射科' },
        { followupDate: '2026-11-10', eventKind: 'renal_imaging', siteOrRegion: '左肾', lesionState: 'monitoring', imagingModality: '腹部MRI', ionizingRadiation: false, verbatimText: '【报告原文】左肾最大实性肿瘤径约 22 mm，余未见新发实性结节。', org: '演示医院 放射科' },
        { followupDate: '2026-11-10', eventKind: 'belzutifan_safety', siteOrRegion: '贝组替凡治疗第 49 周复查', ionizingRadiation: false, washoutNote: '屏障避孕持续；末次给药后至少 1 周内保持避孕', spo2Text: 'SpO₂ 96–97%，无呼吸困难', verbatimText: 'Hb 118 g/L，医生评估后继续用药并加强监测。', org: '演示医院 内分泌/泌尿 MDT' },
        { followupDate: '2025-11-20', eventKind: 'family_screening', siteOrRegion: '母亲', familyAssessed: '已评估', verbatimText: '外院基因检测确认携带同源 VHL 变异，定期年度筛查中。', org: '外院遗传咨询' },
        { followupDate: '2025-11-20', eventKind: 'family_screening', siteOrRegion: '弟弟（35岁）', familyAssessed: '未评估', verbatimText: '计划下季度预约遗传咨询与年度眼底、MN/NMN 起查。', org: '家属登记' },
        { followupDate: '2025-11-20', eventKind: 'family_screening', siteOrRegion: '女儿（8岁）', familyAssessed: '不清楚', verbatimText: '待遗传科与儿科约定 MN/NMN 起查时机。', org: '家属登记' },
      ],
      treatments: [
        { courseKind: 'renal_surveillance_nephron_sparing', title: '肾肿瘤监测 / 保肾', regimenText: '右肾射频消融 1 次后随访 + 左肾腹部 MRI 每 3–6 个月主动监测（实性径达约 3 cm 才讨论保留肾单位手术/消融，由 MDT 决定）', startDate: '2024-06-10', endDate: null, doseCount: 1, cycleLabel: '年度筛查', safetyNote: '红线 2：3 cm 规则核对仅展示实性径；术后 eGFR 持续登记', statusText: '进行中', org: '演示医院 泌尿外科' },
        { courseKind: 'belzutifan', title: '贝组替凡 120 mg qd', regimenText: '贝组替凡 120 mg qd 口服（以医嘱为准），启动日 2025-12-01', startDate: '2025-12-01', endDate: null, cycleLabel: '贝组替凡治疗期', safetyNote: '红线 2：孕期绝对禁忌，屏障避孕+伴侣孕检，末次给药后至少 1 周避孕；监测 Hb 与 SpO₂', statusText: '进行中', org: '演示医院 内分泌/泌尿 MDT' },
        { courseKind: 'pheo_alpha_block_surgery', title: 'MN/NMN 年度筛查与 α 阻滞史', regimenText: '既往 26 岁左侧肾上腺嗜铬细胞瘤切除：术前 α 阻滞（酚苄明）充分后方加 β 阻滞；当前每年血浆 MN/NMN 复查并随身携带术前先查 MN/NMN 提示卡', startDate: '2025-11-10', endDate: null, doseCount: 1, cycleLabel: '年度 MN/NMN 筛查', safetyNote: '红线 1：α 阻滞优先，禁 β 阻滞先行；手术/麻醉/造影前先查 MN·NMN', statusText: '进行中', org: '演示医院 内分泌科' },
        { courseKind: 'cns_hb_monitor_resection', title: 'CNS 血管母细胞瘤 MRI 监测', regimenText: '右小脑半球血管母细胞瘤每 6 个月脑脊髓增强 MRI 监测；视网膜激光节点并列登记', startDate: '2025-05-12', endDate: null, cycleLabel: '每 6 个月 MRI', safetyNote: '红线 2：头痛呕吐/步态不稳立即急诊并行 MRI/CT', statusText: '进行中', org: '演示医院 神经外科' },
      ],
      labs: []
        .concat(series('max_renal_tumor_mm', [32, 29, 26, 23, 22], PHASES_A, 'mm', 0, 0, '腹部MRI', '演示医院 放射科'))
        .concat(series('cns_hb_max_mm', [9, 9, 8.6, 8.5, 8.4], PHASES_A, 'mm', 0, 0, '脑脊髓增强MRI', '演示医院 放射科'))
        .concat(series('plasma_mn', [0.28, 0.30, 0.27, 0.31, 0.29], PHASES_A, 'nmol/L', 0, 0.5, '液相色谱串联质谱法', '演示医院 检验科', '参考区间以检测实验室报告为准'))
        .concat(series('plasma_nmn', [1.12, 1.05, 0.98, 0.94, 0.92], PHASES_A, 'nmol/L', 0, 0.9, '液相色谱串联质谱法', '演示医院 检验科', '参考区间以检测实验室报告为准'))
        .concat(series('hb', [142, 131, 124, 119, 118], PHASES_A, 'g/L', 130, 175, '血细胞分析仪', '演示医院 检验科'))
        .concat(series('egfr', [84, 83, 85, 84, 86], PHASES_A, 'mL/min/1.73m²', 90, null, 'CKD-EPI', '演示医院 检验科'))
        .concat(series('sbp', [136, 132, 134, 130, 128], PHASES_A, 'mmHg', 90, 139, '诊室血压', '演示医院 泌尿外科'))
        .concat(series('retina_tx_count', [2, 2, 2, 2, 2], PHASES_A, '次', 0, 0, '眼科登记', '演示医院 眼科', '累计，既往激光 2 次'))
        .concat(series('neuro_alert_count', [0, 0, 0, 0, 0], PHASES_A, '次', 0, 0, '患者自录', '患者自录')),
      meds: [
        { name: '贝组替凡片 120 mg', schedule: '每日 1 次，口服（处方医嘱原文照录）', since: '2025-12-01', note: '末次给药后至少 1 周内保持避孕；定期复查 Hb 与 SpO₂' },
      ],
      visitPrep: [
        { kind: 'redline', content: '术前/麻醉前/碘造影前须先复查血浆 MN/NMN；如确诊嗜铬细胞瘤须 α 阻滞优先，禁 β 阻滞先行。向任何接诊科室出示「VHL：先查 MN/NMN」提示卡。', sourceRef: '红线 1 · 嗜铬细胞瘤', selectedForExport: true, addedOn: '2026-11-10' },
        { kind: 'redline', content: '最大实性肾肿瘤 22 mm（核对线 30 mm，是否干预由泌尿外科 MDT 决定）；贝组替凡孕期绝对禁忌，屏障避孕+伴侣孕检，Hb 与 SpO₂ 持续监测；头痛呕吐/走路不稳立即急诊。', sourceRef: '红线 2 · 3 cm 核对与贝组替凡', selectedForExport: true, addedOn: '2026-11-10' },
        { kind: 'question', content: '血浆 NMN 仍略高于实验室参考上限（0.92 nmol/L），是否需要增加对侧肾上腺影像复查频率？', sourceRef: '嗜铬细胞瘤筛查', selectedForExport: true, addedOn: '2026-11-12' },
        { kind: 'checklist', content: '携带 2026-11-10 腹部 MRI 报告原件、近 3 次 Hb 与 MN/NMN 化验单及眼科随访记录。', sourceRef: '门诊资料清单', selectedForExport: true, addedOn: '2026-11-12' },
      ],
      feelings: [
        { kind: 'screening_anxiety', notedOn: '2026-11-08', topic: '年度筛查焦虑', body: '每次复查 MRI 前几天都睡不好，担心新发肿瘤；Hb 下降后最近容易疲劳，想问医生是否需要调整作息。', author: '患者自述', private: true },
      ],
      reports: [
        { reportKey: 'RPT-V-01', title: '腹部 MRI 年度复查（肾与胰腺）', kind: '腹部MRI', reportedOn: '2026-11-10', sourceState: '原件已登记', keyFinding: '左肾最大实性肿瘤径约 22 mm，余未见新发实性结节。' },
        { reportKey: 'RPT-V-02', title: '血浆游离 MN/NMN 与血常规', kind: '血浆MN·NMN与血常规', reportedOn: '2026-08-20', sourceState: '原件已登记', keyFinding: '血浆 MN 0.31 nmol/L，NMN 0.94 nmol/L；Hb 119 g/L。' },
      ],
      docs: [
        { name: 'VHL 基因检测报告原件.pdf', docType: '基因检测报告', docDate: '2013-02-15', state: '已核对' },
        { name: '2026-11-10_腹部MRI报告.pdf', docType: '影像报告', docDate: '2026-11-10', state: '已核对' },
      ],
      hospitals: [
        { name: '演示大学附属第一医院', dept: '泌尿外科 / 内分泌科 MDT', contact: '门诊随访档案号 VHL-A01' },
      ],
      savedTrials: [
        { nctId: 'NCT03401788', recordId: 'ctv:NCT03401788', tierLabel: '字段都对得上', matchedCount: 4, checkedCount: 4, unknownCount: 0, statusNote: '登记状态，未核实' },
      ],
    },
    {
      id: 'vhl-b',
      name: '小宇',
      ageYears: 15,
      tag: 'VHL 缺失型 · 1 型表型登记 · 儿童筛查随访期',
      headline: '15 岁男孩（父母代记），7 岁因家族筛查确诊 VHL 杂合致病变异（缺失型，1 型表型登记）；9 岁与 12 岁右眼周边视网膜血管母细胞瘤激光各 1 次，现稳定随访；脑/脊髓 MRI 每 2 年（2025-11 最近一次未见病灶）；腹部 MRI 本年首次基线。未使用贝组替凡（儿童/青少年非常规，须问医生）。',
      geneVariantText: 'VHL 杂合致病性变异（缺失型，1 型表型登记字段，常染色体显性遗传）；右眼周边视网膜血管母细胞瘤激光 2 次，无嗜铬细胞瘤。',
      anchorDate: '2026-05-18',
      anchorLabel: '15 岁起首次腹部 MRI 基线',
      actionPlan: '1) 每年散瞳眼底检查；2) 每年血浆 MN/NMN 与血压登记，牙科或任何有创操作、麻醉前出示「VHL：先查 MN/NMN」卡；3) 脑/脊髓增强 MRI 每 2 年；腹部 MRI 自 15 岁起每年（首选 MRI 减少辐射）；4) 当前不使用贝组替凡；头痛呕吐/走路不稳立即急诊。',
      dashKeys: ['plasma_nmn', 'plasma_mn', 'hb', 'sbp'],
      isDemo: true,
      followups: [
        { followupDate: '2025-11-10', eventKind: 'cns_mri', siteOrRegion: '脑与脊髓', lesionState: 'monitoring', imagingModality: '脑脊髓增强MRI', ionizingRadiation: false, verbatimText: '【报告原文】脑与脊髓增强 MRI 未见血管母细胞瘤强化灶（0 mm），无脑积水。', org: '演示儿童医院 放射科' },
        { followupDate: '2025-11-10', eventKind: 'pheo_screen', siteOrRegion: '血浆游离甲氧基肾上腺素类（儿童区间）', imagingModality: '血浆LC-MS/MS', ionizingRadiation: false, mnNmnCheckedOn: '2025-11-10', verbatimText: '【检验报告原文】血浆 MN 0.11 nmol/L，NMN 0.28 nmol/L（儿童参考区间内，以实验室为准）。', org: '演示儿童医院 检验科' },
        { followupDate: '2026-02-12', eventKind: 'retina', siteOrRegion: '右眼周边视网膜', lesionState: 'treated', imagingModality: '散瞳眼底检查', ionizingRadiation: false, verbatimText: '【眼科记录】右眼 9 岁、12 岁激光瘢痕稳定，未见新发血管母细胞瘤，累计治疗节点 2 次。', org: '演示儿童医院 眼科' },
        { followupDate: '2026-05-18', eventKind: 'renal_imaging', siteOrRegion: '双肾', lesionState: 'monitoring', imagingModality: '腹部MRI', ionizingRadiation: false, verbatimText: '【报告原文】本年度首次基线：双肾未见实性肿瘤（0 mm）；右肾见 1 个 5 mm 单纯性囊肿，非实性，原文登记。', org: '演示儿童医院 放射科' },
        { followupDate: '2026-05-18', eventKind: 'pancreas_imaging', siteOrRegion: '胰腺', imagingModality: '腹部MRI', ionizingRadiation: false, verbatimText: '【报告原文】胰腺形态信号未见异常。', org: '演示儿童医院 放射科' },
        { followupDate: '2026-08-20', eventKind: 'ear_hearing', siteOrRegion: '双耳', imagingModality: '纯音听力图', ionizingRadiation: false, verbatimText: '【报告原文】双耳听阈正常，无耳鸣眩晕主诉。', org: '演示儿童医院 耳鼻喉科' },
        { followupDate: '2026-11-10', eventKind: 'procedure', siteOrRegion: '牙科拔牙/有创操作前核对', imagingModality: '口腔检查', ionizingRadiation: false, mnNmnCheckedOn: '2026-11-10', alphaBlockNote: '无嗜铬细胞瘤诊断，无阻滞用药；若将来确诊须 α 阻滞优先，禁 β 阻滞先行（医嘱原话）。', verbatimText: '有创操作前已出示「VHL：先查 MN/NMN」卡，当日血浆 MN/NMN 与血压（113 mmHg）已登记。', org: '演示儿童医院 口腔科' },
        { followupDate: '2025-11-15', eventKind: 'family_screening', siteOrRegion: '父亲', familyAssessed: '已评估', verbatimText: '携带同源 VHL 变异，成人年度筛查中。', org: '演示医院 遗传咨询' },
        { followupDate: '2025-11-15', eventKind: 'family_screening', siteOrRegion: '母亲', familyAssessed: '已评估', verbatimText: '基因检测未检出 VHL 致病性变异。', org: '演示医院 遗传咨询' },
        { followupDate: '2025-11-15', eventKind: 'family_screening', siteOrRegion: '妹妹（10岁）', familyAssessed: '未评估', verbatimText: '预约遗传咨询。', org: '家属登记' },
      ],
      treatments: [
        { courseKind: 'renal_surveillance_nephron_sparing', title: '肾肿瘤监测（年度腹部 MRI）', regimenText: '自 15 岁起年度腹部 MRI 监测，无手术', startDate: '2026-05-18', endDate: null, cycleLabel: '年度筛查', safetyNote: '红线 2：3 cm 规则核对仅展示实性径；当前 0 mm', statusText: '进行中', org: '演示儿童医院 放射科' },
        { courseKind: 'belzutifan', title: '贝组替凡（未启用）', regimenText: '未使用贝组替凡（儿童/青少年非常规，须问医生）', startDate: '2026-05-18', endDate: null, cycleLabel: '未启用', safetyNote: '红线 2：无贝组替凡暴露；成年前不登记孕检避孕项', statusText: '未启用', org: '演示儿童医院 内分泌科' },
        { courseKind: 'pheo_alpha_block_surgery', title: '嗜铬细胞瘤年度筛查', regimenText: '每年血浆 MN/NMN 与血压登记；无阻滞用药、无手术', startDate: '2022-11-10', endDate: null, cycleLabel: '年度筛查', safetyNote: '红线 1：任何手术/麻醉/有创操作前先查 MN·NMN', statusText: '进行中', org: '演示儿童医院 内分泌科' },
        { courseKind: 'cns_hb_monitor_resection', title: '脑脊髓 MRI 2 年一次 + 眼科年度随访', regimenText: '脑/脊髓增强 MRI 每 2 年；眼科每年散瞳检查与激光随访节点（9 岁、12 岁各 1 次）', startDate: '2023-11-10', endDate: null, cycleLabel: '2 年一次 MRI', safetyNote: '红线 2：头痛呕吐/走路不稳立即急诊；已培训家长', statusText: '进行中', org: '演示儿童医院 神经外科/眼科' },
      ],
      labs: []
        .concat(series('max_renal_tumor_mm', [0, 0, 0, 0, 0], PHASES_B, 'mm', 0, 0, '腹部MRI', '演示儿童医院 放射科', '基线 MRI 见 1 个 5 mm 单纯性囊肿，非实性，原文登记'))
        .concat(series('cns_hb_max_mm', [0, 0, 0, 0, 0], PHASES_B, 'mm', 0, 0, '脑脊髓增强MRI', '演示儿童医院 放射科'))
        .concat(series('plasma_mn', [0.11, 0.12, 0.10, 0.13, 0.12], PHASES_B, 'nmol/L', 0, 0.5, '液相色谱串联质谱法', '演示儿童医院 检验科', '儿童区间以检测实验室报告为准'))
        .concat(series('plasma_nmn', [0.28, 0.30, 0.27, 0.31, 0.29], PHASES_B, 'nmol/L', 0, 0.9, '液相色谱串联质谱法', '演示儿童医院 检验科', '儿童区间以检测实验室报告为准'))
        .concat(series('hb', [136, 138, 140, 141, 143], PHASES_B, 'g/L', 115, 155, '血细胞分析仪', '演示儿童医院 检验科'))
        .concat(series('egfr', [118, 117, 119, 118, 120], PHASES_B, 'mL/min/1.73m²', 90, null, 'Schwartz', '演示儿童医院 检验科'))
        .concat(series('sbp', [108, 110, 112, 111, 113], PHASES_B, 'mmHg', null, null, '诊室血压', '演示儿童医院 儿科', '儿童按年龄百分位，登记原值'))
        .concat(series('retina_tx_count', [2, 2, 2, 2, 2], PHASES_B, '次', 0, 0, '眼科登记', '演示儿童医院 眼科', '累计（9 岁、12 岁各 1 次）'))
        .concat(series('neuro_alert_count', [0, 0, 0, 0, 0], PHASES_B, '次', 0, 0, '家长自录', '家长自录')),
      meds: [],
      visitPrep: [
        { kind: 'redline', content: '向牙科、麻醉科及急诊科出示医疗警示卡：VHL 患者任何手术、麻醉、有创操作或碘造影前须先查血浆 MN/NMN；头痛呕吐/走路不稳立即急诊并行 MRI/CT。', sourceRef: '红线 1 · 术前先查 MN/NMN', selectedForExport: true, addedOn: '2026-11-12' },
        { kind: 'redline', content: '腹部 MRI 本年首次基线：双肾无实性肿瘤（0 mm，右肾 5 mm 单纯性囊肿为非实性），未使用贝组替凡；是否启用及孕检避孕项由医生决定。', sourceRef: '红线 2 · 3 cm 核对与贝组替凡', selectedForExport: true, addedOn: '2026-11-12' },
        { kind: 'question', content: '孩子即将进入青春期，年度腹部 MRI 与血浆 MN/NMN 复查频率是否继续维持每年 1 次？下次脑脊髓 MRI 的时间点是？', sourceRef: '年度筛查矩阵', selectedForExport: true, addedOn: '2026-11-12' },
      ],
      feelings: [
        { kind: 'screening_anxiety', notedOn: '2026-11-05', topic: '儿童 MRI 随访焦虑', body: '每次进核磁共振室前都会提前跟孩子演练躺平呼吸，虽然不用镇静剂配合得很好，但父母还是会紧张结果。', author: '家长自述', private: true },
      ],
      reports: [
        { reportKey: 'RPT-W-01', title: '脑与脊髓增强 MRI（2 年一次）', kind: '脑脊髓MRI', reportedOn: '2025-11-10', sourceState: '原件已登记', keyFinding: '脑与脊髓未见血管母细胞瘤强化灶，无脑积水。' },
        { reportKey: 'RPT-W-02', title: '腹部 MRI 本年度基线', kind: '腹部MRI', reportedOn: '2026-05-18', sourceState: '原件已登记', keyFinding: '双肾无实性肿瘤；右肾 5 mm 单纯性囊肿，非实性。' },
      ],
      docs: [
        { name: 'VHL_基因检测报告_家系验证.pdf', docType: '基因检测报告', docDate: '2018-06-10', state: '已核对' },
        { name: '2025-11-10_脑脊髓增强MRI报告.pdf', docType: '影像报告', docDate: '2025-11-10', state: '已核对' },
      ],
      hospitals: [
        { name: '演示儿童医学中心', dept: '眼科 / 内分泌科 / 神经外科 MDT', contact: '随访卡号 VHL-B02' },
      ],
      savedTrials: [
        { nctId: 'NCT03401788', recordId: 'ctv:NCT03401788', tierLabel: '部分对得上', matchedCount: 2, checkedCount: 4, unknownCount: 1, statusNote: '登记状态，未核实' },
      ],
    },
  ]

  var TRIAL_STUDIES = [
    {
      "nctId": "NCT03401788",
      "title": "A Phase 2 Study of Belzutifan (PT2977, MK-6482) for the Treatment of Von Hippel Lindau (VHL) Disease-Associated Renal Cell Carcinoma (RCC) (MK-6482-004)",
      "rawStudyType": "INTERVENTIONAL",
      "phase": "Phase 2",
      "overallStatus": "ACTIVE_NOT_RECRUITING",
      "hasChinaSite": false,
      "healthyVolunteers": false,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT03401788",
      "conditions": [
        "VHL - Von Hippel-Lindau Syndrome",
        "VHL Gene Mutation",
        "VHL Syndrome",
        "VHL Gene Inactivation"
      ]
    },
    {
      "nctId": "NCT04195750",
      "title": "A Study of Belzutifan (MK-6482) Versus Everolimus in Participants With Advanced Renal Cell Carcinoma (MK-6482-005)",
      "rawStudyType": "INTERVENTIONAL",
      "phase": "Phase 3",
      "overallStatus": "ACTIVE_NOT_RECRUITING",
      "hasChinaSite": false,
      "healthyVolunteers": false,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT04195750",
      "conditions": [
        "Carcinoma, Renal Cell"
      ]
    },
    {
      "nctId": "NCT04924075",
      "title": "Belzutifan/MK-6482 for the Treatment of Advanced Pheochromocytoma/Paraganglioma (PPGL), Pancreatic Neuroendocrine Tumor (pNET), Von Hippel-Lindau (VHL) Disease-Associated Tumors, Advanced Gastrointestinal Stromal Tumor (wt GIST), or Solid Tumors With HIF-2α Related Genetic Alterations (MK-6482-015)",
      "rawStudyType": "INTERVENTIONAL",
      "phase": "Phase 2",
      "overallStatus": "RECRUITING",
      "hasChinaSite": true,
      "healthyVolunteers": false,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT04924075",
      "conditions": [
        "Pheochromocytoma/Paraganglioma",
        "Pancreatic Neuroendocrine Tumor",
        "Von Hippel-Lindau Disease",
        "Advanced Gastrointestinal Stromal Tumor"
      ]
    },
    {
      "nctId": "NCT07167329",
      "title": "Real-World Effectiveness and Pharmacogenetics of Belzutifan in VHL Syndrome: The BELIEVE-VHL Trial",
      "rawStudyType": "INTERVENTIONAL",
      "phase": "Phase 2",
      "overallStatus": "RECRUITING",
      "hasChinaSite": false,
      "healthyVolunteers": false,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT07167329",
      "conditions": [
        "Von Hippel Lindau",
        "Von Hippel Lindau Disease",
        "Von Hippel Lindau-Deficient Clear Cell Renal Cell Carcinoma",
        "Hemangioblastoma (HB) of the Central Nervous System (CNS)"
      ]
    },
    {
      "nctId": "NCT06553339",
      "title": "A Study of HS-10516 in Patients With VHL Syndrome Associated Tumors",
      "rawStudyType": "INTERVENTIONAL",
      "phase": "Phase 1",
      "overallStatus": "RECRUITING",
      "hasChinaSite": true,
      "healthyVolunteers": false,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT06553339",
      "conditions": [
        "Von Hippel Lindau-Deficient Clear Cell Renal Cell Carcinoma"
      ]
    },
    {
      "nctId": "NCT03749980",
      "title": "MyVHL: Patient Natural History Study",
      "rawStudyType": "OBSERVATIONAL",
      "phase": "N/A",
      "overallStatus": "RECRUITING",
      "hasChinaSite": false,
      "healthyVolunteers": true,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT03749980",
      "conditions": [
        "Von Hippel-Lindau Disease",
        "Hereditary Leiomyomatosis and Renal Cell Cancer",
        "Birt-Hogg-Dube Syndrome",
        "SDHB Gene Mutation"
      ]
    },
    {
      "nctId": "NCT07705529",
      "title": "Pediatric Von Hippel-Lindau Disease: Natural History, Predictive Factors, and Long-Term Functional Outcomes of Central Nervous System Hemangioblastomas",
      "rawStudyType": "OBSERVATIONAL",
      "phase": "N/A",
      "overallStatus": "NOT_YET_RECRUITING",
      "hasChinaSite": false,
      "healthyVolunteers": false,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT07705529",
      "conditions": [
        "Von Hippel-Lindau Disease",
        "Central Nervous System Hemangioblastoma"
      ]
    },
    {
      "nctId": "NCT06903715",
      "title": "A Clinical Study of Belzutifan (MK-6482) Alone or With Phenytoin in Healthy Participants (CA46602/MK-6482-035)",
      "rawStudyType": "INTERVENTIONAL",
      "phase": "Phase 1",
      "overallStatus": "COMPLETED",
      "hasChinaSite": false,
      "healthyVolunteers": true,
      "acceptsHealthyVolunteersOnly": true,
      "snapshotDate": "2026-11-28",
      "url": "https://clinicaltrials.gov/study/NCT06903715",
      "conditions": [
        "Healthy"
      ]
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_STUDIES: TRIAL_STUDIES,
    profiles: profiles,
  }
})(typeof window !== 'undefined' ? window : globalThis)
