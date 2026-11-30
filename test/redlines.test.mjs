import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const read = (rel) => readFileSync(new URL('../' + rel, import.meta.url), 'utf8')
const app = read('prototypes/v0.1/app.js')
const html = read('prototypes/v0.1/index.html')
const css = read('prototypes/v0.1/style.css')
const client = read('src/client.js')

function demo() {
  const sandbox = { window: {} }
  sandbox.globalThis = sandbox.window
  runInNewContext(read('prototypes/v0.1/demo-data.js'), sandbox)
  return JSON.parse(JSON.stringify(sandbox.window.DEMO_DATA))
}

test('红线 1：术前先查 MN·NMN、α 阻滞优先、禁 β 先行 在横幅/指标卡/治疗折叠卡/AI 草稿/AI 面板五处出现', () => {
  assert.match(app, /var REDLINE1 = '[^']*术前先查 MN·NMN[^']*α 阻滞优先[^']*禁 β 先行/)
  assert.match(app, /plasma_mn: '红线 1：术前先查 MN·NMN'/)
  assert.match(app, /plasma_nmn: '红线 1：α 阻滞优先，禁 β 先行'/)
  assert.match(app, /function renderTreatment[\s\S]*REDLINE1/, '治疗折叠卡展示红线 1')
  assert.match(app, /buildPublicSummaryDraft[\s\S]*α 阻滞优先、禁 β 先行/, 'AI 草稿含红线 1')
  assert.match(html, /α 阻滞优先，禁 β 先行/, 'AI 面板快捷提示含红线 1')
  const seed = demo()
  const visit = seed.profiles.flatMap((p) => p.visitPrep).map((v) => v.content).join('\n')
  assert.match(visit, /先查血浆 MN\/NMN|先复查血浆 MN\/NMN/)
  assert.match(visit, /α 阻滞优先/)
})

test('红线 2：3 cm 核对、贝组替凡孕期禁忌与双重避孕、贫血/低氧监测、神经症状急诊 全部显性', () => {
  assert.match(app, /REDLINE2_RENAL = '[^']*3 cm[^']*30 mm/)
  assert.match(app, /REDLINE2_BELZ = '[^']*孕前孕期绝对禁忌[^']*双重避孕[^']*Hb[^']*SpO₂/)
  assert.match(app, /REDLINE2_CNS = '[^']*头痛[^']*步态不稳[^']*立即急诊/)
  assert.match(html, /头痛呕吐\/走路不稳请立即急诊/)
  assert.match(client, /立即急诊就医/)
})

test('9 项核心指标：7 连续 + 2 离散 chartMode:dots，健康志愿者硬排除常量存在', () => {
  const seed = demo()
  const keys = seed.METRIC_DEFS.map((m) => m.key)
  assert.deepEqual(keys, ['max_renal_tumor_mm', 'cns_hb_max_mm', 'plasma_mn', 'plasma_nmn', 'hb', 'egfr', 'sbp', 'retina_tx_count', 'neuro_alert_count'])
  const dots = seed.METRIC_DEFS.filter((m) => m.chartMode === 'dots').map((m) => m.key)
  assert.deepEqual(dots, ['retina_tx_count', 'neuro_alert_count'])
  assert.equal(seed.METRIC_DEFS.find((m) => m.key === 'max_renal_tumor_mm').checkLine, 30)
  const lanes = seed.profiles[0].treatments.map((t) => t.courseKind)
  assert.deepEqual(lanes, ['renal_surveillance_nephron_sparing', 'belzutifan', 'pheo_alpha_block_surgery', 'cns_hb_monitor_resection'])
})

test('双合成患者 5 点序列与 g1 规范逐点一致', () => {
  const seed = demo()
  const a = seed.profiles.find((p) => p.id === 'vhl-a')
  const b = seed.profiles.find((p) => p.id === 'vhl-b')
  const seriesOf = (p, k) => p.labs.filter((l) => l.metricKey === k).map((l) => l.value)
  assert.deepEqual(seriesOf(a, 'max_renal_tumor_mm'), [32, 29, 26, 23, 22])
  assert.deepEqual(seriesOf(a, 'plasma_nmn'), [1.12, 1.05, 0.98, 0.94, 0.92])
  assert.deepEqual(seriesOf(a, 'hb'), [142, 131, 124, 119, 118])
  assert.deepEqual(seriesOf(b, 'plasma_mn'), [0.11, 0.12, 0.10, 0.13, 0.12])
  assert.deepEqual(seriesOf(b, 'max_renal_tumor_mm'), [0, 0, 0, 0, 0])
  assert.deepEqual(seriesOf(a, 'retina_tx_count'), [2, 2, 2, 2, 2])
  assert.equal(a.labs.filter((l) => l.metricKey === 'hb').length, 5)
})

test('视觉硬门禁源码：flip 正反面 backface-visibility:hidden 显式声明、一图秀 padR>=168', () => {
  assert.match(css, /\.flip-front[\s\S]{0,400}backface-visibility:\s*hidden/)
  assert.match(css, /\.flip-back[\s\S]{0,400}backface-visibility:\s*hidden/)
  const m = app.match(/padR = (\d+)/)
  assert.ok(m && Number(m[1]) >= 168, `padR=${m && m[1]}`)
})
