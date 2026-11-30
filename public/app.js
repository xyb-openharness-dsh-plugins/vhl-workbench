/* 小荷宝 VHLPal · Von Hippel-Lindau（VHL）综合征（Issue #66）工作台前端核心
 * 严格遵守：
 *  1. 仅使用 style.css / primer.css / page-view.css 已定义类（未定义 CSS 类 <= 2，目标 0）；
 *  2. 4 大随访指标分组 + 3D 翻转卡 + 5 刻度一图秀（padR = 188 >= 168、末端标签完整不截断、顶部 4 条错行泳道、开关泳道不改 path[d] 坐标、离散指标 retina_tx_count / neuro_alert_count 使用 chartMode:'dots' 不连折线）；
 *  3. 双红线：红线 1 嗜铬细胞瘤——术前/麻醉前/造影前先查 MN·NMN、α 阻滞优先、禁 β 阻滞先行；红线 2 肾肿瘤 3 cm 规则核对 + 贝组替凡孕期禁忌/双重避孕洗脱期/贫血与低氧监测 + 中枢神经急症即刻急诊；
 *  4. 零自动临床裁定：多器官年度筛查矩阵仅回显「已登记/未登记」、术前核对仅登记日期与医嘱原话、家族三态矩阵（不计算遗传概率）、不判断手术指征；
 *  5. 临床试验走 window.TrialMatch（健康志愿者/预防性疫苗硬排除 pct: 0, tier: '硬性条件不满足'）；私密记录走三出口隔离。
 */
