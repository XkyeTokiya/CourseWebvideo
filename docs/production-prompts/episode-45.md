# episode-45 · 二级节点如何持续运营：服务、人员与报告机制

基准：[production-stage-prompts.md](../production-stage-prompts.md)。生成日期：2026-09-30。

- 只执行本集当前选定阶段；从阶段 01 核实恢复点，再按需逐段复制提示词，不一次执行全部阶段。
- 冻结任务包：[episode-45-secondary-node-operations-service-personnel-reporting-task-package.md](../../narration-pipeline/episodes/module-5-node-construction-operation/episode-45-secondary-node-operations-service-personnel-reporting-task-package.md)。
- 生成时 Player 状态：`planned`；正式 inputs、script.md、outline.md、src/ 均未制作。执行时重新检查真实产物和批准证据。
- `${repoRoot}` 与 `${episodeBranch}` 是执行时绑定的变量：前者取实际 worktree 的 Git 根目录，后者取前置检查确认的现有制作分支；不要把变量字面量当成路径或分支名。
- 当前分支适用时原地制作；需创建分支或工作树时必须停止请求用户明确确认。用户已给出的且仍适用的阶段批准无需重复请求。

## episode-45-01 · 确认状态并复用制作分支

```text
[episode-45-01] 确认状态并复用制作分支

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
确认当前 episode 的真实工作状态，并为后续制作确认可复用的制作分支 ${episodeBranch}。不额外审核任务包内容。

【执行依据】
先完整阅读 ${repoRoot}/CLAUDE.md。

【需要完成】
1. 检查当前 HEAD、分支、git status、worktree、origin 和 main 的关系。
2. 检查 episode-45 已有的 `.tmp/work/narration-pipeline/episode-45/`、`.tmp/work/player/episode-45/`、`player/episodes/episode-45/inputs/`、`script.md`、`outline.md` 和 `src/`，判断可恢复到哪个阶段。
3. 优先认同并复用包含本集的当前单集或范围分支。当前分支不适用时，查找现有分支与已有 worktree，确认可安全复用的执行位置；只有确实需要创建时才提出方案并停止等待用户确认，不自行创建。

4. 读取 ${repoRoot}/docs/episode-25-51-topic-resolution-plan.md 中本期的处理状态、相邻期边界和未决项；这只用于制作编排，不作为 Stage 1 的额外事实输入。

【完成标准】
- ${episodeBranch} 已存在且其起点明确。
- 已明确当前产物、缺失产物和下一个应执行阶段。
- 没有覆盖用户改动，没有直接修改 main。
- 若需要创建分支或 worktree，本阶段未完成，停在用户确认处；不能把拟建方案报告为已完成。

【结束输出】
只需简要报告：分支状态、工作树状态、产物恢复点、下一阶段。
```

---

## episode-45-02 · 生成连续稿

```text
[episode-45-02] 生成连续稿

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
根据当前冻结任务包生成可进入朗读式润色的自然连续口播稿。

【执行依据】
开始前完整阅读：
- ${repoRoot}/.agents/skills/rewrite-course-narration/SKILL.md
- 该 Skill 在 Brief 和 Stage 1 阶段指定的契约与短 Prompt

【恢复与分集边界】
先检查现有 Brief、连续稿、已有批准及正式输入，并阅读 ${repoRoot}/docs/episode-25-51-topic-resolution-plan.md 的本期记录。已有适用草稿时停止本阶段的重新生成，转入现稿审查或相应恢复点，不覆盖草稿和 Brief；若状态冲突或出现正式输入，先核对保护范围。确需重新生成时保留原文件，并严格遵守 Skill 的隔离规则：Stage 1 写作者只接收 Brief 与短 Prompt，处理台账、旧稿和冲突记录不作为其输入。

【需要完成】
1. 只读 ${repoRoot}/narration-pipeline/episodes/module-5-node-construction-operation/episode-45-secondary-node-operations-service-personnel-reporting-task-package.md，按 Brief 契约生成 ${repoRoot}/.tmp/work/narration-pipeline/episode-45/narration-brief.json。
2. Brief 完成后，只以 narration-brief.json 和 Stage 1 短 Prompt 作为连续稿的内容输入，生成 ${repoRoot}/.tmp/work/narration-pipeline/episode-45/stage1-continuous-draft.md。
3. 根据 Brief 逐项回读连续稿，修正遗漏、越界和明显断裂。

【完成标准】
- narration-brief.json 区分学习者内容义务、Agent 静默护栏和上游冲突。
- stage1-continuous-draft.md 是自然连续口播，适合教师直接朗读，并覆盖 Brief 的学习者内容义务。
- 连续稿不包含 Nx、A-page、分页或创作过程说明。
- 未明确给定长度范围时，不自行设定数值目标。

【结束输出】
报告两个产物路径及仍需决策的上游冲突，然后停止，不提前润色或编译 A-page。
```

