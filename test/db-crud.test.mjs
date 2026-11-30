import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, addRecord, deleteSubject } from '../lib/db.mjs'

test('SQLite 演示种子播种 + 4 组 9 指标 + 新建/写入/删除闭环', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.skipped, false)
    assert.equal(seeded.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_DEFS.length, 9)
    assert.equal(boot.METRIC_GROUPS.length, 4)
    assert.equal(boot.profiles[0].id, 'vhl-a')
    assert.equal(boot.profiles[1].id, 'vhl-b')

    const created = createSubject(db, { name: '测试患者', ageYears: 28, geneVariantText: 'VHL 杂合错义变异' })
    assert.equal(created.ok, true)
    assert.ok(created.profileKey.startsWith('vhl-'))

    const dots = boot.METRIC_DEFS.filter((m) => m.chartMode === 'dots').map((m) => m.key).sort()
    assert.deepEqual(dots, ['neuro_alert_count', 'retina_tx_count'], '离散指标必须 chartMode:dots')

    const fu = addRecord(db, {
      kind: 'followup',
      profileKey: 'vhl-a',
      payload: { eventKind: 'procedure', siteOrRegion: '左肾消融前核对', mnNmnCheckedOn: '2026-11-20', alphaBlockNote: '医嘱原话：α 阻滞优先，禁 β 先行', contrastNote: '钆造影剂', verbatimText: '术前已核对 MN/NMN' },
    })
    assert.equal(fu.ok, true)
    const reread = readBootstrap(db).profiles.find((p) => p.id === 'vhl-a')
    const got = reread.followups.find((f) => f.eventKind === 'procedure' && f.mnNmnCheckedOn === '2026-11-20')
    assert.ok(got && /α 阻滞优先/.test(got.alphaBlockNote), '术前核对字段必须落库并读回')

    const rec = addRecord(db, {
      kind: 'lab',
      profileKey: created.profileKey,
      payload: { metricKey: 'plasma_nmn', value: 0.82, date: '2026-11-28' },
    })
    assert.equal(rec.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
  } finally {
    closeStore(db)
  }
})
