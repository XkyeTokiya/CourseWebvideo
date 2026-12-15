# 仓库结构整理与技术债修复

**交接状态（2026-12-16）**　第 0–7 项已完成工作区验收，尚未暂存或提交。提交前先看[回归与交接记录](#回归与交接记录)，尤其是未跟踪的归档目标和 8 集旧版输入。本文不授权删除文件、提交 Git 或启动生产。

目标是让接手者能找到代码和正式输入，知道新文件放在哪里，按已有命令完成制作和验证。优先修复会选错实例、写错文件或误导接手者的问题。保持现有目录层级、生产路径和单集命令兼容。

## 目标结构

沿用现有目录。新增文件按用途选择归属，具体保留与提交规则见[文件与输出位置](../CLAUDE.md#文件与输出位置)，改路径前查[路径分级](repository-maintenance.md#按路径决定操作)。

| 工作 | 从哪里开始 | 文件归属 |
| --- | --- | --- |
| 课程内容与发布 | [上游规则](../narration-pipeline/CLAUDE.md) | 冻结任务包留在 `narration-pipeline/episodes/`，发布结果进入对应实例的 `inputs/` |
| 单集制作与交付 | [Player 目录契约](../player/CLAUDE.md#目录契约) | 计划、章节、音频留在 `player/episodes/<id>/`，正式交付见 `player/deliverables/` |
| 播放器开发 | [Player 验证矩阵](../player/CLAUDE.md#修改与验证) | 共享代码放 `player/src/`，制作工具放 `player/tools/`，脚手架放 `player/templates/` |
| 维护制作流程 | [任务路由](../CLAUDE.md#任务路由) | 上下游各自维护 Skill 和契约。仓库级检查放 `scripts/` |
| 查规范或历史 | [项目指南](../README.md) | 跨模块说明放 `docs/`，模块规则随模块维护，已退出使用的资料见[归档索引](archive/README.md) |
| 保存过程文件 | [临时文件分区](../CLAUDE.md#文件与输出位置) | 根级 `.tmp/` 下按工作稿、验证、测试、运行日志分开。正式素材和批准记录留在原位 |

**不再单独建设**备份系统（GOV-02）、媒体去重流程（GOV-08）和统一命令封装（GOV-10）。不批量搬迁目录，不为消除统计差异而改变 Studio 展示。已有媒体副本继续保留。

## 执行清单

以下记录本轮修改、验收结果和保留项。

- [x] **0 · 修正音频路径（GOV-01）**

  已按播放器注册 ID 修正 14 集的 552 条路径。第 13 集复制 49 个音频到注册路径，原件保留。复核 1,862 条有效分段，路径不一致、缺失、文本差异和多余分段均为 0。无需重新合成。

- [x] **1 · 收尾备份草稿（GOV-02）**

  已确认备份实现、范围白名单和专用测试无其他调用方，三份未跟踪草稿按原路径移至 `.tmp/tests/gov02/` 保留。维护文档已改为[本机媒体与换机复制](repository-maintenance.md#本机媒体与换机复制)。原有盘点工具和测试保留，7 项测试通过，1,862 个分段无异常，第 13 集 49 个旧原件与注册副本逐一一致。无遗留问题。

- [x] **2 · 修复音频提取误选（GOV-06）**

  仓库内未发现批量调用方。[提取入口](../player/tools/extract-narrations.mjs)已移除默认批量扫描，保留单集命令。[临时实例测试](../player/tools/tests/extract-narrations.test.mjs)覆盖 9 种误用，均在写入前退出并提示用法。工具测试 122 项通过、1 项 Windows 专用测试跳过，lint 和构建通过。课程仍为 51 集，Studio 保留 52 个实例，52 份清单哈希未变，1,862 个音频分段无异常。截图工具未改动。

- [x] **3 · 完成历史归档和 Git 整理（GOV-03、05）**

  已按[历史索引](archive/README.md)将提交 `46e0401` 的 18 个原路径与归档目标逐一配对。15 份字节一致，3 份仅调整相对链接或本机记录说明。未发现活跃旧引用，TypeScript 编译清单不含归档源码。18 份目标及索引仍未跟踪，提交时须与原路径删除一同纳入审查。

  已用 `git check-ignore -v` 核对两级规则。将 `player/.gitignore` 中的 `x` 和 `占位图/` 限定到 Player 根目录，避免隐藏章节素材下的同名目录。第 37 集候选稿和脚本、第 07 集验收记录仍可见，旧截图仍忽略。根规则未改。

- [x] **4 · 处理临时文件来源（GOV-04）**

  第 37 集两份本机辅助脚本已改为向根级 `.tmp/work/player/episode-37/` 写入。隔离运行生成的 24 份候选稿与旧稿逐字节一致。未发现其他现行工具或模板继续写入这三处旧目录。[保留原因和重建顺序](repository-maintenance.md#旧工作目录)已记录。脚本仍未跟踪，旧稿与验证证据均保留原位。

- [x] **5 · 收敛现行文档（GOV-07）**

  已核对 [README](../README.md) 的预览、单集接手和工具修改入口。32 个分集页改为链接共用阶段模板，保留任务包、17 集恢复要求和第 37 集 Brief 提醒。模板按现行契约核对正文、封面批准和发布清单，旧批次与设计计划已标注历史用途。47 份文档的本地链接和锚点检查通过，实例检查通过。历史材料中的本机过程文件仍依赖原工作区。

- [x] **6 · 按需修复路径依赖（GOV-09）**

  在隔离仓库根目录运行 `python3 narration-pipeline/scripts/publish_handoff.py --episode episode-99 --source-dir source`，复现误写仓库外的 `../player/`。已改为默认写入本仓库 `player/episodes/episode-99/inputs/`，从上游目录运行及显式指定 `--player-root` 的行为保持不变。[发布回归](../narration-pipeline/tests/test_publish_handoff.py)通过。

  在仓库根目录以 `node <工作树链接>/player/tools/audit-audio.mjs` 复现静默退出。已修正音频检查、Phase 1 和 handoff 三个入口。链接与真实路径均能执行，音频检查覆盖 1,862 段。第 51 集 preflight 在 `player/`、指定 `PLAYER_ROOT` 或 `--root` 时均通过。第 01 集为旧版 v4/v1 输入，三种调用均按契约拒绝，未修改输入。[链接路径回归](../player/tools/tests/cli-paths.test.mjs)通过，Player 工具测试 126 项通过、1 项 Windows 专用测试跳过，lint 和构建通过。

- [x] **7 · 回归与交接**

  已复跑仓库、上游发布、资产、音频和 Player 回归，核对工作区差异与归档配对。全量 Phase 1 预检发现 8 集旧版输入，原件保留，详见下表。

## 回归与交接记录

| 检查 | 2026-12-16 结果 |
| --- | --- |
| 结构与入口 | 51 个冻结任务包与编号实例对应，51 集发布文件齐备。仓库检查 0 错误，变更文档的相对路径检查通过。仓库测试 7 项、上游发布测试 2 项通过 |
| Player | 工具测试 126 项通过。Linux 下跳过 1 项 Windows PowerShell 测试。lint、实例检查、类型检查、构建和产物检查通过，52 个实例。Vite 提示部分压缩后代码块超过 500 kB |
| 媒体 | 1,911 个 MP3，366 个已跟踪。1,862 个注册分段的路径不符、缺失、文本差异和多余分段均为 0。相对 `46e0401`，14 集的 552 条记录仅变更 `chapter` 与 `audio`。第 13 集 49 对新旧文件逐字节一致 |
| Phase 1 | 逐集调用只读 `preflightPhase1`，43 集通过。第 01、02、03、09 集使用 A-page v4 和 visual rough v1，第 04、05、06、35 集使用 v6 和 v3，均返回 `PHASE1_VERSION_PAIR`。当前要求 v6 和 v4 |
| 未执行 | 本轮没有修改画面或制作内容，未逐集播放、听审、合成、录制或正式发布。文件存在性和分段检查无法证明内容获批或音频听感合格 |

### 后续审查

1. 相对第 1 项开始时的 Git 状态，新增 44 条状态记录，3 份备份草稿移出工具目录。最终共 74 个修改、18 个删除、56 个未跟踪，暂存区为空。起始记录只有路径和状态，无法据此拆分同一文件内已有的改动。提交前逐项审查，尤其是 [18 对归档路径和索引](archive/README.md)、`docs/repository-{plan,maintenance}.md`、`scripts/` 下的检查与测试、`player/tools/audit-audio.mjs` 及 `player/tools/tests/{audit-audio,cli-paths}.test.mjs`。
2. 上述 8 集如需重新制作计划，先核对 `player/episodes/episode-XX/inputs/episode-XX-a-page.json` 和同目录的 `episode-XX-visual-rough.md`，确认升级范围和批准依据。升级后在 `player/` 运行 `pnpm courseplay:phase1 -- preflight --episode episode-XX`，通过后再继续。现有实例保留。
3. 按[旧工作目录](repository-maintenance.md#旧工作目录)保留原稿和验证证据。第 13 集原件与副本按[换机说明](repository-maintenance.md#本机媒体与换机复制)一并保留。临时夹具和草稿在根级 `.tmp/tests/gov*/`，本次检查日志在 `.tmp/tests/gov-final/`，构建输出在 `player/dist/`。这些本机资料不随 Git 交付。

## 验证命令

除最后一行外均从仓库根目录运行。音频检查需要本机媒体齐全。验证提取行为时使用测试夹具，避免覆盖正式清单。

| 适用范围 | 命令 |
| --- | --- |
| 开始与交接 | `git status --short --untracked-files=all`、`git diff --check` |
| 结构与根文档 | `python3 scripts/check_repository.py`，另查变更文档的相对链接 |
| 仓库与发布工具 | `python3 -B -m unittest discover -s scripts/tests`、`python3 -B -m unittest discover -s narration-pipeline/tests` |
| 资产归属与音频 | `python3 scripts/audit_assets.py`、`node player/tools/audit-audio.mjs` |
| Player 工具与构建 | 在 `player/` 运行 `pnpm test:tools`、`pnpm lint`、`pnpm build`，按[验证矩阵](../player/CLAUDE.md#修改与验证)补充针对性测试 |