---

## episode-45-04 · 连续稿朗读式润色

```text
[episode-45-04] 连续稿朗读式润色

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
对既有连续稿进行最小局部的朗读式润色，使其更容易被教师自然、准确地念出来。

【执行依据】
开始前完整阅读 ${repoRoot}/.agents/skills/polish-stage1-narration/SKILL.md，本阶段使用其“连续稿模式”。

【输入】
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/narration-brief.json
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/stage1-continuous-draft.md

【本期既有处理】
先核对 ${repoRoot}/docs/episode-25-51-topic-resolution-plan.md 中本期状态和已有局部差异，保留已完成的调整及适用的用户决定；对草稿摘要变化后的旧审查，不得当作当前版本已通过。只在 Brief 义务允许时处理重复；事实或职责冲突单独记录，未解决时不以润色替代决策。

【需要完成】
1. 完整通读后，给出“红线清理”和“常规朗读润色”两份清单；沿用适用于本稿和本轮范围的用户既有批量授权，未覆盖且需要确认的项目集中提交，不逐期重复询问。
2. 用户确认或有效的既有批量授权覆盖后，由当前任务的同一 Agent 按授权范围修改原稿。
3. 对修改后全文回读，检查句法、搭配、指代、专业关系、停顿、信息密度、衔接、重复和收束。

【完成标准】
- 只修改用户确认或有效批量授权覆盖的项目；批量处理授权不等于批准连续口播成稿。
- 不改叙事结构、不新增事实、不替换案例、不改受保护术语。
- 红线外壳已删除，替换句没有换一种说法保留内部话语。
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/stage1-continuous-draft.md 已保存确认后的最终修改。

【结束输出】
简要列出已应用的修改和需转交重写阶段的问题。
```

---

## episode-45-05 · 连续稿红线审查与放行

```text
[episode-45-05] 连续稿红线审查与放行

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
审查连续稿的红线、质量、内容义务与事实边界；只有当前版本经用户明确批准且没有未解决冲突时才能冻结放行稿。

【执行依据】
开始前完整阅读 ${repoRoot}/.agents/skills/polish-stage1-narration/SKILL.md，使用其红线定义、二次扫描和独立口播测试。

【输入】
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/narration-brief.json
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/stage1-continuous-draft.md

【本期处理记录】
审查前核对 ${repoRoot}/docs/episode-25-51-topic-resolution-plan.md 中本期状态；待决问题须解决后才能进入放行。

【需要完成】
1. 完整审查连续稿，判断是否包含红线表达、红线的同义改写或无法独立成立的内部话语。
2. 同时检查口播是否超出 Brief 的事实、术语和范围。
3. 核对本期处理台账及当前稿的内容义务、事实冲突和版本摘要；旧审查摘要不一致时必须重新审查。审查通过且用户已明确批准当前版本时，才将连续稿原样写入 ${repoRoot}/.tmp/work/narration-pipeline/episode-45/approved-spoken-text.txt。

【完成标准】
- 有红线、内容义务缺口或事实冲突：明确列出位置与原因，保持待修改或待决；本阶段不直接改稿。
- 无红线且无未解决冲突，但缺少适用于当前版本的用户明确批准：提交可审阅稿和审查结论，停止等待批准，不创建 approved-spoken-text.txt。
- 审查通过且用户已明确批准当前版本：approved-spoken-text.txt 与获批连续稿内容完全一致。

【结束输出】
报告“通过并已冻结”“通过但待用户批准”或“待修改／待决”，附当前版本摘要和必要原因。
```

---

## episode-45-06 · 编译 A-page 与视觉粗设

