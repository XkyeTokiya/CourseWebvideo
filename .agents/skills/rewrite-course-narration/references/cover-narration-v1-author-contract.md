# 封面口播 v1 作者契约卡

这是封面口播（cover narration）的唯一作者规则入口。封面口播是每期视频封面页上播放的一段片头口播，独立于 A-page v6 的正文口播；新增它不改变 A-page、visual rough 或正文批准稿。

作者只读本卡、[canonical example](examples/cover-narration/)、Stage 1 短 Prompt 和当前期 Brief/任务包定位信息。验证器与 parser 是黑盒验收实现，不是规则来源。

## 1. 目的与边界

- 封面页是视频的第 0 页，播放器章节 id 为 `cover`；封面口播是封面页唯一的口播 step，先于正文第一拍播放。
- 封面口播不属于 A-page v6：不写入 `pages[].nx`，不进入 A-page timing/覆盖统计，不改变 `approved-spoken-text.txt` 与 `pages[].nx` 的无损关系。
- 封面口播不是正文摘要或预告：不概述各页内容，不复述正文开场（`approved-spoken-text.txt` 开头），不预告相邻主题。
- 封面口播是独立正式输入：`player/episodes/<episode-id>/inputs/approved-cover-narration.txt`。

## 2. 输入

- 冻结任务包的 `Basic Information` 与 `Episode Positioning`：课程/模块/任务位置、主解释问题、一句话结论、纳入范围。
- Brief 的 `episode_identity`（course/module/title/positioning）与 `narrative_strategy`。
- 实例封面屏幕内容 `player/episodes/<episode-id>/src/data/cover.json` 的 `point.title`、`lede`、`chips`，只用于语义对齐，不是新事实来源。
- 正文批准稿 `approved-spoken-text.txt` 只用于去重检查；不得复述其开头或 A001 首拍。

## 3. 输出与格式

- 正式内容文件名：`approved-cover-narration.txt`；UTF-8、LF；单一自然段；去掉首尾空白；末尾可有且仅有一个换行。
- 不得包含标题行、章节编号、分隔线 `---`、runner marker、创作说明、来源说明或内部 ID（A/B/S/G/R/C/M/E 编号）。
- 一个 episode 恰好一段文本，对应播放器封面章节的 1 个 step。

## 4. 内容职责

按顺序覆盖以下三项，全程 2–3 句：

1. **定位**：本期讲的是课程中的哪个对象或环节；用领域语言，不念模块、任务、知识点编号。
2. **主题**：本期要回答的核心问题或要走的链路，点到即可，不展开结论全景。
3. **进入**：一句把学习者带进正文的引导（可选）；不预告无关主题。

不要缩写正文，不要逐页罗列，不要提前给出正文总结。

## 5. 事实与表达边界

- 只使用冻结任务包和 Brief 中已确认的信息；不新增事实、数字、版本、入口、时效性声明、办理承诺或结果承诺。
- 沿用正文硬红线：不出现情境真实性补丁、课程来源归属、制作/画面说明、审计免责声明、未来待办。
- 不出现“后面/下一期/后面还会讲”之类的预告，也不暗示相邻主题。
- 与封面屏幕内容语义一致：口播主张不得与 `point.title`、`lede`、`chips` 矛盾；不逐字念标题、编号或课程名；引用 `lede`/`chips` 关键词时不得改变其主张。
- 语言自然、可直接朗读；短句优先；不写报告腔、宣传腔、模板词（同 Stage 1 语言与禁止表达规则）。

## 6. 时长与篇幅

- 推荐目标 12–20 秒；按 A-page `timing_model` 换算（CJK 230 字/分钟，全角标点计 0）。
- 机械接受窗口：`target_seconds` 10–22 秒。小于 10 秒或大于 22 秒必须重写。
- 对应 `char_equivalent`：推荐约 46–77；接受约 38–85。
- 时长由文本决定；不得为凑时长堆信息，也不再使用固定静默 hold。

## 7. 与正文的关系

