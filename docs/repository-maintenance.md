# 仓库维护与交接

日常制作从[项目指南](../README.md)开始。新增文件先按[输出位置](../CLAUDE.md#文件与输出位置)选目录。下面的表用于判断改名、迁移、归档和清理的影响。

## 按路径决定操作

| 级别 | 范围（相对仓库根） | 处理方法及依据 |
| --- | --- | --- |
| 固定 | `narration-pipeline/episodes/`、`.agents/skills/` | 冻结任务包只读。[口播同步脚本](../.agents/skills/polish-stage1-narration/scripts/sync_finished_narration.py)按父目录层数定位另一项 Skill。保留目录名和层级 |
| 固定 | `player/episodes/<id>/project.json`、`inputs/`、计划对、`src/`、`media/audio/` | [发布工具](../narration-pipeline/scripts/publish_handoff.py)依赖实例路径。[播放器](../player/src/runtime/audio.ts)按注册 ID 和 step 找音频。修改前核对注册、导入、发布和交付四处 |
| 固定 | `player/episodes/_shared/`、`episode-design-reference` | 前者存共享内容，后者可播放。保留 Studio 的 52 实例口径，课程统计仅含 51 集 |
| 受限 | `player/src/`、`player/tools/`、`player/templates/`、`player/.agents/`、上游工具和测试、根 `scripts/` | 同查模板、相对路径、动态加载、命令工作目录及测试夹具。按[验证矩阵](../player/CLAUDE.md#修改与验证)回归 |
| 受限 | 章节素材、`player/deliverables/`、批准记录 | 对照[重绘清单](textbook-redraws.md)及章节引用。相同字节可能分别承担来源追溯、独立实例和交付用途，保留各自路径 |
| 可整理 | `docs/`、`player/docs/`、`narration-pipeline/docs/` 的阶段记录 | 现行规范原位维护。已结束的记录先标明历史语境，确认没有活跃依赖后归入[历史索引](archive/README.md)，保留原路径、版本和回滚方法 |
| 可整理 | `player/dist/`、`player/node_modules/`、各期 `.handoffs/` | 分别通过构建、锁文件安装和单章交接工具重建。先核对源媒体、版本、当前服务和交付副本。不得把唯一成片当缓存 |
| 待确认 | `player/.phase1-work/`、`player/.dsh-validation/`、`player/.tmp/`、根 `.tmp/` 旧散件 | 保留现有恢复材料，停止新增。第 37 集脚本和旧稿的依赖见[旧工作目录](#旧工作目录)。截图忽略规则不覆盖脚本与验收 Markdown |
| 待确认 | 本机素材、配置、语音标识、未跟踪媒体、任务工作区 | 核对备份和使用者，避免整目录暂存或清理。私有标识和密钥留在本机。封存包遵循根规则的授权边界 |

## 目录与 Git 范围

| 位置 | 处理依据 |
| --- | --- |
| 根级 `generated/` | 仅在本机保留重绘输出、语音样本与标识。17 张重绘图在 18 个已跟踪的章节位置都有逐字节相同的文件。按[图位清单](textbook-redraws.md)查找，干净检出无需创建这个目录 |
| `player/episodes/episode-{02,03,04,09}/` | 各集根下的 `approved-spoken-text.txt`、同集 A-page 和视觉粗设与各自 `inputs/` 中的文件相同，共 12 份。正式入口为 `inputs/`。这 12 个旧路径单独忽略，原机副本保留。换机后无需复制，后续更新只维护 `inputs/` |
| `player/src/catalog/generated.ts` | 由 `pnpm episode:catalog` 生成的兼容快照。Studio 使用 [projects.ts](../player/src/catalog/projects.ts) 动态加载实例。快照仅在本机生成，不纳入 Git，详见[实例契约](../player/docs/episode-contract.md) |
| `player/deliverables/`、`player/episodes/*/inputs/` | 保留正式交付、[审稿与批准依据](../player/deliverables/cover-narration/README.md)和 153 份验证报告。章节或参考实例中的同图各有独立路径 |
| `docs/archive/`、`.agents/`、`.commandcode/` | 历史索引、项目技能与共享规则随仓库维护。本机设置与运行缓存单独排除 |

## 旧工作目录

- `player/.phase1-work/episode-37/` 保留两份辅助脚本、手工分节稿 `outline-sections.md`、24 份旧候选稿和验证截图。需要重建候选时先运行该目录的 `build_candidates.py`，再运行 `split_outline.py`。后者读取脚本旁的分节稿和前一步生成的脚本稿。两步都会覆盖仓库根目录下 `.tmp/work/player/episode-37/` 中对应的候选稿，重跑前先保留人工修改。原目录中的旧稿用于比对。
- `player/.dsh-validation/` 保留历史截图及 `episode-07/cover-redesign/verification.md` 验收记录。`player/.tmp/validation/` 保留第 42、43 集的预览证据。未发现现行工具继续往这两处写入。新截图放到仓库根目录下的 `.tmp/validation/<id>/`。

## 每次交接的检查

在根目录运行。前两项只读。第三项核对本机媒体，缺音频或分段不一致时返回非零，允许在尚未合成的工作区单独诊断。

```sh
python3 scripts/check_repository.py
python3 scripts/audit_assets.py
node player/tools/audit-audio.mjs
git status --short --untracked-files=all
git diff --check
```

- [文件盘点](../scripts/audit_assets.py)按目录列出文件数、已跟踪数与逻辑大小，跳过 Git 内部数据、私有配置目录、符号链接和本地封存包。对已跟踪媒体和课程 media 下同大小文件比较 SHA-256。相同内容统计不能直接当作可释放空间。
- [音频核对](../player/tools/audit-audio.mjs)复用播放器工具的章节解析器，在可信工作区运行。按注册 ID 与 step 检查非静默分段和非空文件；正式口径以 `CHAPTERS[].id` 与注册的 `narrations` 为准。旧清单只能用于迁移诊断，文本相同仍会报告路径差异。工具不写入、不合成，也不验证音频内容。
- 提交前将已迁移原件和归档目标一起核对，并保留迁移前快照（文件清单、路径映射、SHA-256）。仅看 `git diff` 会漏掉未跟踪目标。草稿目录回退产生的清单必须标记为诊断结果，不得用于正式合成。旧版本恢复时先在独立位置比较文件，避免直接把旧源码重新放入构建范围。
- 交接写明期次、修改范围、有效批准、检查结果、未决依赖和恢复路径。目录治理的回归命令为 `python3 -B -m unittest discover -s scripts/tests`。上游按[测试入口](../narration-pipeline/CLAUDE.md#修改与验证)执行，播放器从 `player/` 运行 `pnpm test:tools`、`pnpm lint` 和 `pnpm build`。

## 2026-12-15 工作区核对

以下是本机盘点结果。后续以实际盘点为准。

- 51 集均有四份正式内容和三份报告。第 06、07、09 集 inputs 还分别保留内容备注、预览页、媒体提示词，均不进入发布清单。共享封面清单列出 51 集，独立共享 JSON 覆盖 11–51 集，51 集均有实例自己的封面配置。
- 磁盘口径须区分迁移前后：迁移前 1,862 个 MP3（366 个已跟踪、1,496 个仅在本机）；迁移后按注册路径使用 1,862 个，EP13 另新增 49 个注册路径副本且保留旧原件，共 1,911 个物理文件（366 个已跟踪、1,545 个仅在本机）。第 13 集旧原件继续保留；相同 SHA-256 不抵扣物理占用，克隆仓库或重建 dist 无法恢复所有音频。
- 第 11、13–25 集共 14 集已按注册 ID 修正 552 条清单路径，保留原文、step 和顺序。第 13 集已将 49 个正文原件从无数字前缀目录（例如 `opening-question/1.mp3`）复制到注册路径（`01-opening-question/1.mp3`）。第 12 集保留原有分段顺序，与入口顺序不同，按章节 ID 和 step 核对一致。
- 旧归档共 18 份原件。相对提交 `46e0401`，9 份源码及 6 份文档字节一致，另外 3 份文档调整了链接或历史说明。索引和归档目标需随原路径变更一起纳入版本控制。

## 本机媒体与换机复制

各集音频位于 `player/episodes/<id>/media/audio/`。本次盘点的 1,911 个 MP3 中，Git 只跟踪了 366 个。其余 1,545 个需要从原机复制。用 `git ls-files -- 'player/episodes/*/media/audio/*.mp3'` 查看当前跟踪范围。

1. 在原机运行[交接检查](#每次交接的检查)，记录音频数量和未提交的改动。另行核对各集 `src/` 下的章节素材、`generated/textbook-redraws/` 和 `player/deliverables/` 中是否有仅存本机的文件。
2. 在新机检出对应版本。按仓库相对路径把各集完整的 `media/audio/` 和其他仅存本机的素材复制到独立目录，比较同名文件后再合入工作区。复制时包含 Git 忽略的音频，保留第 13 集带编号和不带编号的两套目录。
3. 对照原机逐文件核对相对路径和 SHA-256，再在新机运行交接检查。音频检查只覆盖注册分段，第 13 集的 49 个旧原件需单独核对。保留原机文件。