```text
[episode-45-06] 编译 A-page 与视觉粗设

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
把已放行的连续口播编译为 A-page v6，完成验证后产出与之对应的 visual rough v4 草案。

【执行依据】
先完整阅读：
- ${repoRoot}/.agents/skills/rewrite-course-narration/SKILL.md
- 该 Skill 指定的 A-page v6 作者契约、canonical example 和模板

A-page 通过后，再完整阅读：
- ${repoRoot}/.agents/skills/design-course-visual-rough/SKILL.md
- 该 Skill 指定的 visual rough v4 作者契约、canonical example 和当前 recipe

【需要完成】
1. 以 ${repoRoot}/.tmp/work/narration-pipeline/episode-45/approved-spoken-text.txt 作为口播母版，结合只读任务包编译 A-page v6。
2. 生成 compile trace，并执行 A-page 公开验证入口；未通过时根据 error index 定位并修正。
3. 以已验证的 A-page 生成 visual rough v4 draft，并执行 visual rough 公开验证入口。

【必须产物】
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/episode-45-a-page.json
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/episode-45-a-page-validation.json
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/episode-45-b-to-a-compile-trace.json
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/episode-45-visual-rough.md
- ${repoRoot}/.tmp/work/narration-pipeline/episode-45/episode-45-visual-rough-validation.json

【完成标准】
- A-page 满足 `coverage_passed=true`、`failures=[]`、`unresolved=[]`。
- visual rough 验证通过，状态仍为 draft。
- approved-spoken-text.txt 和任务包没有被改写。
- 所有产物仍在 ${repoRoot}/.tmp/work/narration-pipeline/episode-45，未发布到 player inputs。

【结束输出】
报告 A-page 页数、两项验证结论和五个产物路径，然后停止。
```

---

## episode-45-10 · 用户授权并发布正式 inputs

```text
[episode-45-10] 用户授权并发布正式 inputs

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
在用户明确授权后，将已通过验证的口播、A-page 和 visual rough 发布为 Player 正式输入。

【执行依据】
开始前完整阅读：
- ${repoRoot}/.agents/skills/rewrite-course-narration/SKILL.md
- ${repoRoot}/.agents/skills/design-course-visual-rough/SKILL.md
- 两个 Skill 指定的发布与停止规则

【授权前】
1. 核对阶段 06 的五个产物和验证结论。
2. 向用户展示待发布文件、A-page 页数、visual rough 状态和目标 inputs 路径。
3. 等待用户明确授权。授权前不写入 inputs。

【授权后】
1. 由当前任务的同一 Agent 将 visual rough 设为 approved/production，并刷新必要验证。
2. 通过 ${repoRoot}/narration-pipeline/scripts/publish_handoff.py 发布正式文件。
3. 在 ${episodeBranch} 提交并 push 本次 inputs 改动。

【必须产物】
player/episodes/episode-45/inputs/ 中：
- approved-spoken-text.txt
- episode-45-a-page.json
- episode-45-a-page-validation.json
- episode-45-visual-rough.md
- episode-45-visual-rough-validation.json

【完成标准】
- 用户已明确授权。
- 五个正式文件齐备、来源一致且验证通过。
- visual rough 为 approved/production。
- compile trace 仍保留在 `.tmp/work/narration-pipeline/episode-45/`，未进入 inputs。
- 改动已 push 到 ${episodeBranch}。

【结束输出】
报告用户授权、发布文件、验证结论和分支提交。
```

---

## episode-45-12 · Player 计划、首章制作与验收修改

