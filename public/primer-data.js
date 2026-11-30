/* VHLPal · VHL 综合征（Von Hippel-Lindau 综合征 / 希佩尔-林道综合征）患者与家属工作台 · 原型 v0.1
 * 疾病概要数据（window.DISEASE_PRIMER）—— 36 号四段固定，顺序不可变。
 * ------------------------------------------------------------------
 * 三层信息边界（docs/36-DISEASE-PRIMER.md §2.2）：本概要整体属第 ② 层（解释）。
 *   - 不生成一句针对个人的判断，不替读者选方案；
 *   - 治疗全景只写「手段类别」，不写具体药名、剂量、疗程、疗效排序、手术指征；
 *   - 本病种不是「按病期与线序治疗」的形态（没有统一病期；多个器官各管各的），因此按 36 号 §2.2
 *     登记的**第二句**口径排列：按受累器官与病情轻重。本仓在 docs/SPEC.md 登记了这一选择。
 *   - 「选哪一个」的固定出口原话同时写在 landscape.exit 与 landscape.points 两处：
 *     闸门 L13 只扫 intro / points / groups，渲染层读 exit，两处都写才不会一改就红。
 *
 * 发展趋势（36 号 §2.3）只写已发生的事实，每条带日期或版本号；不写展望与推荐。
 * 本文件不复抄禁用词表，避免扫描器把注释也判红。
 *
 * 来源：2026-11-30 逐条检索并打开核对（可达性与内容类型实测记在 research/SOURCES-LEDGER.md）。
 * 国家卫健委 2025 版指南的 VHL 一章，本台已下载合订 PDF 并逐页读过（第 83 章，印刷页码 494–499）；
 * 没拿到原件的写 original:false + secondaryUrl；NCBI GeneReviews / Orphanet 对自动请求返回浏览器验证页，
 * 本台未绕过，这两处如实标注，不写成「已取得」。
 * 正文草稿与改稿留痕见 research/PRIMER-DRAFT.md。
 * ------------------------------------------------------------------
 */
