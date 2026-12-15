# CourseWebvideo 仓库工作规则

本仓库只有一个 Git 根。本文负责跨目录任务、批准边界和文件管理。日常导航见 [README](README.md)，阶段字段、模板与错误码由对应 Skill 和作者契约定义。以下路径相对仓库根目录。

## 工作入口与阅读规则

开始时运行 `git status --short`，确认任务所属模块、期次、允许修改的文件、已有改动和验收要求。先核对所需正式输入及适用于当前版本的批准，再执行依赖它们的操作。

| 任务 | 主 Agent 必读 | 命令位置 |
| --- | --- | --- |
| 上游内容或工具 | 本文和[上游约束](narration-pipeline/CLAUDE.md) | 仓库根目录 |
| 下游制作或开发 | 本文和 [Player 执行契约](player/CLAUDE.md) | `player/` |
| 跨模块变更 | 本文、两侧 CLAUDE 和受影响的阶段契约 | 各自工作目录 |
| 文档维护 | 本文、受影响文档及其规则来源 | 对应文档所在模块 |

完整阅读适用文件，不依赖宿主自动加载。已在同一上下文读完且未变的内容可以复用。切换阶段补读所需材料，文件已变或无法确认时重读。纯文档调整无需启动内容生产。

委派时交代任务身份、涉及期次、可改范围、验收要求和已有批准。明确受委派的下游 subagent 以 [Player 执行契约](player/CLAUDE.md)为唯一需主动读取的 CLAUDE 入口，仍须遵守已加载的适用规则。跨模块决策、批准冲突和范围变化交回主 Agent。交接只传所需材料，不默认复制全部对话。

## 任务路由

| 当前工作 | 阶段入口 |
| --- | --- |
| Brief、正文与封面口播、批准稿、A-page v6 | [rewrite-course-narration](.agents/skills/rewrite-course-narration/SKILL.md) |
| Stage 1 口播润色 | [polish-stage1-narration](.agents/skills/polish-stage1-narration/SKILL.md) |
| 中文表达自然度 | [humanizer-zh](.agents/skills/humanizer-zh/SKILL.md) |
| visual rough v4、视觉结构 | [design-course-visual-rough](.agents/skills/design-course-visual-rough/SKILL.md) |
| 计划、presentation、章节与验收 | [web-video-presentation](player/.agents/skills/web-video-presentation/SKILL.md) 和[文件验收入口](player/docs/production-file-acceptance.md) |
| 工具、运行时、配置 | 所属模块契约、实现与测试。涉及生产行为时补读阶段 Skill |

使用 Skill 前完整阅读其 SKILL.md，按要求加载 references、examples 和模板。用户点名的 Skill 必须使用，缺失时说明阻塞。创作依据公开契约，不能靠实现推断规则。工具维护可检查实现与测试，不擅自改变生产契约。历史报告、taste 记录、提示词快照和临时文件均不能覆盖现行规则。

## 数据流与批准