```text
[episode-45-12] Player 计划、首章制作与验收修改

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
由同一 Agent 在当前任务中完成 Player Phase 1、Checkpoint Plan、第 1 章完整实现，并持续根据用户反馈修改至首章验收通过。

【执行依据与上下文】
首次进入本任务时完整阅读 ${repoRoot}/player/.agents/skills/web-video-presentation/SKILL.md，再按当前阶段读取明确要求的材料。同一上下文内已完整读取且未变化的规则、参考文档和主题不重复读取；新上下文、文件变化或无法确认已读取时才补读。本阶段以此替代引用材料中的“每章/每次修改前全文重读”要求，其余创作与验收约束继续有效。
单章实现和修改只加载当前 A-page 的 guidance、beats、presentation、当前 outline 章节块、目标代码及必要的首章风格参考。使用现有 compact handoff 或从已验证正式输入提取的等价章节切片，不再次加载整集输入和无关章节。handoff 不替代正式输入 preflight，也不会清除已有会话历史。
已有且仍适用的用户批准直接沿用。恢复或压缩上下文时仅保留正式产物路径、当前章节、批准依据、有效验证结论和未解决问题，不复制完整工具历史。不要为节省上下文擅自创建新聊天或中断已授权制作。

【工具调用与问题定位】
同一目标下可安全合并的只读检查合并执行，只返回必要结果；有依赖或需要观察结果才能决定下一步的操作保持顺序。
浏览器检查先按“章节—step—验收项”明确本轮覆盖范围。需要截图时，用一次脚本或批量工具连续完成多个状态的导航、等待稳定和截图，再拼成标注章节与 step、细节可读的总览图集中查看；画面过多时可将同一批拆成多张拼图。禁止逐张截图、查看后再截下一张；无法批量采集或拼合时报告截图验证未完成。按章节检查关键状态、受保护文字与关系、显隐时机和终态，复验只收集受影响及必要相邻状态；不机械逐拍截图，也不以抽样替代契约要求的覆盖。
定位、尺寸、遮挡或布局异常先测量 bounding box、computed style、包含块及当前 step/state，再修改并复验。同一问题连续两次修改未解决时，先补充诊断证据，不继续试探性改样式。
代码、运行状态及检查依赖未变化且证据仍有效时不重复检查；有变化时按适用契约运行必要验证，只返回失败项和必要摘要。

【审查与范围】
默认作者自检；独立 reviewer 仅在用户明确要求或具体高风险问题需要独立判断时启用，并说明风险和有界审查范围。此项替代引用材料中默认逐章启动 reviewer 的要求，不取消必要的代码和视觉验证，也不改变已选开发模式。
修复契约违例、内容错误、布局缺陷和用户反馈；没有明确缺陷或反馈时，不自行增加构图重设计或审美润色轮次。

【第一段：Player 计划】
1. 在 ${repoRoot}/player 对正式 inputs 执行 Courseplay preflight。
2. 使用 phase1 runner 的 init、逐 A commit-chapter 和 finalize 完成 script.md 与 outline.md。
3. 整理稿子、Outline、主题、素材和开发模式五项 Checkpoint Plan，等待用户确认。

【第二段：首章制作】
获得 Checkpoint Plan 确认后：
1. 写入已确认的主题和开发模式。
2. 首章制作使用第 1 个 A-page 的 compact handoff 或从已验证正式输入提取的等价章节切片；按需调用现有 handoff 命令，不重新读取已加载的整集材料。
3. 综合 guidance、beats 和 presentation 完整实现第 1 章的 TSX、CSS、narrations.ts 和必需素材。
4. 运行 `pnpm episode:check && pnpm typecheck && pnpm lint`。
5. 提供预览方式和验收要点，等待用户验收。

【第三段：反馈修改】
用户提出问题时，先明确修改项和复验项，由当前同一 Agent 修改最小范围。只检查本次修改及依赖影响，保留仍有效的既有验证结果，按适用契约运行必要检查；未涉及的已通过部分不主动重新设计。报告本轮修改、复验证据和待用户判断项，等待验收；直到用户明确通过，随后结束首章修改，不自行开启下一轮优化。

【必须产物】
- player/episodes/episode-45/script.md
- player/episodes/episode-45/outline.md
- 已确认的 project.json 主题与状态
- 第 1 章的完整代码、narrations.ts 和素材

【完成标准】
- script.md 与 outline.md 已由 runner finalize。
- Checkpoint Plan 五项已获用户确认。
- 第 1 章是完整可验收版本，不是骨架版。
- 用户反馈已由当前 Agent 修改并复验。
- 用户已明确表示首章通过。
- 验证命令通过，改动已 push 到 ${episodeBranch}。

【本阶段不做】
不执行 audio:extract、TTS、录屏或后期。不得以文本对账或验收为理由进入这些流程；需要核对口播时直接比较批准文本、script Beat 与 narrations.ts。本阶段音频排除项优先于引用材料中 narrations.ts 修改后运行 audio:extract 的通用要求。
```

---

## episode-45-17 · 第 2～N 章制作、审查与结清

