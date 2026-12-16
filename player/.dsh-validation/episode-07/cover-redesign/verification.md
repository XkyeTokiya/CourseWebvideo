# episode-07 封面改版样张 · 验证记录（2026-11-30）

## 范围

- 仅第 07 期 `00-cover` 章节真实实现新封面，其它期次与共享运行时未改动。
- 参考图为课件 1.2.2 知识点标题页；内容取自现有 `src/data/cover.json`。
- 用户已确认：先做第 07 期样张，视觉验收后再推广；新封面去掉 lede 摘要句。

## 改动文件

- `episodes/episode-07/src/chapters/00-cover/Cover.tsx`（重写，不再引用共享 CoverSlide）
- `episodes/episode-07/src/chapters/00-cover/Cover.css`（新增，前缀 `.e7-`）
- 未改 `narrations.ts`、`entry.tsx`、共享 `src/`、其它 episode；`narrations.ts` 的既有改动在本次任务前已存在。

## 渲染采集（1920×1080，真实播放器路由）

| 文件 | 状态 |
| --- | --- |
| `state-cover.png` | `/play/episode-07` 首屏（第 0 章封面，step 1，终态） |
| `state-ch1.png` | 按 → 进入第 1 章（封面之后） |
| `state-cover-back.png` | 按 ← 返回封面（重新挂载后的终态） |
| `obs-cover.png` | `/obs/episode-07` OBS 录制画布（1920×1080 原尺寸） |
| `state-entrance-320ms.png` | 入场动画 t=320ms 中间态（暂停采样） |
| `episode-07-cover-final-1920x1080.png` | 交付用封面终态原图（= obs-cover） |
| `compare-reference-before-after.jpg` | 参考图 / 改版前 / 改版后 三联对照 |
| `compare-main-crop.png` | 主区块 1:1 细节对照 |
| `states-montage.jpg` | 封面 / 第 1 章 / 返回封面 / OBS 四态总览 |

## 判定

- `state-cover`、`state-cover-back`、`obs-cover` 三者逐像素一致（maxdiff = 0），说明播放预览、录制画布与后退重进终态一致。
- 版式关键坐标与参考图（换算到 1920×1080）对照：绿色立轨、点号、标题、关键词行、顶部课程行与模块/任务标记均在 ±1–9px 内；点号与关键词行整体宽度比参考图各宽约 7–9px（字体差异，可接受）。
- 主题 token：深海军蓝 `--text`、工业绿 `--accent`、网格 `--surface-pattern` 均为当前主题 `active-identification-note` 自带值，与正文 7 章一致；未硬编码颜色/字体。
- 封面仍为 1 个口播 step（`narrations.ts` 未改），入场动画总时长约 1.1s，远小于封面口播约 14s。
- 底部无页脚、摘要句不上屏；顶部课程/模块/任务为封面内容信息，不是跨章复用 chrome。

## 命令检查（从 player/ 执行）

- `pnpm episode:check`：通过，52 个实例，0 个警告
- `pnpm typecheck`：通过
- `pnpm lint`：0 warnings / 0 errors
- 未运行 `pnpm build`：本次只改实例章节文件，未改共享运行时/主题；如需完整交付可补。

## 边界

- 未提交 Git；未更新 `deliverables/cover-pages/` 图库、zip、校对记录（等验收后再推广）。
- 本目录位于 player 工作区内，因会话沙箱禁止向根级 `.tmp/` 写入；如需归档到 `../.tmp/validation/episode-07/` 可另行移动。
