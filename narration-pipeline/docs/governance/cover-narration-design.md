# 封面口播重新设计（cover-narration/v1）

状态：设计方向已由用户确认；上游契约/工具与下游接入工具已实现并通过测试；51 条候选已生成、通过机械验证，等待用户批准后发布正式输入并接入播放器。TTS 音频不在本轮范围。

实现与验证记录（2026-11-29）：`verify_cover_narration.py` 对 51 条候选全部通过（0 failures / 0 warnings）；`pnpm test:tools` 109 tests（108 pass / 1 skip）、`pnpm typecheck`、`pnpm lint`、`pnpm episode:check` 通过；51 期 legacy `--check` 全部通过。
日期：2026-11-29

## 1. 背景与问题

初始设计中，每期视频的封面页是一个独立的静默章节：

- 播放器章节 id 为 `cover`，`narrations = [""]`，`stepDurationsMs = [15000]`；
- 封面不计入正文口播节拍、不进入 TTS、不参与 A-page v6；
- 封面屏幕内容来自 `player/episodes/<id>/src/data/cover.json`，主标题与副标题独立于口播稿设计。

2026-11-17 的 51 期封面交付记录（`player/deliverables/cover-pages/校对记录.md`）已经写明“口播脚本待确认格式后另行制作”。因此本次不是给现有流程加一个字段，而是把封面口播补成一条有来源、有规范、有批准、有验证的正式生产内容。

初始设计没有为封面口播保留位置，直接新增会引出四个必须先回答的问题：

1. 口播内容从哪里来：下游临时写、从正文拆、还是上游正式生产？
2. 谁批准：Checkpoint Plan、正文口播批准、还是新的批准门禁？
3. 规范是什么：多长、说什么、和封面屏幕文字/正文开场什么关系？
4. 存量 51 期怎么办：已批准正文与 A-page 不能为了封面口播被重写。

## 2. 设计决策（用户已确认）

| 决策 | 结论 |
| --- | --- |
| 内容来源与批准 | 上游新增正式产物，与正文口播一起由用户批准，作为第 4 份正式内容发布；下游只消费 |
| 正文口播与 A-page | 完全不变；封面口播不进入 `pages[].nx`，不改变批准稿与 A-page 的无损关系 |
| 存量 51 期 | 全部回填：只新增封面口播文件与播放器封面章节配置，不改已批准正文/A-page/visual rough |
| 时长/篇幅 | 推荐 12–20 秒，机械接受窗口 10–22 秒；单一自然段，2–3 句 |
| 本轮范围 | 规范 + 51 条候选文本 + 播放器接入；TTS 音频不在此轮，仍按各期 Checkpoint Audio 批准后合成 |

## 3. 内容来源

### 3.1 新生产（Stage 1 四节输出）

`rewrite-course-narration` 的 Stage 1 输出从三节扩展为四节：

```text
【视频标题】
【封面口播】   ← 新增：封面口播的来源
【开场导入】
【正文讲解】
```

- `【封面口播】` → `approved-cover-narration.txt`；
- `【开场导入】 + 【正文讲解】` → `approved-spoken-text.txt`（与现状合并规则一致）；
- 三节旧格式继续兼容：只产正文批准稿，不产封面口播。

事实来源限定为冻结任务包的 `Basic Information`、`Episode Positioning` 与 Brief 的 `episode_identity` / `narrative_strategy`。封面屏幕内容 `cover.json` 只用于语义对齐，不是新事实来源。

### 3.2 存量 51 期回填

每期读取：任务包定位信息 + 实例 `cover.json`（point.title / lede / chips）+ 正文批准稿开头（去重检查）。按同一规范撰写新文本，不改写正文。正文开场继续承担场景冷开场职责；封面口播承担“定位—主题—进入”的片头职责，二者必须有明确分工，并避免 ≥20 字连续重复。

## 4. 内容与表达规范（摘要）

完整规则见 [封面口播 v1 作者契约卡](../../../.agents/skills/rewrite-course-narration/references/cover-narration-v1-author-contract.md)。