window.DISEASE_PRIMER = {
  brand: '小荷宝 VHLPal',
  name: 'VHL 综合征',
  en: 'Von Hippel-Lindau (VHL) syndrome（von Hippel-Lindau disease；OMIM #193300；Orphanet ORPHA:892）',
  updated: '2026-11-30',

  sections: [
    /* ---------- ① 定义 ---------- */
    {
      id: 'definition',
      title: '定义',
      intro:
        'VHL 综合征（Von Hippel-Lindau syndrome，又称希佩尔-林道综合征、VHL 病）是一种常染色体显性遗传的肿瘤易感综合征，'
        + '由 VHL 抑癌基因的胚系致病性变异引起。它的核心特点是：多个器官可以先后长出血管丰富的良性或恶性肿瘤与囊肿——'
        + '脑和脊髓、视网膜、肾脏、肾上腺、胰腺、内耳、生殖系统都可能受累；同一个家庭里，不同人受累的器官和出现的年龄差别可以很大。',
      points: [
        '名称与编号：VHL 综合征 / VHL 病 / 希佩尔-林道综合征（国家卫健委指南另称林岛综合征），OMIM #193300，'
          + 'Orphanet ORPHA:892（编号据 NCBI MedGen 页登记）。国家卫健委 2025 年版指南把它列为第 83 章。',
        '病因：VHL 基因定位于 3p25-26，含三个外显子。指南用 Knudson「二次打击」解释发病：胚系变异使全身所有体细胞都带一个有缺陷的 VHL 等位基因（第一次打击），'
          + '某个细胞里另一条等位基因再出问题（第二次打击）才形成肿瘤。',
        '机制：VHL 蛋白与 Elongin B/C、Cul-2 组成复合体，在氧充足时调控缺氧诱导因子 HIF-α 的降解。'
          + 'VHL 功能丧失后 HIF-α 在细胞内堆积，血管内皮生长因子（VEGF）、葡萄糖转运子 GLUT1、血小板衍生生长因子（PDGF）、转化生长因子 TGF-β、促红细胞生成素（EPO）等下游因子表达增多，促进新生血管与肿瘤形成。',
        '遗传方式：常染色体显性，因此「父母没症状」不等于「不是遗传来的」。'
          + '指南说明基因检测是确诊的「金标准」，而且可用于尚无症状的家族成员；我国患者中约 20% 为 VHL 基因大片段缺失，并存在嵌合体现象，检测方法的选择由遗传科或接诊医生定。',
        '发病率与外显率：指南口径发病率约 1/36000，70 岁后外显率接近 100%；荷兰研究 95% 以上的患者在 34 岁前出现首发症状。'
          + '指南还提到，中国患者家系中存在子代发病年龄早于亲代的遗传早现现象。',
        '受累器官与出现年龄（指南原文口径）：① 中枢神经系统血管母细胞瘤，最常见，常见部位依次为小脑、脊髓、脑干，平均发病年龄约 31 岁；'
          + '② 视网膜血管母细胞瘤，国外报道发生率 73%、我国 22%，平均约 28 岁，常为双侧多发；'
          + '③ 肾细胞癌与肾囊肿，肾癌平均约 40 岁，常双侧多发、几乎全部为透明细胞癌；'
          + '④ 胰腺囊肿、浆液性囊腺瘤与胰腺神经内分泌肿瘤，平均约 34 岁；'
          + '⑤ 嗜铬细胞瘤/副神经节瘤，平均约 34 岁，90% 以上位于肾上腺，双侧发生约 44%；'
          + '⑥ 内淋巴囊肿瘤，约 3%–16%；⑦ 生殖系统：男性附睾囊腺瘤 25%–60%，女性可见阔韧带囊腺瘤。',
        '中国患者各器官受累比例（指南引用）：中枢神经系统 61.3%、胰腺 46.7%、肾脏 42.7%、视网膜 22.3%、肾上腺 13.0%；'
          + '家系内和家系间的表型差异明显，各器官肿瘤的发生情况因人而异。',
        '分型（OMIM 与 GeneReviews 口径）：按是否伴嗜铬细胞瘤分为 1 型（无）与 2 型（有）；2 型再分 2A（有嗜铬细胞瘤）、2B（有嗜铬细胞瘤与肾细胞癌）、'
          + '2C（只有嗜铬细胞瘤）。分型属遗传科与专科医生的判断，本台只登记医生告知的结论，不替任何人归类。',
        '临床诊断口径（指南原文，属医生的判断）：有家族史者，出现单发的视网膜血管瘤或中枢神经系统血管母细胞瘤，并伴嗜铬细胞瘤/副神经节瘤、肾癌、胰腺、附睾等部位病变之一；'
          + '无家族史者，至少有两个视网膜或中枢神经系统血管母细胞瘤，或一个血管母细胞瘤伴内脏实质肿瘤。'
          + '指南同时指出，这套临床标准需要足够多的病变才能达到，漏诊和诊断滞后较多。本台不复述判定过程，也不替任何人判断「够不够标准」。',
        '鉴别（指南原文）：需要和遗传性副神经节瘤（SDHB、SDHD 等基因）、结节性硬化症等其他遗传性肿瘤综合征区分，主要依靠基因检测与家族史。',
        '时间线特点：不同器官的病变在不同年龄出现，「现在查不出来」不代表以后不会有，所以随访节点本身就是这件事的一部分。'
          + '本台把「做过哪些检查、哪天做的」记下来，是为了在门诊说清楚，不是为了让谁据此决定做不做。'
      ],
      sources: [
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· 第 83 章 Von Hippel-Lindau 综合征',
          version: '2025-06-17 印发 / 2025-07-10 公开', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '合订 PDF 第 498–503 页（印刷页码 494–499）' },
        { org: 'NCBI GeneReviews', doc: 'Von Hippel-Lindau Syndrome（NBK1463）',
          version: 'GeneReviews 条目；本台自动请求被浏览器验证页拦截，未取得全文，更新日期未登记',
          original: false, secondaryUrl: 'https://www.ncbi.nlm.nih.gov/books/NBK1463/',
          note: '未取得全文；条目摘要段据 NCBI MedGen 页转载的 GeneReviews 摘要，分型据 MedGen 页转载的 OMIM 段' },
        { org: 'NCBI MedGen', doc: 'Von Hippel-Lindau syndrome（Concept ID C0019562）',
          version: '条目页；含 OMIM 193300、Orphanet ORPHA892、MONDO:0008667 编号', original: true, kind: 'fulltext',
          url: 'https://www.ncbi.nlm.nih.gov/medgen/C0019562', page: '条目页' },
        { org: 'MedlinePlus Genetics（NIH）', doc: 'Von Hippel-Lindau syndrome',
          version: '页面更新日期未登记', original: true, kind: 'fulltext',
          url: 'https://medlineplus.gov/genetics/condition/von-hippel-lindau-syndrome/', page: '条目页' }
      ]
    },

    /* ---------- ② 医学资料规范和指南情况 ---------- */
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro:
        '本台里出现的「该记什么、该在什么时候复查」，都应能追到下面某一份文件。'
        + '没拿到原件的行，在表里如实标出并给可点的二次来源；只给检索入口的，不写成「已取得」。'
        + '「本台用途」写这一行支撑本台哪一块内容，不是对文件本身的评价。',
      table: {
        head: ['机构 / 出处', '文件', '版本 / 年份', '原件', '本台的用途'],
        rows: [
          ['国家卫生健康委（医政司）',
            '86 个罕见病病种诊疗指南（2025 年版）· 第 83 章 Von Hippel-Lindau 综合征',
            '2025-06-17 印发；2025-07-10 公开发布（国卫办医政函〔2025〕252 号）',
            { text: '原件已取得 · 打开官方 PDF ↗', kind: 'pdf',
              url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf' },
            '国内诊疗与随访口径的并列引用；「疾病概要」四段的国内依据。'
              + '本台已下载合订 PDF 并读过该章全文（PDF 第 498–503 页，印刷页码 494–499）'],
          ['NCBI GeneReviews',
            'Von Hippel-Lindau Syndrome（NBK1463）',
            '条目持续更新；更新日期未登记',
            { text: '全文页 ↗（本台未取得全文，见说明）', original: false,
              secondaryUrl: 'https://www.ncbi.nlm.nih.gov/books/NBK1463/' },
            '国际口径的背景（受累器官、多器官筛查框架）。本台自动请求遇到浏览器验证页，未绕过，也未读取其全文；'
              + '仅引用 MedGen 页转载的 GeneReviews 摘要段'],
          ['NCBI MedGen',
            'Von Hippel-Lindau syndrome（C0019562）',
            '条目页；页面更新日期未登记',
            { text: '原件已取得 · 打开条目页 ↗', kind: 'fulltext',
              url: 'https://www.ncbi.nlm.nih.gov/medgen/C0019562' },
            'OMIM / Orphanet / MONDO 编号核对，以及分型（1 型、2A、2B、2C）的 OMIM 表述'],
          ['VHL Alliance（患者组织，含国际监测指南入口）',
            'The VHL Handbook · Surveillance Guidelines（资源页）',
            '资源页；监测指南共识版 2023-10 刊出（见下一行）',
            { text: '机构资源页 ↗（入口，非指南原文）', kind: 'hub',
              url: 'https://vhl.org/care-treatment/resources/',
              note: '这是机构的资源入口页，本台未逐页核对其中的监测指南 PDF；不写成「已取得」' },
            '「监测与随访」节点的国际口径入口；节点数字以所用版本原文为准'],
          ['Cancer（期刊）',
            'Guidelines for surveillance of patients with von Hippel-Lindau disease: Consensus statement of the International VHL Surveillance Guidelines Consortium and VHL Alliance（Daniels AB, Tirosh A, Huntoon K, et al.）',
            '2023-10',
            { text: '未取得原件 · 仅据检索摘要', nolink: true,
              note: '本台未取得该文链接与全文，只据检索摘要登记其存在与刊出时间；「发展趋势」段引用时写明「据检索摘要」' },
            '仅用于「发展趋势」段 2023-10 这一条事实，以及监测节点的国际口径背景'],
          ['美国 FDA（药品说明书）',
            'WELIREG（belzutifan）tablets 处方信息（首批 08/2021 版）',
            '首次获批 2021；说明书修订 08/2021',
            { text: '原件已取得 · 打开说明书 PDF ↗', kind: 'pdf',
              url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215383s000lbl.pdf' },
            '黑框警告（胚胎-胎儿毒性、非激素类避孕）、适应证原文、贫血与低氧监测要点；仅作说明书事实转述，不含剂量建议'],
          ['美国 FDA（批准公告）',
            'FDA approves belzutifan for advanced renal cell carcinoma（2023-12-14）',
            '2023-12-14',
            { text: '原件已取得 · 打开公告页 ↗', kind: 'fulltext',
              url: 'https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-belzutifan-advanced-renal-cell-carcinoma' },
            '仅用于「发展趋势」段 2023-12-14 这一条事实（该适应证不限于 VHL 患者）'],
          ['美国 FDA（批准公告）',
            'FDA approves belzutifan for pheochromocytoma or paraganglioma（2025-05-14）',
            '2025-05-14',
            { text: '原件已取得 · 打开公告页 ↗', kind: 'fulltext',
              url: 'https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-belzutifan-pheochromocytoma-or-paraganglioma' },
            '仅用于「发展趋势」段 2025-05-14 这一条事实'],
          ['ClinicalTrials.gov',
            'LITESPARK-004（NCT03401788）：A Phase 2 Study of Belzutifan for VHL Disease-Associated RCC',
            '登记记录；状态以登记页为准',
            { text: '登记页已取得 · 打开登记记录 ↗', kind: 'registry',
              url: 'https://clinicaltrials.gov/study/NCT03401788' },
            '试验登记事实（编号、标题）；与 NEJM 2021 论文互相对应，不写疗效数字'],
          ['New England Journal of Medicine',
            'Belzutifan for renal cell carcinoma in von Hippel-Lindau disease（Jonasch E, et al. N Engl J Med 2021;385(22):2036-2046）',
            '2021',
            { text: '未取得原件 · 仅见 2025 指南参考文献条目', nolink: true,
              note: '该刊对自动请求返回拒绝页，本台未取得全文；只按国家卫健委指南第 83 章参考文献 [2] 标注其存在' },
            '仅用于「发展趋势」段 2021 年 LITESPARK-004 结果刊出这一条事实'],
          ['中华医学杂志',
            '中国 von Hippel-Lindau 病诊治专家共识（龚侃, 王江宜. 中华医学杂志 2018;98(28):2220-2224）',
            '2018',
            { text: '未取得原件 · 仅见 2025 指南参考文献条目', nolink: true,
              note: '本台未取得该文链接与全文，只按国家卫健委指南第 83 章参考文献 [1] 标注其存在' },
            '仅用于「发展趋势」段 2018 年国内专家共识这一条事实'],
          ['Orphanet（欧洲罕见病数据库）',
            'Von Hippel-Lindau disease（ORPHA:892）',
            '条目持续更新；本台未取得内容',
            { text: '官方入口页 ↗（自动请求遇浏览器验证页，本台未读取）', kind: 'hub',
              url: 'https://www.orpha.net/en/disease/detail/892',
              note: '该站对自动请求返回浏览器验证页，本台未绕过、未读取其内容；只登记编号（编号见 MedGen 页）。读者需自行在浏览器中打开' },
            '仅用于编号 ORPHA:892 的登记'],
          ['MedlinePlus Genetics（NIH）',
            'Von Hippel-Lindau syndrome',
            '页面更新日期未登记',
            { text: '原件已取得 · 打开全文 ↗', kind: 'fulltext',
              url: 'https://medlineplus.gov/genetics/condition/von-hippel-lindau-syndrome/' },
            '面向公众的通俗表述参照（用词可读性），不作临床依据']
        ]
      },
      points: [
        '指南给的是「通常怎么做」，不是「你该怎么做」；本台引用时一律带机构、文件名与版本/年份。',
        '同一份文件换版本，条目会变。所以引用都标版本；标不出原件的，写「未取得原件，据二次来源」或「未取得原件，仅据检索摘要」。',
        '本台不做「哪份指南更好」的比较，只说明它在本文里被用来支撑哪一句。',
        '国家卫健委 2025 年版那本 86 个病种的指南是一份合订 PDF；VHL 综合征是其中第 83 章，本台已读过该章全文，'
          + '正文引用写「据该章内容」并标页码（PDF 第 498–503 页，印刷页码 494–499）。',
        'NCBI GeneReviews 与 Orphanet 对自动请求返回浏览器验证页，本台没有绕过；两行如实标注，不写成「已取得」。'
      ],
      sources: [
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· 第 83 章 Von Hippel-Lindau 综合征',
          version: '2025-06-17 印发 / 2025-07-10 公开', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '合订 PDF 第 498–503 页（印刷页码 494–499）' },
        { org: 'NCBI GeneReviews', doc: 'Von Hippel-Lindau Syndrome（NBK1463）',
          version: '未取得全文，更新日期未登记', original: false,
          secondaryUrl: 'https://www.ncbi.nlm.nih.gov/books/NBK1463/',
          note: '未取得全文；摘要据 NCBI MedGen 页转载' }
      ]
    },

    /* ---------- ③ 目前治疗全景概要 ---------- */
    {
      id: 'landscape',
      title: '目前治疗全景概要',
      arrangement: '按受累器官与病情轻重排列',
      ordering: { mode: 'source-order', note: '按受累器官与病情轻重排列，不排先后优劣' },
      intro:
        '下面按「受累器官 / 问题」分组，列出指南与文献里出现过的手段类别。'
        + '这是「世上大致有哪些办法」的一张地图：不含具体药名、剂量、疗程、疗效排序与手术指征，'
        + '也不排先后优劣——那些属于处方与医生判断。'
        + '同一个人的不同器官往往同时被管，这不是「选一条路」，而是「几条线同时管」。',
      groups: [
        { label: '中枢神经系统：脑与脊髓血管母细胞瘤',
          points: [
            '外科处置类别：手术切除实性肿瘤；囊性病变与实性肿瘤的术式不同。是否手术、何时手术，由神经外科结合部位、大小、症状与既往处置史判断。',
            '指南里的一条否定性表述：实性肿瘤不能穿刺或活检，以免发生无法控制的大出血；本台照抄这个事实，不据此替任何人决定处置。',
            '放射治疗类别：指南写明其在血管母细胞瘤治疗中存在争议，立体定向放射或脑脊髓放疗只列在不耐受手术的情形里讨论，并写明不建议无症状者做预防性放疗；本台只转述，不替任何人选择。',
            '观察随访类别：脑与脊髓增强磁共振（MRI）随访；无症状的小病灶如何处理在专家间仍有争议，由神经外科与神经科医生判断。',
            '药物类别：口服 HIF-2α 抑制剂类药物，其美国说明书适应证的原文写到「与 VHL 相关、无需立即手术的中枢神经系统血管母细胞瘤」；是否使用由医生决定。'
          ] },
        { label: '眼：视网膜血管母细胞瘤',
          points: [
            '局部消融类别：激光光凝、冷冻凝固，另有电疗、氙光等；指南写明这类方法对较小的病灶反应较好，成功率取决于病灶的位置、大小和数量。',
            '手术类别：玻璃体视网膜手术，指南把它列在伴明显增生、视网膜脱离或玻璃体积血的情形里讨论。',
            '药物类别：抗血管生成药物，指南把它列在「无法采用常规治疗的病变」里讨论。',
            '随访类别：散瞳眼底检查，必要时配合荧光素血管造影；多久查一次由眼科医生按年龄与病灶情况定。'
          ] },
        { label: '肾脏：肾细胞癌与肾囊肿',
          points: [
            '指南的总原则（原文口径）：病变常双侧多发且不断新生，治疗目标是用最少的手术次数保护最多的肾功能；治疗方式分为主动监测、保留肾单位治疗、根治性治疗和药物治疗四类。',
            '主动监测类别：定期腹部影像（增强 CT 或 MRI）观察；何时从观察转入处置、用多大的直径界值，属于肾脏外科 / 泌尿外科的多学科判断，本台不展开。',
            '保留肾单位的手术类别：肿瘤剜除、肾部分切除，以及对囊性病变的处置；术式与范围由泌尿外科判断。',
            '局部能量治疗类别：射频、微波、冷冻、高能聚焦超声等，指南把它们列在体积较小的肾肿瘤里讨论。',
            '根治性手术类别：肾切除，指南把它列在肿瘤负荷大、残余肾功能很差或部位特殊等情形里讨论。',
            '药物类别：口服 HIF-2α 抑制剂类药物（美国说明书适应证的原文写到「与 VHL 相关、无需立即手术的肾细胞癌」）；'
              + '过去无法手术的肾肿瘤还借用过散发性肾癌的靶向、靶向联合免疫治疗，指南说明这类方案并非针对 VHL 通路，需权衡长期不良反应。'
          ] },
        { label: '肾上腺：嗜铬细胞瘤与副神经节瘤',
          points: [
            '生化筛查类别：血浆游离或 24 小时尿的甲氧基肾上腺素类（MN / NMN）与儿茶酚胺检测，配合血压记录；指南写明这是筛查嗜铬细胞瘤 / 副神经节瘤的常用方法。',
            '外科处置类别：保留肾上腺组织的腹腔镜手术等；指南写明术前需要「充分进行药物准备」，具体药物与顺序由内分泌科、麻醉科与外科决定，本台不列。',
            '麻醉与有创操作前的核对类别：本台把「近期是否查过 MN / NMN」单独记一栏，是为了在术前沟通时说清楚；是否可以手术、如何准备，由医生判断。',
            '药物类别：口服 HIF-2α 抑制剂类药物，美国 2025-05 的适应证原文写到「局部晚期、不可切除或转移性的嗜铬细胞瘤或副神经节瘤」，适用年龄为 12 岁及以上。',
            '副神经节瘤：指南写明处理的基本原则同嗜铬细胞瘤，但因部位不固定，手术更复杂，需要制定个体化方案。'
          ] },
        { label: '胰腺：囊肿、浆液性囊腺瘤与神经内分泌肿瘤',
          points: [
            '随访类别：腹部影像观察；指南写明胰腺囊肿和浆液性囊腺瘤一般无恶性倾向，通常不需手术。',
            '神经内分泌肿瘤的处理类别：监测、手术切除与药物治疗；指南写明应结合肿瘤大小、生长速度和基因变异类型决定，具体界值不在本台展开。',
            '药物类别：口服 HIF-2α 抑制剂类药物，美国说明书适应证的原文写到「与 VHL 相关、无需立即手术的胰腺神经内分泌肿瘤」。'
          ] },
        { label: '内耳：内淋巴囊肿瘤',
          points: [
            '听力评估类别：纯音测听、听性脑干反应（ABR）与内耳磁共振；指南写明听力下降一旦发生难以恢复，所以早期发现很重要。',
            '手术类别：切除；指南写明早期发现和手术切除对听力保护十分重要，是否手术由耳科、耳神经外科判断。'
          ] },
        { label: '生殖系统：附睾与阔韧带囊腺瘤',
          points: [
            '评估类别：阴囊超声、盆腔超声；多数无症状，男性附睾囊腺瘤一般不影响生育（指南原文），双侧时的生育问题由男科或生殖医学判断。',
            '女性阔韧带囊腺瘤多无症状，少数引起腹痛，处理由妇科判断。'
          ] },
        { label: '全身药物类别：口服 HIF-2α 抑制剂的说明书安全提示',
          points: [
            '这一组只转述美国说明书（2021 年首批版）里的安全提示，不含剂量与调整方案：说明书带有胚胎-胎儿毒性的黑框警告，开始用药前要核实妊娠状态；'
              + '并写明该药可使部分激素类避孕药失效，需有效的非激素类避孕。',
            '说明书在警告与注意事项里要求在用药前和用药期间定期监测血红蛋白（贫血）与血氧饱和度（低氧）；最常见（≥25%）的不良反应包括血红蛋白降低、疲劳、肌酐升高、头痛、头晕、血糖升高与恶心。',
            '以上是说明书写了什么，不是对任何人的用药意见；是否使用、怎么监测、什么时候减量或停药，全部由医生决定。'
          ] },
        { label: '监测与随访：按系统分列（指南与国际共识列出的节点）',
          points: [
            '眼科：国际监测指南的口径是出生后一年内开始散瞳眼底检查，此后按医生安排每 6–12 个月，成年后至少每年一次。',
            '中枢神经系统：脑与脊髓增强 MRI，国际口径从青少年期起、约每 2 年一次；有头痛、呕吐、走路不稳、视物改变、肢体无力或麻木等症状时，是另一条路径，需要马上就医，而不是等下一个随访节点。',
            '肾上腺：血压与脉搏监测从幼年起；血浆游离或 24 小时尿 MN / NMN 筛查国际口径约从 5 岁起每年一次。',
            '腹部（肾、胰腺、肾上腺）：腹部 MRI（减少电离辐射）或超声，国际口径约从 15 岁前后起每年一次；各年龄段起始时间以所用指南版本为准。',
            '听力：听力检查与必要时的内耳 MRI，国际口径约每 2–3 年一次，出现听力下降、耳鸣或眩晕时随时评估。',
            '以上节点据国际监测指南的检索摘要转述，本台未逐页核对其原文；实际间隔由你的主诊医生按指南版本、基因变异类型和既往结果决定，本台只记录谁在哪一天做过什么。'
          ] },
        { label: '遗传咨询与家族',
          points: [
            '基因检测类别：二代测序（NGS）或直接测序，必要时用 MLPA 补充检测大片段缺失或重复；指南写明我国约 20% 为大片段缺失，并存在嵌合体现象。',
            '遗传咨询转诊属于常规路径：常染色体显性遗传，家族成员的评估安排由遗传咨询门诊给出。',
            '一级亲属的评估类别：基因检测（尤其是已知家族变异的定点检测）与按年龄安排的筛查；具体做哪几项由接诊医生定。',
            '本台只记录「谁在哪一年做过什么」，不计算任何遗传概率，也不回答「会不会传给下一代」。'
          ] }
      ],
      exit: '以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。',
      /* L13 只扫 intro / points / groups：这一条把「排序口径 + 患者安全出口」放进判据可见的字段里，
         而不是只活在渲染层。exit 与这条同时存在，是刻意的重复。 */
      points: [
        '以上手段按受累器官与病情轻重排列（来源：国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》第 83 章 Von Hippel-Lindau 综合征；'
          + '美国 FDA WELIREG 说明书；NCBI GeneReviews NBK1463）；不代表任何一项适合你，选哪一个这一句需要问你的医生。',
        '本段只写类别：不列具体药名、剂量、疗程、疗效排序与手术指征。哪一项在什么情况下用，属于处方与医生判断。'
      ],
      sources: [
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· 第 83 章 Von Hippel-Lindau 综合征',
          version: '2025-06-17 印发 / 2025-07-10 公开', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '合订 PDF 第 498–503 页（印刷页码 494–499）' },
        { org: '美国 FDA', doc: 'WELIREG（belzutifan）tablets 处方信息（08/2021 版）',
          version: '首次获批 2021；说明书修订 08/2021', original: true, kind: 'pdf',
          url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215383s000lbl.pdf',
          page: '第 1 页「Highlights」：黑框警告、适应证、警告与注意事项、常见不良反应' },
        { org: 'NCBI GeneReviews', doc: 'Von Hippel-Lindau Syndrome（NBK1463）',
          version: '未取得全文，更新日期未登记', original: false,
          secondaryUrl: 'https://www.ncbi.nlm.nih.gov/books/NBK1463/',
          note: '未取得全文；摘要据 NCBI MedGen 页转载' }
      ]
    },

    /* ---------- ④ 发展趋势（只写已发生的事实，每条带日期或版本号） ---------- */
    {
      id: 'trend',
      title: '发展趋势',
      intro:
        '这一段只登记「已经发生的事」：基因发现、指南与监管文件的版本更替、批件、共识的更新。'
        + '每条都带日期或版本号；没拿到原件的写清是据二次来源。不写预测、不写推荐、不评价好坏。',
      points: [
        '1993：Latif 等首次成功克隆 VHL 基因，该基因定位于 3p25-26（据国家卫健委 2025 年版指南第 83 章）。',
        '2018：《中国 von Hippel-Lindau 病诊治专家共识》刊于《中华医学杂志》2018;98(28):2220-2224'
          + '（据 2025 指南参考文献列表标注，原文本台未取得）。',
        '2021-08-13：美国 FDA 批准 belzutifan（WELIREG）用于需要治疗、且无需立即手术的 VHL 相关肾细胞癌、中枢神经系统血管母细胞瘤或胰腺神经内分泌肿瘤的成人患者'
          + '（说明书修订日期为 08/2021，批准日据检索摘要；说明书 PDF 本台已取得）。'
          + '同年，该药 2 期试验 LITESPARK-004（NCT03401788）结果刊于 N Engl J Med 2021;385(22):2036-2046（据 2025 指南参考文献，原文本台未取得）。',
        '2023-10：国际 VHL 监测指南共识（International VHL Surveillance Guidelines Consortium 与 VHL Alliance，Daniels AB 等）刊于 Cancer'
          + '（据检索摘要，原文本台未取得）。',
        '2023-12-14：美国 FDA 批准 belzutifan 用于既往接受过 PD-1 / PD-L1 抑制剂和 VEGF 酪氨酸激酶抑制剂治疗的晚期肾细胞癌，'
          + '依据 LITESPARK-005（NCT04195750）；该适应证不限于 VHL 患者（据 FDA 公告页）。',
        '2025-05-14：美国 FDA 批准 belzutifan 用于 12 岁及以上局部晚期、不可切除或转移性嗜铬细胞瘤或副神经节瘤，'
          + '依据 LITESPARK-015（NCT04924075）（据 FDA 公告页）。',
        '2025-06-17：国家卫生健康委办公厅印发《86 个罕见病病种诊疗指南（2025 年版）》（国卫办医政函〔2025〕252 号），'
          + '2025-07-10 在官网公开发布；VHL 综合征是其中第 83 章（印刷页码 494–499）。该章写明 FDA 已批准 belzutifan，并写明「目前，国内尚无针对 VHL 综合征的药物」。'
      ],
      sources: [
        { org: '国家卫生健康委', doc: '86 个罕见病病种诊疗指南（2025 年版）· 第 83 章 Von Hippel-Lindau 综合征',
          version: '2025-06-17 印发 / 2025-07-10 公开', original: true, kind: 'pdf',
          url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf',
          page: '合订 PDF 第 498–503 页（印刷页码 494–499）' },
        { org: '美国 FDA', doc: 'WELIREG（belzutifan）tablets 处方信息（08/2021 版）',
          version: '首次获批 2021；说明书修订 08/2021', original: true, kind: 'pdf',
          url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215383s000lbl.pdf',
          page: '第 1 页「Highlights」' },
        { org: '美国 FDA', doc: 'FDA approves belzutifan for advanced renal cell carcinoma',
          version: '2023-12-14', original: true, kind: 'fulltext',
          url: 'https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-belzutifan-advanced-renal-cell-carcinoma',
          page: '公告页' },
        { org: '美国 FDA', doc: 'FDA approves belzutifan for pheochromocytoma or paraganglioma',
          version: '2025-05-14', original: true, kind: 'fulltext',
          url: 'https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-belzutifan-pheochromocytoma-or-paraganglioma',
          page: '公告页' },
        { org: 'ClinicalTrials.gov', doc: 'LITESPARK-004（NCT03401788）',
          version: '登记记录', original: true, kind: 'registry',
          url: 'https://clinicaltrials.gov/study/NCT03401788', page: '登记页' }
      ]
    }
  ]
};