- 封面口播先于正文；正文 `【开场导入】` 仍保留其场景开场职责，封面口播不替代它。
- 封面口播与正文批准稿不得共享连续 20 个字符及以上的片段；不得复制正文第一句或 A001 首拍。
- 正文批准稿、A-page v6、visual rough v4 均不因封面口播而改动；51 期存量回填只新增封面口播。

## 8. 批准与发布

- 用户批准正文连续稿时一并审阅并批准封面口播；未明确批准前不得生成 `approved-cover-narration.txt`，不得发布或接入播放器。
- 批量回填以批次审阅页 + 用户明确批准为批准证据；单期生产按同一门禁。
- 发布清单：`approved-cover-narration.txt`（正式内容）与 `<episode-id>-cover-narration-validation.json`（治理证据），与其他正式输入一起进入 `player/episodes/<episode-id>/inputs/`。
- 下游只消费已发布版本，不自行改写。

## 9. 黑盒验证

以下命令从仓库根目录执行：

```bash
python .agents/skills/rewrite-course-narration/scripts/verify_cover_narration.py \
  --episode episode-XX \
  --task-package narration-pipeline/episodes/<module>/episode-XX-...-task-package.md \
  --approved-text player/episodes/episode-XX/inputs/approved-spoken-text.txt \
  --cover-narration player/episodes/episode-XX/inputs/approved-cover-narration.txt \
  --cover-json player/episodes/episode-XX/src/data/cover.json \
  --output player/episodes/episode-XX/inputs/episode-XX-cover-narration-validation.json
```

报告写入 `--output`，包含 `episode_id`、`contract`、`timing`（char_equivalent 与 min/target/max 秒）、`checks`、`warnings`、`failures`、`input_integrity`（各输入 SHA-256）。`failures` 非空即未通过。

| 集合 | code | 含义 |
| --- | --- | --- |
| failures | `COVER_EMPTY` | 文件为空或只有空白 |
| failures | `COVER_MULTI_PARAGRAPH` | 出现空行或多自然段 |
| failures | `COVER_MARKER_FORBIDDEN` | 出现标题、编号、`---`、marker 或创作/来源说明 |
| failures | `COVER_INTERNAL_ID` | 出现 A/B/S/G/R/C/M/E 内部编号 |
| failures | `COVER_TOO_SHORT` | `target_seconds < 10` |
| failures | `COVER_TOO_LONG` | `target_seconds > 22` |
| failures | `COVER_FORBIDDEN_EXPRESSION` | 命中红线/模板词/来源归属等禁止表达 |
| failures | `COVER_DUPLICATE_WITH_APPROVED_TEXT` | 与正文批准稿共享 ≥20 个连续字符 |
| warnings | `COVER_OUTSIDE_RECOMMENDED_RANGE` | 在 10–22 秒内但不在推荐 12–20 秒 |
| warnings | `COVER_NUMBER_RECITATION` | 疑似念模块/任务/知识点编号 |
| warnings | `COVER_TITLE_VERBATIM` | 逐字复述封面标题 |
| warnings | `COVER_JSON_NOT_CHECKED` | 未提供 `--cover-json`，无法记录屏幕对齐证据 |

机器验证只覆盖格式、时长、红线词、内部 ID 与去重；事实正确性、与封面语义一致、自然度由人工审阅。验证未覆盖的失败报告为工具缺陷，不读取实现猜规则。

## 10. 存量兼容与迁移

- 旧实例没有该文件时保持 15 秒静默封面；正式回填后必须接入 1 个口播 step，并移除静默 `stepDurationsMs` 配置。
- 51 期回填不得改动已批准正文与 A-page；只新增封面口播文件、验证报告和播放器封面章节配置。

## 11. 下游消费约定

- `src/chapters/00-cover/narrations.ts` 必须逐字使用该文本，数组长度为 1；下游不得改写、拆分或增删。
- `outline.md` 封面行写 `## 0. cover — 封面（1 step · ~<T>s）`。
- `src/entry.tsx` 封面章节不再设置 `stepDurationsMs: [15000]`；无音频时按文本估时回退，有音频时由音频驱动时长。
- `audio:extract` 会生成 `chapter: "cover"`、`step: 1` 的分段；TTS 合成在 Checkpoint Audio 批准后进行。