```text
[episode-45-17] 第 2～N 章制作、审查与结清

【分支与工作树前置检查】
先读取实际 Git 根目录作为 ${repoRoot}，检查当前分支、git status 和 worktree。当前非受保护分支若对应 episode-45，或名称中的 EP 闭区间包含本集（如 ep18-30、episode-18-30、codex/ep18-30，允许补零和连字符、下划线分隔），直接确认为 ${episodeBranch}，留在当前分支和 worktree 制作，不新建分支或 worktree。按数字比较并包含两端，不用字符串包含判断；多个冲突范围、倒置范围或无法明确解析时停止请求用户确认。当前分支不适用时，先安全复用现有分支或已有 worktree，多个候选无法唯一确定时停止请求用户选择。复用其他已有 worktree 后，重新读取 Git 根目录，所有后续路径以该目录为准。凡需创建本地分支（包括从远程跟踪分支创建）或 worktree，必须停止，报告原因、拟用名称、起点和路径并请求用户明确确认，确认前不创建、不继续制作。不得覆盖用户改动或在 main 制作；detached HEAD 不算已确认分支。后续写入、提交、push 和 PR 均使用本次确认的制作分支。

【目标】
以已验收首章为当期代码模式参考，按 Checkpoint Plan 确认的开发模式完成剩余章节并结清验收。

【执行依据与上下文】
首次进入本任务时完整阅读 ${repoRoot}/player/.agents/skills/web-video-presentation/SKILL.md，再按当前阶段读取明确要求的材料。同一上下文内已完整读取且未变化的规则、参考文档和主题不重复读取；新上下文、文件变化或无法确认已读取时才补读。本阶段以此替代引用材料中的“每章/每次修改前全文重读”要求，其余创作与验收约束继续有效。
单章实现和修改只加载当前 A-page 的 guidance、beats、presentation、当前 outline 章节块、目标代码及必要的首章风格参考。使用现有 compact handoff 或从已验证正式输入提取的等价章节切片，不再次加载整集输入和无关章节。handoff 不替代正式输入 preflight，也不会清除已有会话历史。
已有且仍适用的用户批准直接沿用。恢复或压缩上下文时仅保留正式产物路径、当前章节、批准依据、有效验证结论和未解决问题，不复制完整工具历史。不要为节省上下文擅自创建新聊天或中断已授权制作。

【工具调用与问题定位】
同一目标下可安全合并的只读检查合并执行，只返回必要结果；有依赖或需要观察结果才能决定下一步的操作保持顺序。
浏览器检查先按“章节—step—验收项”明确本轮覆盖范围。需要截图时，用一次脚本或批量工具连续完成多个状态的导航、等待稳定和截图，再拼成标注章节与 step、细节可读的总览图集中查看；画面过多时可将同一批拆成多张拼图。禁止逐张截图、查看后再截下一张；无法批量采集或拼合时报告截图验证未完成。按章节检查关键状态、受保护文字与关系、显隐时机和终态，复验只收集受影响及必要相邻状态；不机械逐拍截图，也不以抽样替代契约要求的覆盖。
定位、尺寸、遮挡或布局异常先测量 bounding box、computed style、包含块及当前 step/state，再修改并复验。同一问题连续两次修改未解决时，先补充诊断证据，不继续试探性改样式。
代码、运行状态及检查依赖未变化且证据仍有效时不重复检查；有变化时按适用契约运行必要验证，只返回失败项和必要摘要。

【审查与范围】
默认作者自检；独立 reviewer 仅在用户明确要求或具体高风险问题需要独立判断时启用，并说明风险和有界审查范围。此项替代引用材料中默认逐章启动 reviewer 的要求，不取消必要的代码和视觉验证，也不改变已选开发模式。
修复契约违例、内容错误、布局缺陷和用户反馈；没有明确缺陷或反馈时，不自行增加构图重设计或审美润色轮次。

【需要完成】
1. 确认首章已通过用户验收，读取 Checkpoint Plan 选定的 A/B/C 模式。
2. 按该模式逐章获取当前章输入，实现 TSX、CSS、narrations.ts 和必需素材。每章实现与必要自检完成后记录简短结论，再进入下一章；浏览器按章节集中检查并修复，修复后只复验受影响状态和必要的相邻状态，避免跨章反复跳转截图。
3. 每章完成后运行 `pnpm episode:check && pnpm typecheck && pnpm lint`，先修复失败再继续。
4. 按 A/B/C 模式完成逐章或整体验收，并对用户反馈做最小范围修改。
5. 完成后确认 entry.tsx 章节注册、project.json 状态和全集代码验证。

【必须产物】
- 第 2～N 章的完整代码、CSS、narrations.ts 和必需素材
- 更新后的 player/episodes/episode-45/src/entry.tsx
- 状态正确的 player/episodes/episode-45/project.json

【完成标准】
- 所有正文章节均已完整实现。
- 选定模式要求的验收和反馈修改已结清。
- episode:check、typecheck 和 lint 均通过。
- 改动已 push 到 ${episodeBranch}。
- ${episodeBranch} 到 main 的 PR 已创建或更新。

【本阶段不做】
不执行 audio:extract、TTS、录屏或后期。不得以文本对账或验收为理由进入这些流程；需要核对口播时直接比较批准文本、script Beat 与 narrations.ts。本阶段音频排除项优先于引用材料中 narrations.ts 修改后运行 audio:extract 的通用要求。
```
