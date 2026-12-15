# CourseWebvideo

这里维护一套 51 集课程，从冻结任务包、口播与视觉设计，一直到网页播放器、音频和录屏。上游在仓库根目录工作，下游命令从 `player/` 执行。两边通过每集的 `inputs/` 交接。

[生产流程图](production-pipeline.html) · [Agent 工作规则](CLAUDE.md) · [文件验收与资源](player/docs/production-file-acceptance.md) · [历史索引](docs/archive/README.md)

## 从哪里开始

| 我要做什么 | 先打开 | 接着看 |
| --- | --- | --- |
| 预览已有课程 | [启动 Studio](#环境与本地启动) | [实例目录](player/episodes/) |
| 接手某一集 | [单集检查顺序](#接手一集) | [文件验收与资源](player/docs/production-file-acceptance.md) |
| 修改工具或补测试 | [工具入口与验证](#修改工具) | [Player 验证矩阵](player/CLAUDE.md#修改与验证) · [上游测试](narration-pipeline/CLAUDE.md#修改与验证) |
| 查课程范围与教学点 | [课程架构](narration-pipeline/docs/governance/course-video-architecture.md) | [教学点映射](narration-pipeline/docs/governance/episode-teaching-point-mapping.md) |
| 准备口播、A-page 或视觉粗设 | [上游约束与发布清单](narration-pipeline/CLAUDE.md) | [上游技能](.agents/skills/) |
| 做计划、章节或音频 | [Player 执行契约](player/CLAUDE.md) | [下游制作 Skill](player/.agents/skills/web-video-presentation/SKILL.md) |
| 构建、录制与交付 | [媒体布局](player/docs/media-build-layout.md) | [OBS 录制](player/docs/obs-browser-source.md) · [正式交付](player/deliverables/) |
| 核对仓库整理结果 | [回归与交接记录](docs/repository-plan.md#回归与交接记录) | [路径分级与资产盘点](docs/repository-maintenance.md) |
| 新增文件、整理目录 | [文件与输出位置](CLAUDE.md#文件与输出位置) | [仓库检查](#仓库检查) |

Agent 从[根规则](CLAUDE.md)确定阅读范围。上游、下游和受委派的单项任务各有入口。浏览器可直接打开本地 `production-pipeline.html` 查看交接与批准节点。

## 环境与本地启动

播放器使用 React、TypeScript、Vite 和 pnpm。锁定依赖要求 Node.js `^20.19.0 || >=22.12.0`。完整工具测试还需要 Node 支持 `--test-isolation=none`。项目未在 `engines` 或 `packageManager` 中锁死版本。上游工具和仓库检查使用 Python 3，预览只需要播放器环境。

从仓库根目录执行以下命令。已有依赖且锁文件未变时可直接在 `player/` 运行 `pnpm dev`。

```sh
cd player
pnpm install --frozen-lockfile
pnpm dev
```

打开 [Studio](http://127.0.0.1:5174)，以终端输出地址为准。选中第 01 集，点击“打开预览”，确认进入 `/play/episode-01`，能看到画面并切换步骤。若实例列表或入口异常，在 `player/` 运行 `pnpm episode:check`。`planned` 只展示待制作状态，不能播放。

## 接手一集

以 [episode-01](player/episodes/episode-01/) 为例。下表路径相对 `player/episodes/<id>/`，命令中的 `episode-XX` 请替换为实际编号。

| 顺序 | 核对文件 | 能确定什么 |
| --- | --- | --- |
| 1 | [project.json](player/episodes/episode-01/project.json) | 实例标识、主题与制作状态。另查本次任务范围和已有批准 |
| 2 | [inputs/](player/episodes/episode-01/inputs/) | 已发布的内容与报告。按[发布清单](narration-pipeline/CLAUDE.md#产物与发布)核对版本和批准依据 |
| 3 | [script.md](player/episodes/episode-01/script.md) 和 [outline.md](player/episodes/episode-01/outline.md) | Phase 1 计划进度。缺一份或中途中断时先查 [runner 恢复说明](player/docs/courseplay-phase1-runner.md) |
| 4 | [src/entry.tsx](player/episodes/episode-01/src/entry.tsx) 和 [章节目录](player/episodes/episode-01/src/chapters/) | 实际注册的章节、画面和分步口播。核对第 1 章完整版本的验收结果 |
| 5 | [audio-segments.json](player/episodes/episode-01/audio-segments.json) 与 `media/audio/` | 核对分段文本、音频批准及本机媒体。仅凭 Git 检出内容无法判断音频是否齐全 |

待制作实例可以只有 `project.json`。遇到缺失输入、计划不一致或批准范围不明确，先解决对应问题。下游不能从任务包、草稿或历史文件补写正式输入。

第 01 集可用于查看既有产物。它和另外 7 集使用[旧版输入](docs/repository-plan.md#回归与交接记录)，重新生成计划前需先核对版本。

接手时在 `player/` 运行 `pnpm episode:check`，核对实例结构。需要检查本机音频时，回到仓库根目录运行 `node player/tools/audit-audio.mjs`，按期号查看异常。修改后按[验证矩阵](player/CLAUDE.md#修改与验证)复查。

## 正式输入与阶段

1. **上游创作**　从[只读任务包](narration-pipeline/episodes/)提炼 Brief。用户批准正文和封面口播后，正文编译为 [A-page v6](.agents/skills/rewrite-course-narration/references/a-page-v6-author-contract.md)。[封面口播](.agents/skills/rewrite-course-narration/references/cover-narration-v1-author-contract.md)独立成段，时长 12–20 秒，不进入正文 Nx。
2. **正式发布**　[视觉粗设 v4](.agents/skills/design-course-visual-rough/references/visual-rough-v4-author-contract.md)通过验证并获用户批准后，核对四份内容和三份最终报告。内容包括两份批准口播、A-page 和视觉粗设。报告用于追溯验证结果。旧实例缺少封面口播时可沿用 15 秒静默封面。
3. **计划与章节**　Phase 1 runner 成对管理计划。用户通过 Checkpoint Plan 后制作完整第 1 章，验收后再继续。需要分派单章时可生成 [handoff v4](player/docs/courseplay-handoff-v4-author-contract.md)。
4. **音频与交付**　根据章节的 `narrations.ts` 提取分段。Checkpoint Audio 确认是否合成及分段文本，再按选择制作音频、录制和验收。

## 目录与数据流

| 归属 | 长期保存的位置 | 使用边界 |
| --- | --- | --- |
| 课程与制作规范 | [上游治理](narration-pipeline/docs/governance/) · [阶段提示词](docs/production-stage-prompts.md) · [分集提示词](docs/production-prompts/README.md) | 分集页保留任务包和本集约束，共用流程见阶段模板 |
| 实例与共享资源 | [课程实例](player/episodes/) · [标准封面](player/episodes/_shared/covers/) · [设计参考](player/episodes/episode-design-reference/README.md) | 课程统计按 01–51 编号。`_shared` 存共享资源，设计参考可播放，单独计数 |
| 播放器开发 | [共享源码](player/src/) · [工具](player/tools/) · [模板](player/templates/) · [制作技能](player/.agents/skills/) | Studio、运行时、主题与脚手架由播放器统一维护 |
| 素材与交付 | [教材重绘清单](generated/textbook-redraws/REDRAW-MANIFEST.md) · [封面校对](player/deliverables/cover-pages/index.html) · [封面口播](player/deliverables/cover-narration/README.md) | 已跟踪的重绘图、交付资产与批准记录需要保留。单独核对本机音视频 |
| 过程与历史 | [临时分区](CLAUDE.md#文件与输出位置) · [归档索引](docs/archive/README.md) | 草稿、报告、构建与历史记录各有去处。当前生产只用正式输入 |

## 修改工具

| 改动范围 | 工作目录与入口 | 验证 |
| --- | --- | --- |
| 播放器工具 | 在 `player/` 从 [package.json](player/package.json) 找到 [tools/](player/tools/) 中的实现，在 [tools/tests/](player/tools/tests/) 补回归用例 | `pnpm test:tools`、`pnpm lint`，再用隔离实例验证受影响命令。构建相关改动加跑 `pnpm build` |
| 上游制作与发布 | 在仓库根目录查[上游脚本](narration-pipeline/scripts/)和[阶段工具](.agents/skills/) | 按[上游验证说明](narration-pipeline/CLAUDE.md#修改与验证)选择对应测试。发布检查使用文档中的 `--dry-run` |
| 仓库检查与盘点 | 在仓库根目录查 [scripts/](scripts/) 和 [scripts/tests/](scripts/tests/) | `python3 -B -m unittest discover -s scripts/tests`，再运行下方仓库检查 |

## 仓库检查

整理目录、备份媒体或换机前，先查[路径分级与资产盘点](docs/repository-maintenance.md)。音频清单与播放器注册路径需要单独核对。

在仓库根目录运行。检查只读，不需要安装播放器依赖。

```sh
python3 scripts/check_repository.py
git status --short
```

[检查脚本](scripts/check_repository.py)按编号匹配任务包和实例，检查状态、播放入口和计划是否成对，按上游发布工具的文件名统计齐备情况。分阶段发布和旧集缺项只作提示。它还核对根文档的本地链接、pnpm 脚本名及流程页发布清单。通过检查仍需核实内容、用户批准和播放效果。

## 常用命令

以下从 `player/` 执行。按[改动类型](player/CLAUDE.md#修改与验证)选择检查。

| 命令 | 用途 |
| --- | --- |
| `pnpm episode:check` | 校验实例和章节数据 |
| `pnpm typecheck`、`pnpm lint` | 检查共享代码。当前两者均未覆盖全部章节源码 |
| `pnpm test:tools` | 运行工具链回归测试 |
| `pnpm build`、`pnpm build:inspect` | 前者包含实例检查、类型检查、构建和产物检查。后者单独检查已有 `dist/` |
| `pnpm themes:list`、`pnpm --silent themes:list -- --json` | 查看可用主题或获取结构化元数据 |
| `pnpm courseplay:phase1 -- --help` | 查询计划参数。可选交接包见 [handoff 契约](player/docs/courseplay-handoff-v4-author-contract.md) |
| `pnpm cover:narration -- --episode episode-XX --check` | 核对封面接入。去掉 `--check` 将更新封面口播、outline 和入口回退配置 |
| `pnpm audio:providers`、`pnpm audio:extract -- --episode episode-XX` | 列出提供方或提取单集分段。提取会覆盖该集 `audio-segments.json`，务必指定期次 |

新建或恢复计划时，按 [Phase 1 runner 最小流程](player/docs/courseplay-phase1-runner.md#最小流程)选择命令。已有计划先查状态，避免覆盖进度。
