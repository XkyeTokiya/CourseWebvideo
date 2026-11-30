# 封面口播发布、接入与 TTS 链条验证报告

- 日期：2026-11-30（Asia/Singapore）
- 范围：51 期封面口播（`cover-narration/v1`）+ 播放器接入 + TTS 链条与翻页时长抽测
- 用户放行：以团队审稿交付 `team-review/review.md` + `team-review/revised/episode-01…51.txt` 为最终文本（用户说明「基本已经完成」）；本轮不交付正式 TTS 音频，但要求 TTS 链条走通、翻页时间与 TTS 音频时长一致，可抽测。

## 1. 文本最终源与唯一修正

- 最终发布源：`final/episode-01.txt … episode-51.txt`（逐字来自 `team-review/revised/`，仅 EP19 一处修正）。
- EP19：团队修订稿「…VAA、Handle、OID、Ecode、GS1 都是候选…」与正文批准口播有 20 字连续重合，触发 `COVER_DUPLICATE_WITH_APPROVED_TEXT`；改为「…VAA、Handle 和 OID、Ecode、GS1 都是候选…」，保留五套名称与顺序，仅调整第一处分隔词；字当量 75→76，目标仍 20 秒。
- 其余 50 条与正文批准口播最长连续重合 < 20 字（最长 18 字：EP46 安全分层列举），全部通过。

## 2. 权威验证（`verify_cover_narration.py`）

- 51/51 PASS：**0 failures、0 warnings**。
- 目标时长 13–20 秒（推荐窗口 12–20 秒内，中位 18 秒）；字当量 49–78。
- 逐期输入：任务包、正文 `approved-spoken-text.txt`、`src/data/cover.json`；封面标题逐字、红线表达、内部编号、数字念读、正文去重、封面 JSON 输入完整性均机检通过。
- 验证报告已随正式输入发布：`player/episodes/<id>/inputs/<id>-cover-narration-validation.json`（51 份）。
- 发布记录含逐期文本/报告 SHA-256：`approval-record.md`。

## 3. 播放器接入

- 51 期执行 `pnpm cover:narration -- --episode <id>`：`narrations.ts` 写入 1 条已批准文本、`outline.md` 封面行写 `1 step · ~<T>s`、`entry.tsx` 移除封面 `stepDurationsMs: [15000]`。
- 51 期 `pnpm cover:narration -- --episode <id> --check` 全部通过。
- 51 期执行 `pnpm audio:extract -- --episode <id>`：每期分段首个均为 `{chapter:"cover", step:1, audio:"cover/1.mp3"}`；合计 1818 个分段（20–54/期）。
- 检查结果：
  - `pnpm episode:check`：52 个实例，0 个警告。
  - `pnpm typecheck`：通过。
  - `pnpm lint`：69 个文件，0 warnings / 0 errors。
  - `pnpm test:tools`：109 tests，108 pass / 1 skip / 0 fail（修正了一处测试夹具：fixture 从 `episode-07/inputs` 复制时需剔除新增的可选封面口播输入，否则「legacy 静默封面」用例失真）。
  - `pnpm build`：通过；`build:inspect passed: 552 files, 432 isolated media assets, 10 shared media assets, 52 episodes`。

## 4. TTS 链条与翻页时长抽测（episode-01，Auto 模式）

- Provider：`cosyvoice`（`.env` 已配置 `DASHSCOPE_API_KEY`），`--check` 通过；`edge` / `minimax` 在本机不可用（未安装 CLI），未使用。
- 合成计划 `--dry-run --limit 2` 顺序正确：`cover/1.mp3` → `a001/1.mp3`，封面分段进入 TTS 队列。
- 真实合成抽测：仅合成 `episode-01/cover/1.mp3` 一个分段（cosyvoice，17.184 秒），随后在 `?auto=1` 下实测翻页：
  - cover：play→ended 17271.5 ms（ffprobe 17184 ms，含 ended 调度延迟约 87.5 ms）；
  - cover ended→why-concept/1 play：221.2 ms；why-concept/1 ended→why-concept/2 play：204.4 ms —— 与运行时 `trailMs: 200` 一致；
  - why-concept/1：play→ended 13202.9 ms（ffprobe 13152 ms，约 +50.9 ms）。
  - 对照：封面文本估时只有 15250 ms，明显短于真实 TTS 17184 ms，实测按音频结束推进，证明翻页由 TTS 音频时长驱动，不走文本估时。
- 证据：`.tmp/validation/cover-narration/tts-timing-test.json`；测试音频副本 `.tmp/validation/cover-narration/tts-test/episode-01-cover-1.mp3`（SHA-256 `41858b88…af19e3`）。
- 测试用音频已从 `episodes/episode-01/media/audio/cover/` 删除，本轮不交付正式 TTS；其余 50 期及正文 TTS 仍按各期 Checkpoint Audio 执行。

## 5. 遗留与说明

- 本轮**未合成正式 TTS**：51 期封面在 TTS 前会按文本估时回退（`estimateMs = max(1500, text.length × 250)`），该值只用于未合成/音频失败兜底；合成后自动切换为音频驱动，无需改代码。
- `outline.md` 封面段落的正文说明仍保留旧句「无口播，不进入正文统计。」（工具按契约 §11 只更新封面行标题）；如需消除该文档口径残留，可在下次批量维护时统一替换。
- 团队审稿列出的「需你判断/待核」项（EP01 案例稿回退、EP19/30/34/37/41 术语口径、EP42 例子压缩、EP44/45/48「才…」收尾、事实依据等）本轮未改词，按用户「基本已经完成」保留。
- 按 narration 变更要求重新生成的 `audio-segments.json` 为验证副产物（19 期原已跟踪文件被更新、32 期新增未跟踪文件）；本轮未提交 Git，既有未提交改动均保留。
