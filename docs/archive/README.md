# 历史文档索引

这里保留已结束工作的项目状态、上游决策和设计验收记录。现行规范和生产入口见[项目 README](../../README.md)。

| 归档文档 | 记录范围 | 归档前路径 |
| --- | --- | --- |
| [项目制作状态汇报](status/project-status-2026-10-24.md) | 2026-10-24 工作区和各期制作进展 | `docs/project-status-2026-10-24.md` |
| [模块一解耦报告](upstream/module-1-decoupling-report.md) | 2026-07-28，第 01–13 集 | `narration-pipeline/docs/governance/module-1-decoupling-report.md` |
| [模块二解耦报告](upstream/module-2-decoupling-report.md) | 2026-07-28，第 14–20 集 | `narration-pipeline/docs/governance/module-2-decoupling-report.md` |
| [模块三解耦报告](upstream/module-3-decoupling-report.md) | 2026-07-28，第 21–32 集 | `narration-pipeline/docs/governance/module-3-decoupling-report.md` |
| [模块四解耦报告](upstream/module-4-decoupling-report.md) | 2026-07-28，第 33–42 集 | `narration-pipeline/docs/governance/module-4-decoupling-report.md` |
| [模块五解耦报告](upstream/module-5-decoupling-report.md) | 2026-07-28，第 43–51 集 | `narration-pipeline/docs/governance/module-5-decoupling-report.md` |
| [实例库首页设计验收](player/design-qa.md) | Studio 首页的样张、响应式和交互验收 | `player/design-qa.md` |
| [第 25–51 期选题初审](upstream/topic-reviews/episode-25-51-topic-outline-review.md) | 2026-11-17，保留后来更正的初审判断及依据 | `docs/episode-25-51-topic-outline-review.md` |
| [第 25–51 期口播草稿修改记录](upstream/topic-reviews/episode-25-51-topic-change-record.md) | 2026-11-17，保留局部修改前后文本 | `docs/episode-25-51-topic-change-record.md` |

这些文档于 2026-12-13 按上表迁移。原件可在提交 `46e0401` 按原路径查阅。项目状态汇报、选题初审和草稿修改记录中的链接已按新位置调整，指向 `.tmp/` 的链接依赖本机工作区。模块解耦报告和设计验收记录按原件保留，其中的路径、端口和检查结果以归档前的上下文为准。

当前选题实施状态与事实性修订分别见[实施台账](../episode-25-51-topic-resolution-plan.md)和[内容准确性核查](../episode-33-51-content-accuracy-review.md)。

## Player 历史源码

2026-12-14 归档以下 9 个文件。源码保留原始字节和原路径结构。查看相对引用时，可用提交 `46e0401` 的完整仓库作为上下文。

| 归档内容 | 原路径 |
| --- | --- |
| [早期播放器实现（8 个文件）](player/legacy-code/player/src/player/) | `player/src/player/` |
| [共享运行时的旧主题样式副本](player/legacy-code/player/src/shared/presentation-runtime/styles/tokens.css) | `player/src/shared/presentation-runtime/styles/tokens.css` |

回滚时按表移回两处内容，并在 `player/tsconfig.json` 恢复 `"exclude": ["src/player"]`。核对原路径内容与提交 `46e0401` 一致后，再撤销索引的本节记录。
