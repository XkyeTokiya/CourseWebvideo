# 无人值守上游制作任务规范（单期）

> 历史批次记录。下文的状态和授权仅对应当时的任务。恢复工作时保留适用的分集决定，按[单集接手顺序](../../README.md#接手一集)复核现状，按[上游契约](../../narration-pipeline/CLAUDE.md)确认批准与发布范围。

本文件是「无人值守批量制作剩余 EP」的实际任务要求，供 Lead 与 upstream worker 使用。
启动方式、用户授权、团队协议和 Git 归属在启动提示词中，不在本文件。

## 运行参数（由 Lead 在任务 description 中给出）

- 期号、冻结任务包路径、work dir（默认 `.tmp/work/narration-pipeline/<id>/`）
- 批准依据：用户批次授权（引用启动提示词原文，写进报告）
- 冲突策略：A（默认，现稿事实口径继续，任务包标注待协调）或 B（阻塞该期）
- Git：Lead 负责提交，worker 不执行 git
- 现有产物：Brief、连续稿、stage0-conflicts、旧审查与批准记录

## 适用范围

单期上游，阶段 01→02→04→05→06→10，止于 player inputs 五件套发布并通过验证。
不做 Player Phase 1/12/17，不做音频、TTS、录屏、后期。

## 执行依据

- `CLAUDE.md`、`narration-pipeline/CLAUDE.md`
- `.agents/skills/rewrite-course-narration/SKILL.md` 及其 Brief 契约、A-page v6 作者契约、canonical example 与模板
- `.agents/skills/polish-stage1-narration/SKILL.md`
- 进入 visual rough 时再读 `.agents/skills/design-course-visual-rough/SKILL.md` 及其契约
- 制作编排：`docs/episode-25-51-topic-resolution-plan.md` 中本期记录（只用于编排，不作为 Stage 1 事实输入）

## 总则

- 一次只做本集；不跨集推导内容、数值或结构。
- 冻结任务包只读；不修改、不替代、不为通过验证改口径。
- 批准不能由机器验证代替；本批次的批准依据是用户批次授权，须如实标注。
- 以文件真实存在且完成标准满足为结束；调研、计划不算完成。
- 前置缺失或冲突未决策时，记录阻塞并继续其他期，不用假设补齐。
- 不覆盖其他 worker 的文件，不清理他人产物。

## 阶段 01 · 确认状态与恢复点

1. 确认当前分支为制作分支（`${episodeBranch}`），检查 git status 与 worktree。
2. 检查本期已有：work dir 内 Brief／连续稿／冲突台账／批准记录／A-page／rough，以及 `player/episodes/<id>/inputs/`、`script.md`、`outline.md`、`src/`。
3. 判断恢复点：已有适用连续稿 → 从阶段 04 开始；已有批准文本 → 从 06；已有通过验证的 A-page 和 rough → 从 10。不重新生成已有且适用的产物。
4. 读取本期处理记录与未决项，向 Lead 报告恢复点和计划。

## 阶段 02 · 生成 Brief 与连续稿（只在缺失时执行）

1. 只读冻结任务包，按 Brief 契约生成 `narration-brief.json`。
2. 内容义务与静默护栏进入 Brief；职责、事实边界或口播边界冲突写入 `stage0-conflicts.json`，该文件只供编排/决策，永远不交给 Stage 1 写作者。
3. 只以 `narration-brief.json` 和 Skill 的 stage1 短 Prompt 为输入生成连续稿；任务包、旧稿、台账、冲突文件不得进入写作上下文。
4. 按 Brief 逐项回读，修正遗漏、越界和断裂；不输出 Nx、A 页面、分隔线或创作说明。
5. 已有适用草稿时不重新生成，不覆盖草稿和 Brief。

完成标准：Brief 区分内容义务、静默护栏与上游冲突；连续稿覆盖 Brief 的学习内容义务；未明确给定长度范围时不自行设定数值目标。

## 阶段 04 · 朗读式润色

1. 按 polish skill“连续稿模式”完整通读，先给“红线清理”和“常规朗读润色”两份清单；按运行参数中的批次授权视为已确认，未覆盖项记录后按最小改动处理，不逐期等待。
2. 修改只限清单范围；不改叙事结构、不新增事实、不替换案例、不改受保护术语。
3. 回读全文，检查句法、搭配、指代、专业关系、停顿、信息密度、衔接、重复和收束。
4. 事实或职责冲突单独记录，不以润色替代决策。

## 阶段 05 · 红线审查与批准

1. 按 polish skill 的红线定义、二次扫描和独立口播测试审查连续稿，并检查是否超出 Brief 的事实、术语和范围。
2. 核对本期台账状态、内容义务、事实冲突和版本摘要；旧审查摘要与现稿不一致必须重审。
3. 有红线：按红线清单清理后复审，不保留同义改写。
4. 有内容义务缺口或事实冲突：
   - 策略 A：以现稿已核实的一手资料口径为准，任务包只读，冲突写入报告与 `stage0-conflicts.json`，标注“任务包待协调”，继续放行；
   - 策略 B：保持待决，不写 `approved-spoken-text.txt`，任务标 blocked 上报。
5. 批准：按运行参数中的“用户批次授权”视为当前版本已获批准，把连续稿原样写入 `approved-spoken-text.txt`，并在报告写明“批准依据：用户批次授权，非逐期审阅”。

完成标准：`approved-spoken-text.txt` 与获批连续稿完全一致；红线清零；冲突有记录或已阻塞。

## 阶段 06 · 编译 A-page v6 与 visual rough v4

1. 以 `approved-spoken-text.txt` 为口播母版，结合只读任务包编译 A-page v6；生成 compile trace 并执行 A-page 公开验证入口，未通过时只按 error index 查码修正。
2. A-page 完成标准：验证报告 `compile_coverage.coverage_passed=true` 且 `failures=[]`；compile trace 的 `unresolved=[]`。
3. A-page 通过后再读 visual rough skill，基于已验证 A-page 生成 visual rough v4 draft，执行其公开验证入口，状态保持 draft。
4. 不改写 `approved-spoken-text.txt` 和任务包；五产物留在 work dir，不发布。

## 阶段 10 · 发布正式 inputs

1. 复核五个产物与验证结论；向 Lead 提交待发布清单（文件、A-page 页数、rough 状态、目标 inputs 路径）。
2. 由 Lead 确认批次授权后，worker 执行：

   ```sh
   python narration-pipeline/scripts/publish_handoff.py --episode <id> \
     --source-dir .tmp/work/narration-pipeline/<id> --player-root player --dry-run
   ```

   核对清单后执行不带 `--dry-run` 的发布。

3. 将 work 中 visual rough 设为 approved/production，刷新对应验证报告后再发布一次，确保 inputs 内报告与发布版本一致。
4. 不执行 git 操作；把待提交路径和验证结论交给 Lead。

## 产物清单

work dir：`narration-brief.json`、`stage1-continuous-draft.md`、`approved-spoken-text.txt`、`<id>-a-page.json`、`<id>-a-page-validation.json`、`<id>-b-to-a-compile-trace.json`、`<id>-visual-rough.md`、`<id>-visual-rough-validation.json`。

`player/episodes/<id>/inputs/`：`approved-spoken-text.txt`、`<id>-a-page.json`、`<id>-a-page-validation.json`、`<id>-visual-rough.md`、`<id>-visual-rough-validation.json`。

## 完成标准

- inputs 五件套齐备，两份 validation 报告为通过，rough 为 approved/production。
- compile trace 未进入 inputs；`.tmp` 文件未被当作正式输入。
- 冲突已记录（策略 A）或已阻塞（策略 B）；批准依据已写入报告。
- 已向 Lead 报告，等待 Lead 提交。

## 单期报告格式

- 状态：completed / blocked
- 恢复点与执行阶段
- 五件套路径 + 两份验证结论
- 红线与内容义务处理摘要
- 冲突：编号、内容、处理策略
- 批准依据引用
- 待决项（如有）
