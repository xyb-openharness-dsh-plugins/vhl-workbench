# Schema 冻结契约（小荷宝 VHLPal · Von Hippel-Lindau 综合征 · Issue #66）

- 冻结迁移文件：`schema/0001_initial.sql`
- 全量镜像文件：`schema/schema.sql`
- SHA-256：`9fde7be27f135a4f2b0293e2de7b351ad5dd8a1b3e4db57bc50fec22d92e54ac`
- 冻结日期：`2026-11-30`

## 不可变契约

1. `0001_initial.sql` 冻结后禁止原地修改，后续变更只能新增 `0002_*.sql` 增量迁移。
2. `schema/schema.sql` 必须与 `schema/0001_initial.sql` 保持逐字节一致。
3. 全库 17 张表严禁出现任何判读类、风险分层推算类、良恶性判断类、手术指征类或入选资格类列名（零 `diagnosis` / `risk_level` / `eligible` / `severity` / `suitability` / `match_score` / `is_conclusion` / `surgery_indicated`）；红线 1（嗜铬细胞瘤：术前/麻醉前/造影前先查 MN·NMN，α 阻滞优先、禁 β 先行）与红线 2（肾肿瘤 3 cm 规则核对、贝组替凡孕期禁忌与双重避孕洗脱期、贫血/低氧监测、中枢神经急症）仅原话照录与客观测量，MN/NMN 参考区间以检测实验室为准。
4. 所有私密敏感表均带 `is_private` 字段（`feelings_logs` 缺省为 `1`），看板摘要 / 复诊导出 / AI 对话上下文三出口共享 `lib/privacy.mjs` 强制隔离。