| 环节 | 权威文件与操作边界 | 用户放行 |
| --- | --- | --- |
| 口播 | `narration-pipeline/episodes/` 下的冻结任务包是唯一原始事实源，只读。批准前不得生成两份批准稿或进入 A-page | ① 正文和封面口播 |
| 编译与发布 | A-page 仅编译正文。视觉粗设验证并获批后才能改为 approved。按[上游清单](narration-pipeline/CLAUDE.md#产物与发布)发布内容和对应最终报告 | ② visual rough |
| 计划 | 下游从 `player/episodes/<id>/inputs/` 读取正式内容。runner 按 A 成对维护 `script.md` 与 `outline.md`，两者是唯一持久计划状态 | ③ Checkpoint Plan |
| 章节 | 计划通过后制作完整第 1 章，验收通过后继续。可选 `.handoffs/` 只作单章缓存 | ④ 第 1 章完整版本 |
| 音频 | 从章节 `narrations.ts` 提取分段，合成前核对文本。按任务要求录制并交付 | ⑤ Checkpoint Audio，确认是否合成及分段内容 |

新生产交接核对四份内容（正文口播、封面口播、A-page v6、visual rough v4）和三份最终通过报告。报告供验收追溯，不作章节素材或 Phase 1 运行依赖。封面独立于正文 Nx，旧集缺封面口播时保留静默兼容。

机器检查、文件存在和实例状态都不能替代用户批准。沿用对当前内容仍有效的批准。输入缺失、批准不一致或契约冲突时，列出具体文件、差异和受阻步骤，暂停依赖该问题的工作。下游不得从草稿、归档或任务包补齐语义，也不得反向改写任务包。

## 文件与输出位置

先查所属模块入口、同类文件和模板。正式实例、计划、主题和媒体遵循 [Player 目录契约](player/CLAUDE.md#目录契约)。维护说明随模块存放，跨模块说明放 `docs/`。按主题命名，阶段快照才用日期。现行规则在原契约维护，其他入口链接过去。

| 文件用途 | 写入位置 | 保留与提交 |
| --- | --- | --- |
| 上游 Brief、草稿、compile trace | `.tmp/work/narration-pipeline/<id>/` | 本期恢复材料，不发布、不提交 |
| 下游候选、制作中间文件 | `.tmp/work/player/<id>/` | 每期一个工作目录，确有并行尝试再加 `attempt-*` |
| 日志、PID、watch 输出 | `.tmp/runtime/<service>/` | 本地运行数据 |
| 中间或失败报告、截图、试录 | `.tmp/validation/<id>/` | 与正式发布报告分开 |
| 临时夹具和备份 | `.tmp/tests/<task>/` | 正式回归用例留在对应工具的 tests 目录 |
| 标准构建和交接缓存 | `player/dist/`、`player/episodes/<id>/.handoffs/` | 由工具生成，不提交 |
| 正式录屏、成片与批准记录 | 任务指定的交付位置，已有交付见 [deliverables](player/deliverables/) | 未指定时先放本期 work 目录，交付时说明路径并保留 |
| 可追溯的历史文档与旧源码 | [docs/archive/](docs/archive/README.md) | 保留原路径、迁移说明及恢复依据，与原路径变更一并审查 |
| 本地封存包 | `.tmp/archives/<archive-id>/` | 不提交。未经用户明确授权，不读取或解压 |

手工临时文件只放上述根级 `.tmp/` 分区，禁止写到其顶层或新建子项目 `.tmp/`、`output/`。工具自管缓存与发布暂存遵循实现。不要沿用旧的 `player/.phase1-work/`、`player/.dsh-validation/` 写新任务。已有脚本、候选稿和验证证据在核清用途前保留原位。

## 路径变更与资产保护

迁移或清理前按[路径分级与资产盘点](docs/repository-maintenance.md)核对依赖、Git 覆盖和本机媒体。

- **保持生产入口稳定。** 上游脚本可能按父目录层数定位同级 Skill，发布工具按 `player/episodes/<id>/inputs/` 写入。播放器工具依赖当前工作目录，媒体由动态匹配加载。仅改导航时保持实际路径不变。
- **区分实例用途。** 课程按 `episode-01` 至 `episode-51` 与任务包对应。`episode-design-reference` 是独立可播放参考，`_shared` 只存共享资源。批量操作先核对工具的选择范围。
- **迁移前查消费者。** 同查两侧活跃 Skill、references、templates、脚手架、脚本、配置、测试和发布或交付入口。除显式路径外检查 glob、相对路径与工作目录。记录原路径、恢复方法和受影响命令，迁移后复查旧引用。标明历史语境的记录可以保留旧路径。
- **按用途决定去留。** 根级 `generated/` 只保留本机生成副本和语音资料，不提交。教材重绘图随各章 `assets/` 纳管，更新[图位清单](docs/textbook-redraws.md)时直接链接章节文件。本机语音标识、源媒体、配置、审批记录和交付资产分别核对来源、备份和可见范围。Git 忽略只影响跟踪，不能证明文件有备份或能重建。

## 修改与 Git

1. **限定差异。** 保留他人改动。核对 `git diff`、`git diff --cached` 和未跟踪文件，必要时用 `git check-ignore -v -- <路径>` 查规则。只提交本任务明确修改的路径，不提交凭据、令牌、`.env`、依赖、构建、缓存、`.tmp/` 或本地封存包。
2. **按影响验证。** 根文档或目录调整从根运行 `python3 scripts/check_repository.py` 和 `git diff --check`，另查语义、命令参数和页面显示。工具、内容或路径变更执行[上游测试](narration-pipeline/CLAUDE.md#修改与验证)和 [Player 验证矩阵](player/CLAUDE.md#修改与验证)中受影响的项目。静态盘点不能替代这些测试。
3. **交接和归档。** 说明正式产物、批准依据、验证结果、未结事项及恢复位置。只归档已结束、退出活跃流程且仍有追溯价值的资料。待确认文件保留原位。
4. **限定清理。** 先核对重建命令、源文件、消费者和备份。正式发布且确认无需恢复后，只清理本任务的 work 子树。不要顺带清理其他任务、runtime、validation、tests 或 archives。