;(function () {
  'use strict'

  var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' }
  var THEMES = ['healing-paper', 'clinical-sage', 'dawn-clarity', 'night-paper']

  var NAV_ITEMS = [
    { key: 'dashboard', label: '看板', sub: '双红线与状态卡', subs: [{ key: 'overview', label: '全景总览' }, { key: 'alerts', label: '双红线与待问提醒' }] },
    { key: 'metrics', label: '指标', sub: '4大分组与3D翻转卡', subs: [{ key: 'cards', label: '4组指标卡（点击翻转）' }, { key: 'table', label: '全部测量明细' }] },
    { key: 'timeline', label: '一图秀', sub: '肾/CNS病灶·MN/NMN·Hb与离散节点', subs: [{ key: 'chart', label: '多指标一图秀' }, { key: 'discrete', label: '离散节点轨（视网膜治疗/神经警报）' }] },
    { key: 'treatment', label: '治疗与术前核对', sub: '4条泳道 · 红线1术前MN/NMN', subs: [{ key: 'regimen_plan', label: '4条治疗与监测泳道' }, { key: 'pheo_preop', label: '术前MN/NMN核对与α阻滞顺序' }] },
    { key: 'care', label: '筛查与家族', sub: '年度筛查矩阵 · 贝组替凡安全 · 家族三态', subs: [{ key: 'organ_matrix', label: '多器官年度筛查矩阵' }, { key: 'family_safety', label: '家族三态与贝组替凡安全' }] },
    { key: 'trials', label: '临床试验', sub: 'VHL 临床研究粗筛', subs: [{ key: 'match', label: '试验粗筛对照' }, { key: 'saved', label: '已收藏待问' }] },
    { key: 'records', label: '资料与报告', sub: '基因/MRI/用药/医院/抽取', subs: [{ key: 'docs', label: '报告与原件' }, { key: 'meds', label: '在用药物' }, { key: 'hospitals', label: '就诊医院' }, { key: 'import', label: '本机文本抽取' }] },
    { key: 'visits', label: '就诊准备与私密', sub: '清单整理与私密隔离区', subs: [{ key: 'prep', label: '门诊/多学科问题清单' }, { key: 'feelings', label: '私密感受（三出口隔离）' }] }
  ]

  /* 红线文案唯一来源（横幅 / 指标卡背面 / 治疗折叠卡 / 就诊准备 / AI 草稿五处共用） */
  var REDLINE1 = '红线 1 · 嗜铬细胞瘤：任何手术、麻醉、有创操作或碘造影前必须先查血浆 MN·NMN（术前先查 MN·NMN）；若确诊嗜铬细胞瘤须 α 阻滞优先，严禁 β 阻滞先行或单用（禁 β 先行）。工作台只登记医嘱原话与顺序，不生成用药建议。'
  var REDLINE2_RENAL = '红线 2 · 肾肿瘤 3 cm 核对：最大实性肿瘤径达约 30 mm（3 cm）才由肾脏/泌尿外科 MDT 讨论干预，工作台只展示实性径与核对线，不判断手术指征。'
  var REDLINE2_BELZ = '红线 2 · 贝组替凡：孕前孕期绝对禁忌，须孕检阴性并双重避孕（激素类避孕药可能失效，加屏障法），末次给药后至少 1 周内继续避孕（以说明书当版为准）；监测 Hb（贫血）与 SpO₂（低氧）。'
  var REDLINE2_CNS = '红线 2 · 中枢神经急症：头痛、呕吐、步态不稳、视物改变、新发肢体无力或麻木、大小便障碍、颈背痛——请立即急诊就医并行 MRI/CT，本工作台不做解释。'
  var METRIC_HINT = {
    max_renal_tumor_mm: '红线 2：约 30 mm（3 cm）由 MDT 决定干预',
    cns_hb_max_mm: '红线 2：头痛呕吐/步态不稳立即急诊',
    plasma_mn: '红线 1：术前先查 MN·NMN',
    plasma_nmn: '红线 1：α 阻滞优先，禁 β 先行',
    hb: '红线 2：贝组替凡贫血监测',
    sbp: '红线 1：阵发高血压须问医生',
    retina_tx_count: '离散节点：每次治疗登记一点',
    neuro_alert_count: '红线 2：警报须立即急诊'
  }
  var ORGAN_MATRIX = [
    { kind: 'retina', label: '视网膜血管母细胞瘤', exam: '散瞳眼底检查（儿童必要时麻醉下）/ 荧光造影 / OCT' },
    { kind: 'cns_mri', label: '小脑/脑干/脊髓血管母细胞瘤', exam: '脑脊髓增强 MRI' },
    { kind: 'pheo_screen', label: '嗜铬细胞瘤/副神经节瘤', exam: '血浆游离 MN·NMN 或 24 h 尿分馏 + 血压' },
    { kind: 'renal_imaging', label: '透明细胞肾癌与肾囊肿', exam: '腹部 MRI（首选）或超声' },
    { kind: 'pancreas_imaging', label: '胰腺神经内分泌瘤/囊肿', exam: '腹部 MRI/CT' },
    { kind: 'ear_hearing', label: '内淋巴囊肿瘤（听力）', exam: '听力图，必要时内耳 MRI' }
  ]

  var state = {
    profileId: 'vhl-a',
    page: 'dashboard',
    sub: {
      dashboard: 'overview',
      metrics: 'cards',
      timeline: 'chart',
      treatment: 'regimen_plan',
      care: 'organ_matrix',
      trials: 'match',
      records: 'docs',
      visits: 'prep'
    },
    sel: ['max_renal_tumor_mm', 'cns_hb_max_mm', 'plasma_nmn', 'retina_tx_count'],
    range: 'all',
    showEpisodes: true,
    pinnedPoint: null,
    flipped: {},
    themeIdx: 0,
    largeFont: false,
    trialPrefs: { type: 'all', region: 'all', phase: 'all', keyword: '' },
    trialRecords: null,
    trialSnapshotTotal: 8,
    lastImportCandidates: []
  }

  function $(sel, root) { return (root || document).querySelector(sel) }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)) }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  }

  function data() { return window.DEMO_DATA || { TODAY: '2026-11-28', METRIC_DEFS: [], METRIC_GROUPS: [], TRIAL_STUDIES: [], profiles: [] } }

  function currentProfile() {
    var ps = data().profiles || []
    for (var i = 0; i < ps.length; i++) if (ps[i].id === state.profileId) return ps[i]
    return ps[0] || { id: 'empty', name: '未建档', labs: [], treatments: [], followups: [] }
  }

  function metricDefs() { return data().METRIC_DEFS || [] }
  function metricGroups() { return data().METRIC_GROUPS || [] }
  function defOf(key) {
    var ds = metricDefs()
    for (var i = 0; i < ds.length; i++) if (ds[i].key === key) return ds[i]
    return null
  }

  function filterPublicRecords(rows) {
    return (Array.isArray(rows) ? rows : []).filter(function (r) { return r && !r.private && !r.is_private })
  }

  function countPrivateRecords(prof) {
    if (!prof) return 0
    var buckets = [prof.feelings, prof.labs, prof.followups, prof.treatments, prof.visitPrep, prof.reports, prof.docs, prof.meds]
    var n = 0
    for (var i = 0; i < buckets.length; i++) {
      var arr = buckets[i] || []
      for (var j = 0; j < arr.length; j++) if (arr[j] && (arr[j].private || arr[j].is_private)) n++
    }
    return n
  }

  function dayDiff(fromIso, toIso) {
    if (!fromIso || !toIso) return null
    var a = Date.parse(fromIso + 'T00:00:00'), b = Date.parse(toIso + 'T00:00:00')
    if (!isFinite(a) || !isFinite(b)) return null
    return Math.round((b - a) / 86400000)
  }

  function fmtNum(v, dec) {
    if (v == null || !isFinite(Number(v))) return '—'
    var n = Number(v)
    return dec != null ? n.toFixed(dec) : String(n)
  }

  function isDiscrete(def) {
    return Boolean(def && (def.discrete || def.chartMode === 'dots' || def.chartMode === 'discrete_node'))
  }

  function shortTitleOf(def) {
    if (!def) return ''
    return def.shortTitle || def.title
  }

  function rangeCutoff(rangeKey) {
    var today = data().TODAY || '2026-11-28'
    var ms = Date.parse(today + 'T00:00:00')
    if (rangeKey === '3m') return ms - 92 * 86400000
    if (rangeKey === '6m') return ms - 183 * 86400000
    if (rangeKey === '1y') return ms - 366 * 86400000
    return 0
  }

  function labsFor(prof, metricKey, rangeKey) {
    var rows = filterPublicRecords(prof.labs).filter(function (l) { return l.metricKey === metricKey && l.value != null })
    rows.sort(function (a, b) { return String(a.date || '').localeCompare(String(b.date || '')) })
    var cut = rangeKey ? rangeCutoff(rangeKey) : 0
    if (cut > 0) {
      rows = rows.filter(function (l) {
        var ms = Date.parse(String(l.date || '').slice(0, 10) + 'T00:00:00')
        return isFinite(ms) && ms >= cut
      })
    }
    return rows
  }

  function deltaText(rows, def) {
    if (!rows || rows.length < 2) return '仅 1 次记录'
    var last = Number(rows[rows.length - 1].value)
    var prev = Number(rows[rows.length - 2].value)
    var d = last - prev
    if (!isFinite(d)) return '—'
    if (def && def.changeMode === 'pct' && prev !== 0) {
      var pct = (d / Math.abs(prev)) * 100
      return (pct >= 0 ? '较上次 +' : '较上次 ') + pct.toFixed(0) + '%'
    }
    return (d >= 0 ? '较上次 +' : '较上次 ') + d.toFixed(def ? def.decimals : 1)
  }

  function statusTag(row, def) {
    if (!row || row.value == null) return '<span class="tag">待记录</span>'
    var v = Number(row.value)
    if (def && def.key === 'max_renal_tumor_mm' && v >= 30) return '<span class="tag warn">达核对线 30 mm（问 MDT）</span>'
    if (def && def.key === 'neuro_alert_count' && v >= 1) return '<span class="tag warn">须立即急诊</span>'
    if (row.refLow == null && row.refHigh == null) return '<span class="tag">客观追踪</span>'
    if (row.refLow === 0 && row.refHigh === 0) return v === 0 ? '<span class="tag ok">当前 0</span>' : '<span class="tag">客观追踪</span>'
    if (row.refHigh != null && Number(row.refHigh) > 0 && v > Number(row.refHigh)) return '<span class="tag warn">高于参考</span>'
    if (row.refLow != null && v < Number(row.refLow)) return '<span class="tag warn">低于参考</span>'
    return '<span class="tag ok">参考内</span>'
  }

  function swimColor(kind) {
    var map = {
      renal_surveillance_nephron_sparing: '#1f6a52',
      belzutifan: '#be123c',
      pheo_alpha_block_surgery: '#b96d1b',
      cns_hb_monitor_resection: '#2b5f8c',
      other: '#475569'
    }
    return map[kind] || '#1f6a52'
  }

  function courseKindLabel(kind) {
    var map = {
      renal_surveillance_nephron_sparing: '肾肿瘤监测 / 保肾手术或消融',
      belzutifan: '贝组替凡靶向治疗',
      pheo_alpha_block_surgery: '嗜铬细胞瘤 α 阻滞与手术',
      cns_hb_monitor_resection: 'CNS 血管母细胞瘤监测 / 切除',
      other: '其他支持'
    }
    return map[kind] || kind
  }

  function showToast(msg) {
    var t = $('#toast')
    if (!t) return
    t.textContent = msg
    t.classList.add('show')
    clearTimeout(showToast._timer)
    showToast._timer = setTimeout(function () { t.classList.remove('show') }, 2600)
  }

  function postAgentDraft(prompt) {
    var text = String(prompt || '').trim()
    if (!text) return
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'vhl:agent-draft', prompt: text }, window.location.origin)
      }
    } catch {}
    var inp = $('#agent-input'), pane = $('#agent-pane')
    if (inp && pane) {
      pane.classList.remove('collapsed')
      inp.value = inp.value.trim() ? inp.value + '\n\n' + text : text
      inp.focus()
    }
    showToast('已将脱敏客观草稿填入 AI 输入框（只填不自动发送）')
  }

  function buildPublicSummaryDraft(prof) {
    var fups = filterPublicRecords(prof.followups)
    var radCount = fups.filter(function (f) { return f.ionizingRadiation }).length
    var labs = filterPublicRecords(prof.labs)
    var latestBy = {}
    labs.forEach(function (l) { latestBy[l.metricKey] = l })
    var prep = filterPublicRecords(prof.visitPrep).filter(function (v) { return v.selectedForExport !== false })
    var lv = function (k, dec) { return fmtNum(latestBy[k] && latestBy[k].value, dec) }
    var lines = [
      '【小荷宝 VHLPal 门诊客观事实整理草稿（仅公开记录，不含私密记录）】',
      '档案：' + prof.name + (prof.ageYears ? '（' + prof.ageYears + '岁）' : '') + ' · ' + (prof.tag || ''),
      'VHL 基因与表型背景：' + (prof.geneVariantText || '未登记'),
      '红线 1 核对：术前/麻醉前/造影前先查 MN·NMN，α 阻滞优先、禁 β 先行；累计登记含电离辐射检查 ' + radCount + ' 次。',
      '红线 2 核对：最大实性肾肿瘤径=' + lv('max_renal_tumor_mm', 1) + ' mm（核对线 30 mm，是否干预由 MDT 决定）；贝组替凡孕期禁忌与双重避孕洗脱期、Hb=' + lv('hb', 0) + ' g/L 与 SpO₂ 监测；头痛呕吐/走路不稳须立即急诊。',
      '最新关键指标：CNS 血管母细胞瘤最大径=' + lv('cns_hb_max_mm', 1) + ' mm，血浆 MN=' + lv('plasma_mn', 2) + ' / NMN=' + lv('plasma_nmn', 2) + ' nmol/L（参考区间以实验室为准），eGFR=' + lv('egfr', 0) + '，SBP=' + lv('sbp', 0) + ' mmHg',
      '待问清单：' + (prep.map(function (v, idx) { return (idx + 1) + '. ' + v.content }).join('；') || '无'),
      '请帮我把上述公开客观事实整理成简洁的泌尿外科/内分泌科/神经外科/眼科门诊沟通提纲；不要做诊断、风险判断、手术指征判断或用药推荐。'
    ]
    return lines.join('\n')
  }

  function metricCardHtml(prof, def) {
    var rows = labsFor(prof, def.key, 'all')
    var last = rows.length ? rows[rows.length - 1] : null
    var flipped = Boolean(state.flipped[def.key])
    var valStr = last ? fmtNum(last.value, def.decimals) : '—'
    var dateStr = last ? last.date : '暂无记录'
    var refStr = last && (last.refLow != null || last.refHigh != null)
      ? ((last.refLow === 0 && last.refHigh === 0) ? '' : ('参考 ' + (last.refLow != null ? last.refLow : '') + '–' + (last.refHigh != null ? last.refHigh : '') + ' ' + def.unit))
      : ''

    var spark = ''
    if (rows.length >= 2) {
      var vals = rows.map(function (r) { return Number(r.value) })
      var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals)
      var span = mx - mn || 1
      if (isDiscrete(def)) {
        var dots = rows.map(function (r, i) {
          var x = 14 + (i / (rows.length - 1)) * 152
          var y = 32 - ((Number(r.value) - mn) / span) * 22
          return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="' + esc(def.color) + '"/>'
        }).join('')
        spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true">' + dots + '</svg>'
      } else {
        var pts = rows.map(function (r, i) {
          var x = 8 + (i / (rows.length - 1)) * 164
          var y = 34 - ((Number(r.value) - mn) / span) * 26
          return x.toFixed(1) + ',' + y.toFixed(1)
        }).join(' ')
        spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true"><polyline fill="none" stroke="' + esc(def.color) + '" stroke-width="2.2" points="' + pts + '"/></svg>'
      }
    }

    var recentRows = rows.slice(-3).reverse().map(function (r) {
      return '<li><span>' + esc(r.date) + '</span><b>' + esc(fmtNum(r.value, def.decimals)) + ' ' + esc(def.unit) + '</b></li>'
    }).join('')

    return '<div class="flip-card' + (flipped ? ' flipped' : '') + '" data-flip="' + esc(def.key) + '">' +
      '<div class="flip-inner">' +
        '<div class="flip-face flip-front">' +
          '<div class="fc-head"><span class="fc-title">' + esc(def.title) + '</span>' + statusTag(last, def) + '</div>' +
          '<div class="fc-val"><strong>' + esc(valStr) + '</strong><span>' + esc(def.unit) + '</span></div>' +
          spark +
          '<div class="fc-foot"><span>' + esc(dateStr) + ' · ' + esc(deltaText(rows, def)) + '</span><em>点击翻转明细 ↻</em></div>' +
        '</div>' +
        '<div class="flip-face flip-back">' +
          '<div class="fc-head"><span class="fc-title">' + esc(def.title) + ' · 最近记录</span><em>正面 ↺</em></div>' +
          '<ul class="fc-list">' + (recentRows || '<li class="muted">暂无测量</li>') + '</ul>' +
          '<div class="fc-note">' + esc([refStr, METRIC_HINT[def.key]].filter(Boolean).join(' ｜ ')) + '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
  }

  function renderDashboard(prof, sub) {
    var fups = filterPublicRecords(prof.followups)
    var radCount = fups.filter(function (f) { return f.ionizingRadiation }).length
    var belzSafety = fups.filter(function (f) { return f.eventKind === 'belzutifan_safety' }).slice(-1)[0] || null
    var preops = fups.filter(function (f) { return f.mnNmnCheckedOn })
    var privCount = countPrivateRecords(prof)
    var anchorDays = dayDiff(prof.anchorDate, data().TODAY || '2026-11-28')
    var radBadge = radCount === 0
      ? '<span class="tag ok">含电离辐射（CT）检查 0 次</span>'
      : '<span class="tag warn">已登记含电离辐射 ' + radCount + ' 次</span>'
    var redlineBlock = '<div class="redline-banner">' +
      '<div><strong>红线 1 · 嗜铬细胞瘤：术前先查 MN·NMN，α 阻滞优先、禁 β 先行</strong><p>' + esc(REDLINE1) + '</p></div>' +
      '<div><strong>红线 2 · 肾肿瘤 3 cm 核对 + 贝组替凡 + 神经急症</strong><p>' + esc(REDLINE2_RENAL) + ' ' + esc(REDLINE2_BELZ) + ' ' + esc(REDLINE2_CNS) + '</p></div>' +
    '</div>'

    if (sub === 'alerts') {
      var prep = filterPublicRecords(prof.visitPrep)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>VHL 安全双红线与门诊待问提醒</h2><p>嗜铬细胞瘤术前先查 MN·NMN（α 阻滞优先）+ 肾肿瘤 3 cm 核对、贝组替凡致畸与贫血/低氧监测、神经症状急诊</p></div>' +
        '<button type="button" class="btn-primary" data-action="send-ai-summary">送到 AI 整理</button></div>' +
        redlineBlock +
        '<ul class="list">' + (prep.map(function (v) {
          return '<li><div><span class="tag">' + esc(v.sourceRef || v.kind) + '</span> <strong>' + esc(v.content) + '</strong></div><small>' + esc(v.addedOn || '') + '</small></li>'
        }).join('') || '<li class="muted">暂无待问条目</li>') + '</ul>' +
      '</section>'
    }

    var dashKeys = (prof.dashKeys && prof.dashKeys.length) ? prof.dashKeys : ['max_renal_tumor_mm', 'cns_hb_max_mm', 'plasma_nmn', 'hb']
    var quickCards = dashKeys.map(function (k) {
      var d = defOf(k)
      return d ? metricCardHtml(prof, d) : ''
    }).join('')

    return redlineBlock +
    '<section class="hero-card">' +
      '<div class="hero-main">' +
        '<div class="hero-badges"><span class="tag ok">' + esc(prof.tag || 'VHL 随访') + '</span>' + radBadge +
        (anchorDays != null ? '<span class="tag">距锚点第 ' + anchorDays + ' 天</span>' : '') +
        '<span class="tag">术前 MN·NMN 核对 ' + preops.length + ' 条</span>' +
        '<span class="tag">私密隔离 ' + privCount + ' 条</span></div>' +
        '<h2>' + esc(prof.name) + (prof.ageYears ? ' · ' + prof.ageYears + '岁' : '') + '</h2>' +
        '<p class="hero-headline">' + esc(prof.headline || '本机 VHL 综合征多器官随访档案') + '</p>' +
        '<p class="hero-sub"><b>VHL 基因与表型背景：</b>' + esc(prof.geneVariantText || '未登记') + (belzSafety && belzSafety.washoutNote ? ' · <b>安全核对：</b>' + esc(belzSafety.washoutNote) : '') + '</p>' +
        (prof.actionPlan ? '<div class="verbatim-box"><strong>主诊医生随访计划【原话照录】：</strong>' + esc(prof.actionPlan) + '</div>' : '') +
      '</div>' +
      '<div class="hero-actions">' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 记录化验/测量</button>' +
        '<button type="button" class="btn-ghost" data-action="send-ai-summary">送到 AI 整理</button>' +
        '<button type="button" class="btn-ghost" data-primer-open data-primer-entry="hero">? 疾病概要</button>' +
      '</div>' +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>肾/CNS 病灶、MN·NMN 与贫血监测指标卡（点击翻转看最近 3 次）</h2><p>所有数值按原报告单位展示，仅作事实追踪；MN/NMN 参考区间以检测实验室为准，不作诊断或手术判断</p></div>' +
      '<button type="button" class="btn-mini" data-action="go-page" data-to="metrics">查看全部 9 项指标 →</button></div>' +
      '<div class="flip-grid">' + quickCards + '</div>' +
    '</section>'
  }

  function renderMetrics(prof, sub) {
    var defs = metricDefs()
    if (sub === 'table') {
      var rows = filterPublicRecords(prof.labs).slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>全部公开化验与病灶测量明细（共 ' + rows.length + ' 条）</h2><p>私密标记记录已隔离，不在此表汇总导出</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 新增记录</button></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>日期</th><th>指标</th><th>阶段</th><th>数值</th><th>参考区间</th><th>方法 / 机构</th></tr></thead><tbody>' +
        (rows.map(function (r) {
          var d = defOf(r.metricKey)
          var ref = (r.refLow != null || r.refHigh != null) ? ((r.refLow != null ? r.refLow : '') + '–' + (r.refHigh != null ? r.refHigh : '')) : '—'
          return '<tr><td>' + esc(r.date || '—') + '</td><td><b>' + esc(d ? d.title : r.metricKey) + '</b></td><td>' + esc(r.carePhase || '—') + '</td><td>' + esc(fmtNum(r.value, d ? d.decimals : 1)) + ' ' + esc(r.unit || (d ? d.unit : '')) + '</td><td>' + esc(ref) + '</td><td>' + esc((r.method || '') + (r.org ? ' · ' + r.org : '')) + '</td></tr>'
        }).join('') || '<tr><td colspan="6" class="muted">暂无测量记录</td></tr>') +
        '</tbody></table></div>' +
      '</section>'
    }

    var groups = metricGroups()
    return groups.map(function (g) {
      var gDefs = defs.filter(function (d) { return d.category === g.key })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>' + esc(g.title) + '</h2><p>点击任意指标卡可 3D 翻转查看最近测量明细与参考说明</p></div>' +
        '<button type="button" class="btn-mini" data-action="add-lab">＋ 补录指标</button></div>' +
        '<div class="flip-grid">' + gDefs.map(function (d) { return metricCardHtml(prof, d) }).join('') + '</div>' +
      '</section>'
    }).join('')
  }

  /* Fritsch-Carlson 确定性单调三次 Hermite 平滑曲线（保单调不超调，开关泳道不改 path[d]） */
  function monotoneCubicPath(pts) {
    if (!pts || !pts.length) return ''
    if (pts.length === 1) return 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1)
    var n = pts.length, dx = [], dy = [], m = [], t = new Array(n)
    for (var i = 0; i < n - 1; i++) {
      dx[i] = pts[i + 1].x - pts[i].x
      dy[i] = pts[i + 1].y - pts[i].y
      m[i] = dx[i] ? dy[i] / dx[i] : 0
    }
    t[0] = m[0]
    t[n - 1] = m[n - 2]
    for (var j = 1; j < n - 1; j++) {
      if (m[j - 1] * m[j] <= 0) t[j] = 0
      else {
        var w1 = 2 * dx[j] + dx[j - 1], w2 = dx[j] + 2 * dx[j - 1]
        t[j] = (w1 + w2) / (w1 / m[j - 1] + w2 / m[j])
      }
    }
    var d = 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1)
    for (var k = 0; k < n - 1; k++) {
      var h = dx[k] / 3
      var c1x = pts[k].x + h, c1y = pts[k].y + t[k] * h
      var c2x = pts[k + 1].x - h, c2y = pts[k + 1].y - t[k + 1] * h
      d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + pts[k + 1].x.toFixed(1) + ' ' + pts[k + 1].y.toFixed(1)
    }
    return d
  }

  function renderTimeline(prof, sub) {
    var defs = metricDefs()
    if (sub === 'discrete') {
      var discDefs = defs.filter(isDiscrete)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>离散治疗与警报节点轨（视网膜治疗节点 / 神经症状警报）</h2><p>严格以离散散点（chartMode: dots）记录每次随访节点，不连折线</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 记录离散节点</button></div>' +
        '<div class="flip-grid">' + discDefs.map(function (d) { return metricCardHtml(prof, d) }).join('') + '</div>' +
      '</section>'
    }

    var pickedDefs = state.sel.map(defOf).filter(Boolean)
    if (!pickedDefs.length) pickedDefs = defs.slice(0, 3)

    var seriesMap = {}
    var allDates = []
    pickedDefs.forEach(function (d) {
      var rows = labsFor(prof, d.key, state.range)
      seriesMap[d.key] = rows
      rows.forEach(function (r) { if (r.date) allDates.push(String(r.date).slice(0, 10)) })
    })
    /* 时间轴域只由所选指标的测量点决定（泳道只做裁剪展示，开关泳道不改曲线 path[d]）；无测量点时才回退用泳道日期 */
    if (!allDates.length) {
      ;(prof.treatments || []).forEach(function (t) {
        if (t.startDate) allDates.push(String(t.startDate).slice(0, 10))
        if (t.endDate) allDates.push(String(t.endDate).slice(0, 10))
      })
    }
    allDates.sort()
    var minMs = allDates.length ? Date.parse(allDates[0] + 'T00:00:00') : Date.parse('2026-04-01T00:00:00')
    var maxMs = allDates.length ? Date.parse(allDates[allDates.length - 1] + 'T00:00:00') : Date.parse('2026-11-28T00:00:00')
    if (maxMs <= minMs) maxMs = minMs + 86400000 * 3

    var W = 900, H = 304
    var padL = 46, padR = 188, padT = 88, padB = 30
    var plotW = W - padL - padR
    var plotH = H - padT - padB

    function xFor(iso) {
      var ms = Date.parse(String(iso || '').slice(0, 10) + 'T00:00:00')
      if (!isFinite(ms)) return padL
      return padL + ((ms - minMs) / (maxMs - minMs)) * plotW
    }

    /* 顶部 4 行错位治疗泳道（在 padT 上方独立区域绘制，开关泳道绝不改曲线 path[d] 坐标） */
    var swimHtml = ''
    if (state.showEpisodes && (prof.treatments || []).length) {
      var trs = prof.treatments || []
      swimHtml = '<g data-swimlanes="true">' + trs.map(function (t, i) {
        var rowIdx = i % 4
        var y = 6 + rowIdx * 19
        var x1 = Math.max(padL, Math.min(padL + plotW - 24, xFor(t.startDate)))
        var x2 = t.endDate ? Math.min(padL + plotW, xFor(t.endDate)) : (padL + plotW)
        var w = Math.max(24, x2 - x1)
        var col = swimColor(t.courseKind)
        return '<rect x="' + x1.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="16" rx="4" fill="' + col + '" opacity="0.20" stroke="' + col + '" stroke-width="1"/>' +
          '<text x="' + (x1 + 5).toFixed(1) + '" y="' + (y + 11.5) + '" font-size="10.5" fill="#1f2d27">' + esc(t.title) + '</text>'
      }).join('') + '</g>'
    }

    /* 水平参考网格 */
    var gridHtml = [0, 0.25, 0.5, 0.75, 1].map(function (frac) {
      var y = padT + plotH - frac * plotH
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#d5e4dc" stroke-dasharray="2,3"/>'
    }).join('')

    /* 5 刻度 X 轴 */
    var axisHtml = [0, 0.25, 0.5, 0.75, 1].map(function (frac) {
      var ms = minMs + frac * (maxMs - minMs)
      var d = new Date(ms).toISOString().slice(0, 7)
      var x = padL + frac * plotW
      return '<line x1="' + x.toFixed(1) + '" y1="' + (padT + plotH) + '" x2="' + x.toFixed(1) + '" y2="' + (padT + plotH + 5) + '" stroke="#8ea89b"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#52685e">' + d + '</text>'
    }).join('') + '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="#8ea89b"/>'

    /* 绘制曲线与离散散点，收集末端标签坐标 */
    var endLabels = []
    var curvesBody = pickedDefs.map(function (def) {
      var rows = seriesMap[def.key] || []
      if (!rows.length) return ''
      var allRows = labsFor(prof, def.key, 'all')
      var allVals = allRows.map(function (r) { return Number(r.value) })
      var mn = Math.min.apply(null, allVals), mx = Math.max.apply(null, allVals)
      var span = mx - mn || 1

      var pts = rows.map(function (r) {
        var x = xFor(r.date)
        var y = padT + plotH - ((Number(r.value) - mn) / span) * (plotH - 12) - 6
        return { x: x, y: y, r: r }
      })

      var pathEl = ''
      if (!isDiscrete(def) && pts.length >= 2) {
        var dStr = monotoneCubicPath(pts)
        pathEl = '<path d="' + dStr + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.4" stroke-linecap="round"/>'
      }

      var dotsEl = pts.map(function (pt, idx) {
        return '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + (isDiscrete(def) ? '5' : '4') + '" fill="' + esc(def.color) + '" stroke="#fff" stroke-width="1.5" style="cursor:pointer" data-pin-metric="' + esc(def.key) + '" data-pin-idx="' + idx + '"/>'
      }).join('')

      var lastPt = pts[pts.length - 1]
      endLabels.push({
        key: def.key,
        color: def.color,
        x: W - padR + 10,
        y: lastPt.y,
        text: shortTitleOf(def) + ' ' + fmtNum(lastPt.r.value, def.decimals) + (def.unit ? ' ' + def.unit : '')
      })

      return '<g data-series="' + esc(def.key) + '">' + pathEl + dotsEl + '</g>'
    }).join('')

    /* 右侧末端标签防重叠排布（最小间距 18px，双向避让 + padR=176 确保完整不截断） */
    endLabels.sort(function (a, b) { return a.y - b.y })
    for (var li = 1; li < endLabels.length; li++) {
      if (endLabels[li].y - endLabels[li - 1].y < 18) endLabels[li].y = endLabels[li - 1].y + 18
    }
    var maxLabelY = padT + plotH - 4
    if (endLabels.length && endLabels[endLabels.length - 1].y > maxLabelY) {
      endLabels[endLabels.length - 1].y = maxLabelY
      for (var lj = endLabels.length - 2; lj >= 0; lj--) {
        if (endLabels[lj + 1].y - endLabels[lj].y < 18) endLabels[lj].y = endLabels[lj + 1].y - 18
      }
    }
    var endLabelsHtml = endLabels.map(function (lb) {
      var clampedY = Math.min(maxLabelY, Math.max(padT + 10, lb.y))
      return '<text x="' + lb.x + '" y="' + clampedY.toFixed(1) + '" font-size="11.5" font-weight="600" fill="' + esc(lb.color) + '">' + esc(lb.text) + '</text>'
    }).join('')

    var legendHtml = '<div class="chart-legend">' + pickedDefs.map(function (d) {
      var rs = seriesMap[d.key] || []
      var last = rs.length ? rs[rs.length - 1] : null
      if (!last) return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + '</b><em>暂无</em></span>'
      var allRs = labsFor(prof, d.key, 'all')
      var vals = allRs.map(function (r) { return Number(r.value) })
      var lo = fmtNum(Math.min.apply(null, vals), d.decimals), hi = fmtNum(Math.max.apply(null, vals), d.decimals)
      return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + ' ' + esc(fmtNum(last.value, d.decimals)) + ' ' + esc(d.unit) + '</b><em>全期 ' + esc(lo) + '–' + esc(hi) + '（' + rs.length + '点' + (isDiscrete(d) ? ' · 离散散点' : '') + '）</em></span>'
    }).join('') + '</div>'

    var swimLegendHtml = (state.showEpisodes && (prof.treatments || []).length)
      ? '<div class="swim-legend">' + (prof.treatments || []).map(function (t) {
          return '<span><i style="background:' + swimColor(t.courseKind) + '"></i>' + esc(t.title) + '（' + esc(t.startDate || '') + (t.endDate ? ' 至 ' + esc(t.endDate) : ' 至今') + '）</span>'
        }).join('') + '</div>' : ''

    var checks = defs.map(function (d) {
      var checked = state.sel.indexOf(d.key) >= 0
      return '<label class="chk-pill' + (checked ? ' on' : '') + '">' +
        '<input type="checkbox" data-pick-metric="' + esc(d.key) + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="dot" style="background:' + esc(d.color) + '"></span>' +
        '<span>' + esc(shortTitleOf(d)) + (isDiscrete(d) ? '（离散）' : '') + '</span>' +
      '</label>'
    }).join('')

    var pinBox = state.pinnedPoint
      ? '<div class="pin-box"><strong>已固定点位：' + esc(state.pinnedPoint.title) + '</strong> · ' + esc(state.pinnedPoint.date) + ' · <b>' + esc(state.pinnedPoint.value) + ' ' + esc(state.pinnedPoint.unit) + '</b>（' + esc(state.pinnedPoint.org || '门诊/患者') + '）<button type="button" class="btn-mini" data-action="go-page" data-to="records">查看原件</button></div>'
      : ''

    return '<section class="card">' +
      '<div class="card-head"><div><h2>VHL 综合征多指标一图秀</h2><p>5 刻度时间轴 + 顶部 4 条错行治疗泳道（开关泳道不改曲线坐标）；视网膜治疗节点与神经症状警报严格以离散散点（dots）渲染不连折线</p></div>' +
      '<div class="toolbar">' +
        '<select id="chart-range" aria-label="时间窗">' +
          '<option value="all"' + (state.range === 'all' ? ' selected' : '') + '>全部时间</option>' +
          '<option value="1y"' + (state.range === '1y' ? ' selected' : '') + '>近 1 年</option>' +
          '<option value="6m"' + (state.range === '6m' ? ' selected' : '') + '>近 6 个月</option>' +
          '<option value="3m"' + (state.range === '3m' ? ' selected' : '') + '>近 3 个月</option>' +
        '</select>' +
        '<label class="chk-pill' + (state.showEpisodes ? ' on' : '') + '"><input type="checkbox" id="toggle-episodes"' + (state.showEpisodes ? ' checked' : '') + '><span>显示治疗泳道</span></label>' +
      '</div></div>' +
      '<div class="metric-picker">' + checks + '</div>' +
      legendHtml +
      '<div class="chart-wrap"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="VHL 综合征多指标一图秀">' +
        swimHtml + gridHtml + curvesBody + endLabelsHtml + axisHtml +
      '</svg></div>' +
      '<p class="chart-note">↑ 连续曲线按该指标全期范围独立归一化（0–100%），右侧末端标签完整展示且防重叠排布（padR=' + padR + '）；离散节点仅绘制圆点</p>' +
      pinBox +
      swimLegendHtml +
    '</section>'
  }

  function renderTreatment(prof, sub) {
    if (sub === 'pheo_preop') {
      var pre = filterPublicRecords(prof.followups).filter(function (f) { return f.eventKind === 'procedure' || f.eventKind === 'pheo_screen' })
      var checked = pre.filter(function (f) { return f.mnNmnCheckedOn }).length
      return '<section class="card">' +
        '<div class="card-head"><div><h2>手术/麻醉/有创操作/碘造影前 MN·NMN 核对与 α 阻滞顺序（红线 1）</h2><p>仅登记核对日期与医嘱原话，不判断是否存在嗜铬细胞瘤、不生成用药建议</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-followup">＋ 记一条术前核对/随访</button></div>' +
        '<div class="redline-banner"><div><strong>术前先查 MN·NMN · α 阻滞优先 · 禁 β 先行</strong><p>' + esc(REDLINE1) + '</p></div>' +
        '<div><strong>已登记术前 MN·NMN 核对 ' + checked + ' 条</strong><p>空白表示记录状态未登记，不代表无需核对；阳性或不清楚时先停下，问医生或内分泌科。</p></div></div>' +
        '<ul class="list">' + (pre.map(function (f) {
          return '<li><div><strong>' + esc(f.followupDate) + ' · ' + esc(f.siteOrRegion || '') + '</strong> ' +
            (f.mnNmnCheckedOn ? '<span class="tag ok">MN·NMN 已核对 ' + esc(f.mnNmnCheckedOn) + '</span>' : '<span class="tag">未登记核对日期</span>') +
            (f.contrastNote ? ' <span class="tag">' + esc(f.contrastNote) + '</span>' : '') +
            '<p class="item-body">' + esc(f.verbatimText || '') + '</p>' +
            (f.alphaBlockNote ? '<p class="item-body"><b>α/β 阻滞顺序医嘱原话：</b>' + esc(f.alphaBlockNote) + '</p>' : '') +
            '<small>' + esc(f.org || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无术前核对或嗜铬细胞瘤筛查记录</li>') + '</ul>' +
      '</section>'
    }

    var trs = prof.treatments || []
    return '<section class="card">' +
      '<div class="card-head"><div><h2>4 条核心治疗与监测泳道（同步展示于一图秀顶部）</h2><p>肾肿瘤监测与保肾、贝组替凡靶向治疗、嗜铬细胞瘤 α 阻滞与手术、CNS 血管母细胞瘤监测与切除</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-treatment">＋ 记录新治疗泳道</button></div>' +
      '<div class="redline-banner"><div><strong>红线 1 · 术前先查 MN·NMN，α 阻滞优先、禁 β 先行</strong><p>' + esc(REDLINE1) + '</p></div>' +
      '<div><strong>红线 2 · 3 cm 核对与贝组替凡</strong><p>' + esc(REDLINE2_RENAL) + ' ' + esc(REDLINE2_BELZ) + '</p></div></div>' +
      '<ul class="list">' + (trs.map(function (t) {
        return '<li><div><strong><span class="dot" style="background:' + swimColor(t.courseKind) + ';display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;"></span>' + esc(t.title) + '</strong> <span class="tag">' + esc(t.statusText || '记录中') + '</span>' +
          '<p class="item-body">' + esc(t.regimenText || '') + '</p>' +
          '<small>' + esc(t.startDate || '') + (t.endDate ? ' 至 ' + t.endDate : ' 至今') + ' · ' + esc(courseKindLabel(t.courseKind)) + (t.safetyNote ? ' · ' + t.safetyNote : '') + (t.org ? ' · ' + t.org : '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无治疗记录</li>') + '</ul>' +
    '</section>'
  }

  function renderCare(prof, sub) {
    var fups = filterPublicRecords(prof.followups)
    if (sub === 'family_safety') {
      var fam = fups.filter(function (f) { return f.eventKind === 'family_screening' })
      var safety = fups.filter(function (f) { return f.eventKind === 'belzutifan_safety' })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>家族筛查三态矩阵（不计算遗传概率）</h2><p>仅记录亲属「已评估 / 未评估 / 不清楚」状态与机构原话</p></div></div>' +
        '<ul class="list">' + (fam.map(function (f) {
          var cls = f.familyAssessed === '已评估' ? 'ok' : (f.familyAssessed === '未评估' ? 'warn' : '')
          return '<li><div><strong>' + esc(f.siteOrRegion || '亲属') + '</strong> <span class="tag ' + cls + '">' + esc(f.familyAssessed || '不清楚') + '</span>' +
            '<p class="item-body">' + esc(f.verbatimText || '') + '</p><small>' + esc(f.followupDate || '') + (f.org ? ' · ' + f.org : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无家族筛查记录</li>') + '</ul>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head"><div><h2>贝组替凡安全登记（红线 2）</h2><p>孕检日期、避孕方式与洗脱期原话、Hb 与 SpO₂ 监测；孕期绝对禁忌，不生成用药建议</p></div></div>' +
        '<div class="redline-banner"><div><strong>贝组替凡孕期禁忌与双重避孕</strong><p>' + esc(REDLINE2_BELZ) + '</p></div></div>' +
        '<ul class="list">' + (safety.map(function (m) {
          return '<li><div><strong>' + esc(m.followupDate) + ' · ' + esc(m.siteOrRegion || '') + '</strong>' +
            (m.pregnancyTestDate ? ' <span class="tag ok">孕检 ' + esc(m.pregnancyTestDate) + '</span>' : '') +
            '<p class="item-body">' + esc(m.verbatimText || '') + '</p>' +
            (m.washoutNote ? '<p class="item-body"><b>避孕与洗脱期：</b>' + esc(m.washoutNote) + '</p>' : '') +
            (m.spo2Text ? '<p class="item-body"><b>SpO₂/呼吸：</b>' + esc(m.spo2Text) + '</p>' : '') +
            '<small>' + esc(m.org || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无贝组替凡安全登记（未启用时为空，不代表无需核对）</li>') + '</ul>' +
      '</section>'
    }

    var thisYear = String(data().TODAY || '2026-11-28').slice(0, 4)
    var rowsHtml = ORGAN_MATRIX.map(function (o) {
      var recs = fups.filter(function (f) { return f.eventKind === o.kind }).sort(function (a, b) { return String(a.followupDate).localeCompare(String(b.followupDate)) })
      var last = recs.length ? recs[recs.length - 1] : null
      var doneThisYear = recs.some(function (f) { return String(f.followupDate || '').slice(0, 4) === thisYear })
      return '<tr><td><b>' + esc(o.label) + '</b></td><td>' + esc(o.exam) + '</td>' +
        '<td>' + (last ? esc(last.followupDate) : '—') + '</td>' +
        '<td>' + (doneThisYear ? '<span class="tag ok">本年度已登记</span>' : '<span class="tag warn">本年度未见记录</span>') + '</td>' +
        '<td>' + esc(last ? (last.verbatimText || '') : '未登记记录（不代表没有检查或无需检查）') + '</td></tr>'
    }).join('')
    return '<section class="card">' +
      '<div class="card-head"><div><h2>多器官年度筛查矩阵（仅回显登记状态）</h2><p>起始年龄与频率以所用指南版本原文为准；影像模态与 CT 暴露逐次登记，儿童与育龄期优先 MRI/超声</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-followup">＋ 记一条筛查/随访</button></div>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>器官/病变</th><th>筛查项目</th><th>最近登记</th><th>本年度</th><th>最近一次原文</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
    '</section>'
  }

  function renderTrials(prof, sub) {
    if (sub === 'saved') {
      var saved = prof.savedTrials || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>已收藏待问临床试验（' + saved.length + ' 项）</h2><p>登记状态一律未核实，仅供门诊与主诊医生讨论</p></div></div>' +
        '<ul class="list">' + (saved.map(function (s) {
          return '<li><div><strong>' + esc(s.nctId) + '</strong> <span class="tag ok">' + esc(s.tierLabel) + '</span><small>' + esc(s.statusNote || '登记状态，未核实') + ' · 命中 ' + esc(s.matchedCount) + '/' + esc(s.checkedCount) + '（待确认 ' + esc(s.unknownCount) + '）</small></div></li>'
        }).join('') || '<li class="muted">暂无已收藏试验</li>') + '</ul>' +
      '</section>'
    }

    var TM = window.TrialMatch
    var records = state.trialRecords || data().TRIAL_STUDIES || []
    var kw = (state.trialPrefs.keyword || '').trim().toLowerCase()
    var filtered = records.filter(function (r) {
      if (!kw) return true
      return JSON.stringify(r).toLowerCase().indexOf(kw) >= 0
    })

    var cardsHtml = filtered.map(function (r) {
      var sc = TM ? TM.matchTrial(r, state.trialPrefs) : { pct: null, tier: '需补充信息', evidence: [], matchedCount: 0, checkedCount: 0, statusNote: '' }
      var scoreText = sc.pct == null ? '待补' : (sc.pct + '%')
      var tierCls = sc.pct >= 75 ? 'ok' : (sc.pct === 0 ? 'warn' : '')
      var evHtml = (sc.evidence || []).map(function (it) {
        return '<li><b>' + esc(it.state) + '</b> <span>' + esc(it.label) + '</span><small>' + esc(it.got) + '</small></li>'
      }).join('')
      return '<div class="trial-card">' +
        '<div class="tc-main">' +
          '<div class="tc-head"><h3>' + esc(r.title || r.fullTitle) + '</h3><span class="tag">' + esc(r.nctId) + '</span>' + (r.hasChinaSite ? '<span class="tag ok">含中国/港澳台中心</span>' : '') + '</div>' +
          '<p class="tc-meta">' + esc(r.phase || '未注明分期') + ' · ' + esc(r.rawStudyType || '') + ' · 登记状态未核实（快照 ' + esc(r.snapshotDate || '2026-11-28') + '）</p>' +
          '<p class="tc-sub">适应症：' + esc((r.conditions || []).join(' / ') || '—') + '</p>' +
          '<ul class="tc-ev">' + evHtml + '</ul>' +
          '<div class="tc-foot"><span>' + esc(sc.statusNote) + '</span><a class="btn-mini" href="' + esc(r.url || '#') + '" target="_blank" rel="noopener noreferrer">官方登记页 ↗</a></div>' +
        '</div>' +
        '<div class="tc-score ' + tierCls + '"><small>登记字段符合度（不是入组资格）</small><strong>' + esc(scoreText) + '</strong><span>' + esc(sc.tier) + '</span><em>' + esc(sc.matchedCount) + ' / ' + esc(sc.checkedCount) + ' 项对得上</em></div>' +
      '</div>'
    }).join('')

    return '<section class="card">' +
      '<div class="card-head"><div><h2>VHL 综合征临床试验粗筛对照（快照共 ' + (state.trialSnapshotTotal || records.length) + ' 项）</h2><p>仅对照客观快照字段；健康志愿者/预防性疫苗试验一律硬排除（pct: 0, 硬性条件不满足）；所有登记状态标注「未核实」</p></div></div>' +
      '<div class="toolbar wrap">' +
        '<select id="trial-type" aria-label="研究类型">' +
          '<option value="all"' + (state.trialPrefs.type === 'all' ? ' selected' : '') + '>全部类型</option>' +
          '<option value="interventional"' + (state.trialPrefs.type === 'interventional' ? ' selected' : '') + '>干预性研究</option>' +
          '<option value="observational"' + (state.trialPrefs.type === 'observational' ? ' selected' : '') + '>观察性研究</option>' +
        '</select>' +
        '<select id="trial-region" aria-label="地区偏好">' +
          '<option value="all"' + (state.trialPrefs.region === 'all' ? ' selected' : '') + '>全部地区</option>' +
          '<option value="china"' + (state.trialPrefs.region === 'china' ? ' selected' : '') + '>优先中国/港澳台中心</option>' +
        '</select>' +
        '<select id="trial-phase" aria-label="临床阶段">' +
          '<option value="all"' + (state.trialPrefs.phase === 'all' ? ' selected' : '') + '>全部阶段</option>' +
          '<option value="targeted"' + (state.trialPrefs.phase === 'targeted' ? ' selected' : '') + '>贝组替凡 / HIF-2α 靶向治疗</option>' +
          '<option value="surveillance"' + (state.trialPrefs.phase === 'surveillance' ? ' selected' : '') + '>自然病程 / 筛查与影像随访</option>' +
        '</select>' +
        '<input type="search" id="trial-kw" placeholder="筛选词（如 VHL / Belzutifan / hemangioblastoma / RCC）" value="' + esc(state.trialPrefs.keyword) + '">' +
      '</div>' +
      '<div class="trial-list">' + (cardsHtml || '<p class="muted">未检索到匹配快照，或正在从本机快照加载…</p>') + '</div>' +
    '</section>'
  }

  function renderRecords(prof, sub) {
    if (sub === 'meds') {
      var meds = filterPublicRecords(prof.meds)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>在用与近期药物（原医嘱照录）</h2><p>记录起始日期、频次与避孕洗脱期/监测备注</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-med">＋ 记录用药</button></div>' +
        '<ul class="list">' + (meds.map(function (m) {
          return '<li><div><strong>' + esc(m.name) + '</strong><p class="item-body">' + esc(m.schedule || '') + '</p><small>起始 ' + esc(m.since || '—') + (m.note ? ' · ' + esc(m.note) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无用药记录</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'hospitals') {
      var hosps = prof.hospitals || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>就诊医院与多学科团队（MDT）</h2><p>泌尿外科、内分泌科、神经外科、眼科与遗传咨询门诊联系人</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-hospital">＋ 登记医院</button></div>' +
        '<ul class="list">' + (hosps.map(function (h) {
          return '<li><div><strong>' + esc(h.name) + '</strong><p class="item-body">' + esc(h.dept || '—') + '</p><small>' + esc(h.contact || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无医院记录</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'import') {
      var candHtml = (state.lastImportCandidates || []).map(function (c) {
        return '<li><div><strong>' + esc(c.sourceText || c.metricCode) + '</strong><small>日期：' + esc(c.occurredAt || '未识别') + ' · 通道：' + esc(c.channel || 'local') + '</small></div>' +
          '<button type="button" class="btn-mini" data-action="verify-candidate" data-cid="' + esc(c.candidateId) + '">核对入库</button></li>'
      }).join('')
      return '<section class="card">' +
        '<div class="card-head"><div><h2>本机检验单文本抽取（MinerU 候选队列）</h2><p>支持粘贴血浆 MN/NMN、Hb、eGFR、血压及肾肿瘤/血管母细胞瘤径文本，抽取后进入待核对队列（in_use=0）</p></div></div>' +
        '<textarea id="local-extract-text" rows="5" placeholder="示例：\n2026-11-28\n血浆MN: 0.29 nmol/L\nNMN: 0.92 nmol/L\n血红蛋白: 118 g/L\neGFR: 86 mL/min"></textarea>' +
        '<div class="toolbar"><button type="button" class="btn-primary" data-action="run-local-extract">执行本机抽取</button></div>' +
        '<ul class="list">' + (candHtml || '<li class="muted">尚未产生待核对候选</li>') + '</ul>' +
      '</section>'
    }

    var reports = filterPublicRecords(prof.reports)
    var docs = filterPublicRecords(prof.docs)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>基因/MRI/眼底/生化报告与原始档案登记</h2><p>原始文件与核对事实分表存放，避免信息混淆</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-doc">＋ 登记原件</button></div>' +
      '<ul class="list">' + (reports.map(function (r) {
        return '<li><div><strong>' + esc(r.title) + '</strong> <span class="tag">' + esc(r.sourceState || '原件已登记') + '</span><p class="item-body">' + esc(r.keyFinding || '') + '</p><small>' + esc(r.reportedOn || '') + ' · ' + esc(r.kind || '') + '</small></div></li>'
      }).join('') || '') +
      (docs.map(function (d) {
        return '<li><div><strong>' + esc(d.name) + '</strong> <span class="tag ok">' + esc(d.state || '已登记') + '</span><small>' + esc(d.docDate || '') + ' · ' + esc(d.docType || '') + '</small></div></li>'
      }).join('') || '') + '</ul>' +
    '</section>'
  }

  function renderVisits(prof, sub) {
    if (sub === 'feelings') {
      var feels = prof.feelings || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>私密感受记录（三出口严格隔离）</h2><p>默认 is_private=1：绝不进入看板公开摘要、门诊复诊导出与 AI 对话上下文</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-feeling">＋ 记一条私密感受</button></div>' +
        '<ul class="list">' + (feels.map(function (f) {
          return '<li><div><strong>' + esc(f.topic || '私密自述') + '</strong> <span class="tag warn">私密隔离</span><p class="item-body">' + esc(f.body) + '</p><small>' + esc(f.notedOn || '') + ' · ' + esc(f.author || '患者') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无私密感受记录</li>') + '</ul>' +
      '</section>'
    }

    var prep = filterPublicRecords(prof.visitPrep)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>门诊/多学科复诊问题清单（可一键送到 AI 整理）</h2><p>仅包含公开记录与勾选导出条目，绝不含私密感受</p></div>' +
      '<div class="toolbar"><button type="button" class="btn-ghost" data-action="send-ai-summary">送到 AI 整理</button><button type="button" class="btn-primary" data-action="add-visit-prep">＋ 新增待问问题</button></div></div>' +
      '<ul class="list">' + (prep.map(function (v) {
        return '<li><div><span class="tag">' + esc(v.sourceRef || v.kind) + '</span> <strong>' + esc(v.content) + '</strong><small>' + esc(v.addedOn || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无待问问题</li>') + '</ul>' +
    '</section>'
  }

  function openFormDialog(title, fieldsHtml, onSubmit) {
    var dlg = $('#dialog'), body = $('#dialog-body'), titleEl = $('#dialog-title'), form = $('#dialog-form')
    if (!dlg || !body || !titleEl || !form) return
    titleEl.textContent = title
    body.innerHTML = fieldsHtml
    form.onsubmit = function (ev) {
      ev.preventDefault()
      onSubmit(new FormData(form))
      dlg.close()
    }
    dlg.showModal()
  }

  function apiPost(path, payload) {
    var base = window.VHL_API_BASE || ''
    return fetch(base + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json() })
  }

  function refreshFromServer(fallbackFn) {
    if (!window.VHL_LIVE_API) { fallbackFn(); render(); return }
    var base = window.VHL_API_BASE || ''
    fetch(base + '/api/bootstrap').then(function (r) { return r.json() }).then(function (b) {
      if (b && Array.isArray(b.profiles)) {
        window.DEMO_DATA.profiles = b.profiles
        render()
      }
    }).catch(function () { fallbackFn(); render() })
  }

  function handleAction(action, el) {
    var prof = currentProfile()
    if (action === 'go-page') {
      state.page = el.getAttribute('data-to') || 'dashboard'
      render()
    } else if (action === 'send-ai-summary') {
      postAgentDraft(buildPublicSummaryDraft(prof))
    } else if (action === 'create-subject') {
      openFormDialog('新建 VHL 综合征随访档案',
        '<label>姓名/称呼<input name="name" required placeholder="例如：周女士"></label>' +
        '<label>年龄（岁）<input name="ageYears" type="number" min="0" max="120"></label>' +
        '<label>档案标签<input name="tag" placeholder="例如：VHL 2A 型表型 · 年度筛查"></label>' +
        '<label>VHL 基因变异与表型分型<input name="geneVariantText" placeholder="例如：VHL 杂合错义变异 / 2A 型表型登记"></label>',
        function (fd) {
          var payload = {
            name: fd.get('name'),
            ageYears: fd.get('ageYears') ? Number(fd.get('ageYears')) : null,
            tag: fd.get('tag') || '新建 VHL 综合征随访档案',
            geneVariantText: fd.get('geneVariantText') || ''
          }
          if (window.VHL_LIVE_API) {
            apiPost('/api/subjects', payload).then(function (res) {
              if (res && res.ok) { state.profileId = res.profileKey; refreshFromServer(function () {}) ; showToast('档案已创建') }
            })
          } else {
            var k = 'vhl-' + Date.now().toString(36)
            data().profiles.push({
              id: k, name: payload.name, ageYears: payload.ageYears, tag: payload.tag,
              headline: payload.name + ' 的本机 VHL 综合征随访档案', geneVariantText: payload.geneVariantText,
              anchorDate: data().TODAY, dashKeys: ['max_renal_tumor_mm', 'cns_hb_max_mm', 'plasma_nmn', 'hb'],
              followups: [], treatments: [], labs: [], meds: [], visitPrep: [], feelings: [], reports: [], docs: [], hospitals: [], savedTrials: []
            })
            state.profileId = k
            render()
            showToast('档案已创建（演示态）')
          }
        })
    } else if (action === 'add-lab') {
      var opts = metricDefs().map(function (d) { return '<option value="' + esc(d.key) + '">' + esc(d.title) + ' (' + esc(d.unit) + ')</option>' }).join('')
      openFormDialog('记录化验与病灶指标',
        '<label>指标<select name="metricKey">' + opts + '</select></label>' +
        '<label>数值<input name="value" type="number" step="0.01" required></label>' +
        '<label>日期<input name="date" type="date" value="' + esc(data().TODAY) + '"></label>' +
        '<label>机构/来源<input name="org" value="患者自录"></label>',
        function (fd) {
          var rec = { metricKey: fd.get('metricKey'), value: Number(fd.get('value')), date: fd.get('date'), org: fd.get('org') }
          if (window.VHL_LIVE_API) {
            apiPost('/api/records', { kind: 'lab', profileKey: prof.id, payload: rec }).then(function () { refreshFromServer(function () {}); showToast('指标已保存') })
          } else {
            prof.labs = prof.labs || []; prof.labs.push(rec); render(); showToast('指标已保存')
          }
        })
    } else if (action === 'add-followup') {
      openFormDialog('记录多器官筛查/术前核对/安全随访',
        '<label>类型<select name="eventKind"><option value="renal_imaging">肾影像（腹部 MRI/超声）</option><option value="cns_mri">脑脊髓 MRI</option><option value="retina">视网膜/眼底</option><option value="pheo_screen">嗜铬细胞瘤筛查（MN·NMN）</option><option value="pancreas_imaging">胰腺影像</option><option value="ear_hearing">听力/内耳</option><option value="procedure">手术/麻醉/有创操作前核对</option><option value="belzutifan_safety">贝组替凡安全登记</option></select></label>' +
        '<label>部位/区域<input name="siteOrRegion" required placeholder="例如：左肾 / 小脑 / 右眼周边视网膜"></label>' +
        '<label>日期<input name="followupDate" type="date" value="' + esc(data().TODAY) + '"></label>' +
        '<label>检查/方式<input name="imagingModality" value="腹部MRI / 脑脊髓MRI"></label>' +
        '<label>原话/报告原文<textarea name="verbatimText" rows="2" required></textarea></label>',
        function (fd) {
          var rec = {
            eventKind: fd.get('eventKind'),
            siteOrRegion: fd.get('siteOrRegion'),
            followupDate: fd.get('followupDate'),
            imagingModality: fd.get('imagingModality'),
            lesionState: null,
            ionizingRadiation: false,
            verbatimText: fd.get('verbatimText')
          }
          if (window.VHL_LIVE_API) {
            apiPost('/api/records', { kind: 'followup', profileKey: prof.id, payload: rec }).then(function () { refreshFromServer(function () {}); showToast('随访记录已保存') })
          } else {
            prof.followups = prof.followups || []; prof.followups.push(rec); render(); showToast('随访记录已保存')
          }
        })
    } else if (action === 'add-treatment') {
      openFormDialog('记录治疗或监测泳道事件',
        '<label>泳道类型<select name="courseKind"><option value="renal_surveillance_nephron_sparing">肾肿瘤监测 / 保肾手术或消融</option><option value="belzutifan">贝组替凡靶向治疗</option><option value="pheo_alpha_block_surgery">嗜铬细胞瘤 α 阻滞与手术</option><option value="cns_hb_monitor_resection">CNS 血管母细胞瘤监测 / 切除</option></select></label>' +
        '<label>简短标签（用于泳道）<input name="title" required placeholder="例如：左肾射频消融"></label>' +
        '<label>完整方案原话<input name="regimenText" placeholder="方式与注意事项"></label>' +
        '<label>开始日期<input name="startDate" type="date" value="' + esc(data().TODAY) + '"></label>',
        function (fd) {
          var rec = { courseKind: fd.get('courseKind'), title: fd.get('title'), regimenText: fd.get('regimenText'), startDate: fd.get('startDate'), statusText: '进行中' }
          if (window.VHL_LIVE_API) {
            apiPost('/api/records', { kind: 'treatment', profileKey: prof.id, payload: rec }).then(function () { refreshFromServer(function () {}); showToast('治疗事件已保存') })
          } else {
            prof.treatments = prof.treatments || []; prof.treatments.push(rec); render(); showToast('治疗事件已保存')
          }
        })
    } else if (action === 'add-med') {
      openFormDialog('记录在用药物',
        '<label>药物名称<input name="name" required></label><label>医嘱用法<input name="schedule"></label>',
        function (fd) {
          var rec = { name: fd.get('name'), schedule: fd.get('schedule'), since: data().TODAY }
          if (window.VHL_LIVE_API) {
            apiPost('/api/records', { kind: 'med', profileKey: prof.id, payload: rec }).then(function () { refreshFromServer(function () {}); showToast('用药已保存') })
          } else { prof.meds = prof.meds || []; prof.meds.push(rec); render() }
        })
    } else if (action === 'add-hospital') {
      openFormDialog('登记就诊医院',
        '<label>医院名称<input name="name" required></label><label>科室<input name="dept"></label><label>联系方式<input name="contact"></label>',
        function (fd) {
          var rec = { name: fd.get('name'), dept: fd.get('dept'), contact: fd.get('contact') }
          if (window.VHL_LIVE_API) {
            apiPost('/api/hospitals', { profileKey: prof.id, name: rec.name, dept: rec.dept, contact: rec.contact }).then(function () { refreshFromServer(function () {}); showToast('医院已保存') })
          } else { prof.hospitals = prof.hospitals || []; prof.hospitals.push(rec); render() }
        })
    } else if (action === 'add-doc') {
      openFormDialog('登记报告原件',
        '<label>资料名称<input name="name" required></label><label>类型<input name="docType" value="基因/影像/眼底/生化原件"></label>',
        function (fd) {
          var rec = { name: fd.get('name'), docType: fd.get('docType'), docDate: data().TODAY, state: '已登记' }
          if (window.VHL_LIVE_API) {
            apiPost('/api/records', { kind: 'doc', profileKey: prof.id, payload: rec }).then(function () { refreshFromServer(function () {}); showToast('原件已登记') })
          } else { prof.docs = prof.docs || []; prof.docs.push(rec); render() }
        })
    } else if (action === 'add-visit-prep') {
      openFormDialog('新增门诊待问问题',
        '<label>问题内容<textarea name="content" rows="3" required></textarea></label><label>来源标签<input name="sourceRef" value="复诊沟通"></label>',
        function (fd) {
          var rec = { kind: 'question', content: fd.get('content'), sourceRef: fd.get('sourceRef'), addedOn: data().TODAY, selectedForExport: true }
          if (window.VHL_LIVE_API) {
            apiPost('/api/records', { kind: 'visit_prep', profileKey: prof.id, payload: rec }).then(function () { refreshFromServer(function () {}); showToast('问题已保存') })
          } else { prof.visitPrep = prof.visitPrep || []; prof.visitPrep.push(rec); render() }
        })
    } else if (action === 'add-feeling') {
      openFormDialog('记一条私密感受（三出口隔离）',
        '<label>主题<input name="topic" placeholder="例如：年度筛查焦虑"></label><label>内容<textarea name="body" rows="3" required></textarea></label>',
        function (fd) {
          var rec = { kind: 'feel', topic: fd.get('topic'), body: fd.get('body'), notedOn: data().TODAY, author: '患者自述', private: true }
          if (window.VHL_LIVE_API) {
            apiPost('/api/records', { kind: 'feeling', profileKey: prof.id, payload: rec }).then(function () { refreshFromServer(function () {}); showToast('私密感受已保存') })
          } else { prof.feelings = prof.feelings || []; prof.feelings.push(rec); render() }
        })
    } else if (action === 'run-local-extract') {
      var ta = $('#local-extract-text')
      var txt = ta ? ta.value : ''
      if (!txt.trim()) { showToast('请先粘贴化验单文本'); return }
      if (window.VHL_LIVE_API) {
        apiPost('/api/mineru/import', { profileKey: prof.id, files: [{ name: 'paste.txt', size: txt.length }] })
          .then(function (imp) {
            return apiPost('/api/mineru/extract-local', { batchRowId: imp.batchRowId, name: 'paste.txt', text: txt })
          }).then(function (ext) {
            state.lastImportCandidates = ext.candidates || []
            render()
            showToast(ext.note || '抽取完成')
          })
      } else {
        showToast('原型演示态未连接本机 SQLite，请启动服务端后执行抽取入库')
      }
    } else if (action === 'verify-candidate') {
      var cid = Number(el.getAttribute('data-cid'))
      if (window.VHL_LIVE_API && cid) {
        apiPost('/api/mineru/verify', { profileKey: prof.id, acceptIds: [cid] }).then(function (res) {
          state.lastImportCandidates = state.lastImportCandidates.filter(function (c) { return c.candidateId !== cid })
          refreshFromServer(function () {})
          showToast(res.note || '已核对入库')
        })
      }
    }
  }

  function render() {
    var ps = data().profiles || []
    var prof = currentProfile()
    var sel = $('#profile-select')
    if (sel) {
      sel.innerHTML = ps.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === prof.id ? ' selected' : '') + '>' + esc(p.name) + (p.ageYears ? '（' + p.ageYears + '岁）' : '') + '</option>'
      }).join('')
    }
    var meta = $('#profile-meta')
    if (meta) meta.textContent = prof.tag || ''

    var verEl = $('#app-version'), buildEl = $('#app-build'), chipEl = $('#ver-chip')
    if (verEl) verEl.textContent = APP_INFO.version
    if (buildEl) buildEl.textContent = APP_INFO.build
    if (chipEl) chipEl.textContent = APP_INFO.version

    var nav = $('#nav')
    if (nav) {
      nav.innerHTML = NAV_ITEMS.map(function (it) {
        return '<button type="button" class="nav-item' + (state.page === it.key ? ' active' : '') + '" data-nav="' + it.key + '">' +
          '<strong>' + esc(it.label) + '</strong><span>' + esc(it.sub) + '</span></button>'
      }).join('')
    }

    var curNav = NAV_ITEMS.filter(function (n) { return n.key === state.page })[0] || NAV_ITEMS[0]
    var pt = $('#page-title'), psEl = $('#page-sub')
    if (pt) pt.textContent = curNav.label
    if (psEl) psEl.textContent = curNav.sub

    var curSub = state.sub[curNav.key] || curNav.subs[0].key
    var subtabs = $('#subtabs')
    if (subtabs) {
      subtabs.innerHTML = curNav.subs.map(function (s) {
        return '<button type="button" role="tab" class="subtab' + (curSub === s.key ? ' active' : '') + '" aria-selected="' + (curSub === s.key ? 'true' : 'false') + '" data-sub="' + s.key + '">' + esc(s.label) + '</button>'
      }).join('')
    }

    var main = $('#main')
    if (main) {
      if (state.page === 'dashboard') main.innerHTML = renderDashboard(prof, curSub)
      else if (state.page === 'metrics') main.innerHTML = renderMetrics(prof, curSub)
      else if (state.page === 'timeline') main.innerHTML = renderTimeline(prof, curSub)
      else if (state.page === 'treatment') main.innerHTML = renderTreatment(prof, curSub)
      else if (state.page === 'care') main.innerHTML = renderCare(prof, curSub)
      else if (state.page === 'trials') main.innerHTML = renderTrials(prof, curSub)
      else if (state.page === 'records') main.innerHTML = renderRecords(prof, curSub)
      else if (state.page === 'visits') main.innerHTML = renderVisits(prof, curSub)
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (ev) {
      var navBtn = ev.target.closest('[data-nav]')
      if (navBtn) { state.page = navBtn.getAttribute('data-nav'); render(); return }

      var subBtn = ev.target.closest('[data-sub]')
      if (subBtn) { state.sub[state.page] = subBtn.getAttribute('data-sub'); render(); return }

      var flipCard = ev.target.closest('[data-flip]')
      if (flipCard) {
        var k = flipCard.getAttribute('data-flip')
        state.flipped[k] = !state.flipped[k]
        flipCard.classList.toggle('flipped', state.flipped[k])
        return
      }

      var dot = ev.target.closest('[data-pin-metric]')
      if (dot) {
        var mk = dot.getAttribute('data-pin-metric'), idx = Number(dot.getAttribute('data-pin-idx'))
        var def = defOf(mk), rows = labsFor(currentProfile(), mk, state.range)
        if (def && rows[idx]) {
          state.pinnedPoint = { title: shortTitleOf(def), date: rows[idx].date, value: fmtNum(rows[idx].value, def.decimals), unit: def.unit, org: rows[idx].org }
          render()
        }
        return
      }

      var actBtn = ev.target.closest('[data-action]')
      if (actBtn) { handleAction(actBtn.getAttribute('data-action'), actBtn); return }
    })

    document.addEventListener('change', function (ev) {
      var t = ev.target
      if (t.id === 'profile-select') {
        state.profileId = t.value
        var prof = currentProfile()
        state.sel = (prof.dashKeys && prof.dashKeys.length) ? prof.dashKeys.slice() : ['max_renal_tumor_mm', 'cns_hb_max_mm', 'plasma_nmn', 'retina_tx_count']
        state.pinnedPoint = null
        render()
      } else if (t.id === 'chart-range') {
        state.range = t.value; render()
      } else if (t.id === 'toggle-episodes') {
        state.showEpisodes = t.checked; render()
      } else if (t.hasAttribute('data-pick-metric')) {
        var k = t.getAttribute('data-pick-metric')
        var idx = state.sel.indexOf(k)
        if (t.checked && idx < 0) state.sel.push(k)
        if (!t.checked && idx >= 0) state.sel.splice(idx, 1)
        render()
      } else if (t.id === 'trial-type') { state.trialPrefs.type = t.value; render()
      } else if (t.id === 'trial-region') { state.trialPrefs.region = t.value; render()
      } else if (t.id === 'trial-phase') { state.trialPrefs.phase = t.value; render() }
    })

    document.addEventListener('input', function (ev) {
      if (ev.target.id === 'trial-kw') { state.trialPrefs.keyword = ev.target.value; render() }
    })

    if ($('#btn-theme')) $('#btn-theme').onclick = function () {
      state.themeIdx = (state.themeIdx + 1) % THEMES.length
      document.documentElement.setAttribute('data-theme', THEMES[state.themeIdx])
    }
    if ($('#btn-font')) $('#btn-font').onclick = function () {
      state.largeFont = !state.largeFont
      document.body.classList.toggle('large', state.largeFont)
    }
    if ($('#btn-menu')) $('#btn-menu').onclick = function () {
      var sb = $('#sidebar'); if (sb) sb.classList.toggle('open')
    }
    if ($('#agent-toggle')) $('#agent-toggle').onclick = function () {
      var p = $('#agent-pane'); if (p) p.classList.toggle('collapsed')
    }
    if ($('#btn-agent-close')) $('#btn-agent-close').onclick = function () {
      var p = $('#agent-pane'); if (p) p.classList.add('collapsed')
    }
    if ($('#btn-agent-send')) $('#btn-agent-send').onclick = function () {
      var inp = $('#agent-input'), body = $('#agent-body')
      if (!inp || !body || !inp.value.trim()) return
      var txt = inp.value.trim()
      body.innerHTML += '<div class="agent-msg user">' + esc(txt) + '</div>' +
        '<div class="agent-msg bot">（演示模式）已收到脱敏复诊草稿；在 DSH Desktop 宿主态中，右侧将直接承接原生 AI 对话引擎。</div>'
      inp.value = ''
      body.scrollTop = body.scrollHeight
    }
    if ($('#dialog-close')) $('#dialog-close').onclick = function () { $('#dialog').close() }
    if ($('#dialog-cancel')) $('#dialog-cancel').onclick = function () { $('#dialog').close() }
  }

  window.VHL_APP = {
    info: APP_INFO,
    state: state,
    render: render
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents()
    render()
  })
})()


/* ── 开发版/宿主态数据源（scripts/migrate-public.mjs 注入点；原型无此块）── */
;(function () {
  var apiBase = "__API_BASE__"
  if (location.protocol === 'file:') return
  if (window.parent !== window) {
    var dieIds = ['agent-pane', 'agent-splitter', 'agent-toggle']
    for (var i = 0; i < dieIds.length; i++) {
      var dead = document.getElementById(dieIds[i])
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  window.VHL_API_BASE = apiBase
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.VHL_LIVE_API = true
    window.DEMO_DATA.TODAY = b.TODAY
    window.DEMO_DATA.profiles = b.profiles
    if (Array.isArray(b.METRIC_DEFS) && b.METRIC_DEFS.length) window.DEMO_DATA.METRIC_DEFS = b.METRIC_DEFS
    if (Array.isArray(b.METRIC_GROUPS) && b.METRIC_GROUPS.length) window.DEMO_DATA.METRIC_GROUPS = b.METRIC_GROUPS
    var app = window.VHL_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.render()
    }
  }).catch(function (e) {
    console.warn('[vhlpal] bootstrap 不可用，继续使用演示数据：', String((e && e.message) || e))
  })
  fetch(apiBase + '/api/trials').then(function (r) {
    return r.ok ? r.json() : null
  }).then(function (t) {
    if (t && Array.isArray(t.records) && t.records.length && window.VHL_APP) {
      window.VHL_APP.state.trialRecords = t.records
      if (t.total) window.VHL_APP.state.trialSnapshotTotal = t.total
      if (window.VHL_APP.state.page === 'trials') window.VHL_APP.render()
    }
  }).catch(function () {})
})()