- 内容职责：定位（本期在课程中的对象/环节，不念编号）→ 主题（本期核心问题或链路，点到为止）→ 可选进入引导。
- 不复述正文开场、不缩写正文、不预告相邻主题。
- 只用任务包/Brief 已确认信息：不新增事实、数字、版本、入口、时效性声明或承诺。
- 沿用正文硬红线：无情境真实性补丁、来源归属、制作/画面说明、审计免责声明、未来待办。
- 与封面屏幕内容语义一致；不逐字念标题/编号/课程名。
- 自然口语、短句优先；不写报告腔、宣传腔、模板词。
- 12–20 秒（char_equivalent 约 46–77）；10–22 秒硬窗口；单一自然段。

## 5. 管道改动

### 5.1 上游

- Stage 1 short prompt 增加【封面口播】与写作规则；Brief 契约补充封面口播义务来源。
- `normalize_stage1.py`：把 Stage 1 四节输出拆成两份批准稿。
- `verify_cover_narration.py`：新黑盒验证入口（格式、时长、红线词、内部 ID、与正文去重、SHA-256 完整性），产出 `<episode-id>-cover-narration-validation.json`。
- `publish_handoff.py`：白名单加入两份新文件；发布清单从 3 份正式内容变为 4 份。
- SKILL/workflow/acceptance/上游 CLAUDE 同步。

### 5.2 下游

- `inputs/approved-cover-narration.txt` 是封面口播唯一来源；缺失时保持 15 秒静默兼容。
- Phase 1 preflight 读取并做结构校验；`init` 生成的 outline 封面行在有输入时为 `1 step · ~<T>s`。
- `pnpm cover:narration -- --episode episode-XX [--check]`：把已发布文本同步到 `00-cover/narrations.ts`、outline 封面行与 `entry.tsx` 回退配置；`--check` 校验一致性。
- 封面章节有口播时移除 `stepDurationsMs: [15000]`：无音频时按文本估时回退，有音频时由音频驱动 Auto 时长。
- `audio:extract` 会自然产出 `chapter: "cover", step: 1`；TTS 在 Checkpoint Audio 批准后合成。
- 下游不得自行改写或补写封面口播。

## 6. 批准、验证与发布

1. 用户审阅 51 条候选（批次审阅页）并明确批准；单期生产在批准正文口播时一并审阅封面口播。
2. 批准后生成 `approved-cover-narration.txt`，运行封面口播验证入口，通过后与其他正式内容一起发布到 `inputs/`。
3. 播放器侧逐个 episode 运行 `cover:narration` 接入；`--check` 必须全部通过。
4. 机器验证只覆盖格式/时长/红线词/内部 ID/去重；事实正确性、与封面屏幕语义一致、自然度由人工审阅。

## 7. 存量迁移与兼容

- 迁移顺序：先发布 51 份正式输入与验证报告，再逐个 episode 接入播放器；不修改正文、A-page、visual rough、script.md/outline.md 的章节内容。
- outline 封面行从 `1 silent step · fixed 15s` 更新为 `1 step · ~<T>s`；这是计划元数据更新，不重跑 Phase 1 runner。
- 没有封面口播文件的实例（包括回填前的历史快照）继续按 15 秒静默封面播放，不报错。
- 已交付 51 期封面图片不受影响；封面视觉不变，只新增播放时的口播。

## 8. 未采纳方案

| 方案 | 不采纳原因 |
| --- | --- |
| 下游 Phase 1 从 cover.json + A-page 派生 | 内容事实源在播放器侧临时生成，无法进入上游正式输入与批准证据；与“下游不补写语义”原则冲突 |
| 把正文【开场导入】拆给封面 | 会改变已批准正文与 `pages[].nx`，需要重新批准正文、重编 A-page、重做 Phase 1，51 期迁移成本不可接受 |
| 封面口播直接朗读 cover.json 标题/lede | 会把口播变成屏幕文字复读，且不同期标题结构固定，缺少“定位—主题—进入”的片头功能 |
| 只改播放器、不加正式输入 | 口播文本无批准来源、无验证、无发布证据，无法满足“每期都有且可审计”的要求 |

## 9. 已知风险

- 正文 A001 已经包含旧【开场导入】的定位话语，新增封面口播可能与其语义重叠；通过“封面片头 vs 正文冷开场”分工和 ≥20 字去重检查控制，但无法机械保证完全不重复。
- 51 条文本为批量撰写，需用户逐条审阅；机器检查不能替代语义与自然度判断。
- 本轮不合成 TTS：封面章节在有音频前按文本估时回退；若用户在无音频时用 Auto 模式录屏，封面停留为估时而非真实朗读时长。
