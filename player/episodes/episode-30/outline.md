# Video Outline

<!-- GLOBAL:metadata:BEGIN -->
> **编译状态**：awaiting-checkpoint-plan
> **主题**：active-identification-note（主动标识工程笔记，已在 Checkpoint 前按用户指定写入；重跑 finalize 会重置为 pending）
> **正文时长**：约 6 分 14 秒
> **章节**：9
> **Base scenes**：9
> **Accent frames**：0
> **Custom scene candidates**：0
> **Narration beats**：32
<!-- GLOBAL:metadata:END -->

## 整集视觉调度

<!-- GLOBAL:schedule:BEGIN -->
| A-page | Base scene | Recipe | Steps | Duration |
|---|---|---|---:|---:|
| A001 | S-A001 — 企业接入任务卡压在纸面左上，四问行在卡下展开并最终占据画面中心 | time-anchor-opening | 3 | ~32s |
| A002 | S-A002 — 三条横向管理带自上而下堆叠，右侧窄栏持续承载共同规律 | layered-bands-with-side-notes | 3 | ~41s |
| A003 | S-A003 — 上方 SNMS 到 BMS 的关系轴，下方申请卡与审核分配卡并排推进，底部一条 takeaway | parallel-cards-with-takeaway | 4 | ~55s |
| A004 | S-A004 — ENMS 到 SNMS 的短程申请轨道，轨道收束后在下半屏展开前缀与层级归属 | linear-steps-to-result | 5 | ~49s |
| A005 | S-A005 — 中央整幅教材图占位（M002）持续在位，右侧窄栏做逐对指认与边界提示 | image-with-reading-notes | 2 | ~19s |
| A006 | S-A006 — 共同起点位在上，左右两条途径卡并列，中部责任判据压在分叉处 | split-compare-with-pivot | 3 | ~34s |
| A007 | S-A007 — 左侧托管卡与右侧自建卡长期并排，底部指向配置卡单列承接边界 | parallel-cards-self-contained | 5 | ~63s |
| A008 | S-A008 — 左侧机制链卡与右侧归属判断卡并排，右卡在收束时压出结论 | split-compare-with-thesis | 2 | ~26s |
| A009 | S-A009 — 左侧回到开场的接入场景图（M003），右侧总结轨由上而下累加，终点落在核心判断 | image-with-summary-rail | 5 | ~55s |
<!-- GLOBAL:schedule:END -->

## 0. cover — 封面（1 silent step · fixed 15s）

<!-- CHAPTER:A001:BEGIN tx=e8020e27884764df -->
## 1. a001 — 接入问题：前缀归谁（3 steps · ~32s）

**A-page / Chapter**：`A001`
**基础场景**：`S-A001` — 企业接入任务卡压在纸面左上，四问行在卡下展开并最终占据画面中心
**页面配方**：`time-anchor-opening`
**核心判断**：前缀从哪里来、向谁申请、谁审核、数据谁管理：顺着申请过程看三级分工。
**结构指纹**：`headline | time-anchor | context-line | scene-image`
**语义关系**：接入需求汇聚为归属四问（R001）
**关系机制**：`premise-to-question` — 任务卡先立住企业对象，视觉权重随后整体转移到四问，问题成为唯一焦点
**持续元素**：标题区、企业接入任务卡、M001 场景图区、四问行
**内容槽位**：headline 承载论点标题；time-anchor 承载企业接入情境；context-line 承载四问；scene-image 承载 M001
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 情境：一家企业准备把一批新产品接入工业互联网标识体系（E009，A001 nx）
- 媒体：`M001` / photorealistic_ai — 企业对象接入准备的工作语境（占位图 `占位图/16-9/M001.png`，待替换为正式生成图）
- 结构：四问分别为前缀来源、向谁申请、谁审核、数据谁管理（S003 exact）
- 边界：不显示真实入口、企业标识或申请表单（C001）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 企业要把一批新产品接入标识体系，先得有身份标识 | `S-A001 · access-demand-stated` (~10s) | 建立标题与企业接入任务卡，M001 场景图落位；四问行尚未展开 |
| 2 | 前缀从哪来、向谁申请、谁审核、数据谁管 | `S-A001 · four-questions-raised` (~12s) | 保持任务卡，四问行在卡下依次出现；视觉中心由“接入”转到四问本身 |
| 3 | 问题不清接入就没有方向，顺着申请过程看三级分工 | `S-A001 · question-dominant` (~10s) | 保持四问行，任务卡弱化为背景；四问收拢为画面主导，并接出“看三级分工”的方向句 |
<!-- CHAPTER:A001:END -->

<!-- CHAPTER:A002:BEGIN tx=e12a8e629661e9f2 -->
## 2. a002 — 三层管理边界（3 steps · ~41s）

**A-page / Chapter**：`A002`
**基础场景**：`S-A002` — 三条横向管理带自上而下堆叠，右侧窄栏持续承载共同规律
**页面配方**：`layered-bands-with-side-notes`
**核心判断**：BMS、SNMS、ENMS 是三层管理边界；上级审核分配，下级提交申请。
**结构指纹**：`headline | ordered-bands | side-notes | boundary | takeaway`
**语义关系**：三层边界承载共同规律（R002）
**关系机制**：`cumulative-assembly` — 三条带位固定，自上而下逐层补齐名称与缩写，右侧窄栏随后把层级关系汇成共同规律
**持续元素**：标题区、三条管理带、带间承接线、右侧规律栏
**内容槽位**：ordered-bands 承载 BMS/SNMS/ENMS 三层；side-notes 承载共同规律；boundary 与 takeaway 按 rough 保持 none
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 三层系统全称与缩写：国家顶级节点业务管理系统 BMS、二级节点业务管理系统 SNMS、企业节点业务管理系统 ENMS（S006）
- 定性：不是并列网页或彼此独立的系统，而是三层管理边界，一层一层承接申请、审核和分配（S007）
- 规律：上下两级之间都有交互，上级负责审核分配，下级负责提交申请（S008 exact）
- 边界：不画成并列网页或独立软件（C002）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 管理侧由三级系统构成：BMS、SNMS、ENMS | `S-A002 · three-bands-laid-out` (~14s) | 建立三条上下堆叠的管理带，本步内自上而下补齐三层名称与缩写 |
| 2 | 不是并列网页或独立系统，而是三层管理边界 | `S-A002 · boundaries-declared` (~13s) | 保持三条带位置不变，在带间补出层级承接线，消解“并列系统”的读法 |
| 3 | 上下两级都有交互，上级审核分配、下级提交申请 | `S-A002 · shared-rule-established` (~14s) | 保持三条带，右侧窄栏落共同规律并标出上下方向 |
<!-- CHAPTER:A002:END -->

<!-- CHAPTER:A003:BEGIN tx=80bf1eff4eb7b8c5 -->
## 3. a003 — 上行：SNMS 向 BMS 申请（4 steps · ~55s）

**A-page / Chapter**：`A003`
**基础场景**：`S-A003` — 上方 SNMS 到 BMS 的关系轴，下方申请卡与审核分配卡并排推进，底部一条 takeaway
**页面配方**：`parallel-cards-with-takeaway`
**核心判断**：SNMS 向 BMS 提交申请并处理对接事项；BMS 先审核、再分配二级前缀。
**结构指纹**：`headline | request-card | review-card | takeaway`
**语义关系**：上行动作引出审核分配（R003，forward）
**关系机制**：`ordered-progression` — 沿同一关系轴把申请卡推进到审核分配卡，再由 takeaway 收住两步分离
**持续元素**：标题区、SNMS—BMS 关系轴、申请卡、审核分配卡、底部 takeaway
**内容槽位**：request-card 承载 SNMS 申请与三项对接事项；review-card 承载 BMS 审核与分配；takeaway 承载审核与分配的责任分离
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 路径约束：企业通过二级节点申请，不直接向上一级跳级申请（S010）
- 上行包：SNMS 向 BMS 提交二级节点申请，并处理前缀解析配置、企业标识前缀的申请与分配、数据备案（S011 exact）
- 结果：BMS 审核后向二级节点分配二级节点标识前缀（S012）
- 分离：审核和分配是两个分开的责任动作（S013 exact）
- 边界：不声称现行审批时限或机构名称（C003）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 企业通过二级节点申请，不跳级 | `S-A003 · route-declared` (~14s) | 建立 SNMS—BMS 关系轴与申请卡位，先标出“企业经二级节点申请”的路径约束 |
| 2 | SNMS 向 BMS 提交申请，并处理三项对接事项 | `S-A003 · uplink-request-assembled` (~26s) | 保持关系轴，申请卡内依次补齐申请动作与三项对接事项，形成完整上行包 |
| 3 | BMS 审核后向二级节点分配二级节点标识前缀 | `S-A003 · prefix-assigned` (~8s) | 关系轴推进到 BMS 侧，审核分配卡落位，标出分配结果 |
| 4 | 审核和分配是两个分开的责任动作 | `S-A003 · two-actions-separated` (~7s) | 保持审核分配卡，把“审核”与“分配”拆成两个并列责任块并分离权重；不新增卡片 |
<!-- CHAPTER:A003:END -->

<!-- CHAPTER:A004:BEGIN tx=5ef4fc9135a5665b -->
## 4. a004 — 下行：企业前缀与层级归属（5 steps · ~49s）

**A-page / Chapter**：`A004`
**基础场景**：`S-A004` — ENMS 到 SNMS 的短程申请轨道，轨道收束后在下半屏展开前缀与层级归属
**页面配方**：`linear-steps-to-result`
**核心判断**：ENMS 向 SNMS 申请企业前缀，SNMS 审核后赋予三级前缀；每层保留审核管理责任。
**结构指纹**：`headline | steps | steps-2 | terminal-result`
**语义关系**：企业申请与上行链相区分（R004，forward），再汇入前缀的层级归属（R005，convergent）
**关系机制**：`ordered-progression` — 申请步沿轨道推进到授予结果，随后在同一画面下方展开前缀范围与逐层责任
**持续元素**：标题区、申请轨道、与上行链的区分标注、前缀归属区
**内容槽位**：steps 承载 ENMS 申请与 SNMS 审核授予；steps-2 承载与上行链的区分；terminal-result 承载前缀范围与逐层责任
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 下行申请：企业通过自己的 ENMS，向所在二级节点的 SNMS 申请企业标识前缀（S015 exact）
- 授予：SNMS 完成审核后向企业赋予标识三级前缀（S016）
- 区分：这段申请与二级节点向上申请是两段不同的关系（S017）
- 前缀语义：规定谁能在什么范围内继续往下组织标识；BMS 把二级范围交给 SNMS，SNMS 再把企业范围交给企业节点（S018）
- 归属：每层保留自己的审核与管理责任，资源获得与下一级前缀分配在每层都有明确归属（S018）
- 边界：不把两段关系混为同一链（C004）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 企业通过 ENMS 向 SNMS 申请企业标识前缀 | `S-A004 · enterprise-request-entered` (~17s) | 建立 ENMS→SNMS 申请轨道，先落申请动作；本步内推进到 SNMS 审核并授予三级前缀的结果位 |
| 2 | 这段申请与二级节点向上申请是两段不同关系 | `S-A004 · two-links-distinguished` (~8s) | 保持下行轨道，加与上行链的并置区分标记；两条链各自可辨，不拼接成一条 |
| 3 | 前缀规定谁能在什么范围内继续往下组织标识 | `S-A004 · prefix-defined` (~8s) | 轨道收束为前缀字符串，标出其划定范围的作用 |
| 4 | BMS 把二级范围交给 SNMS，SNMS 再把企业范围交给企业节点 | `S-A004 · ranges-handed-down` (~10s) | 保持前缀字符串，展开三层范围交接，每层保留审核与管理位置 |
| 5 | 资源获得与下一级前缀分配在每层都有明确归属 | `S-A004 · ownership-settled` (~6s) | 保持三层交接，逐层落责任归属标签，形成终态 |
<!-- CHAPTER:A004:END -->

<!-- CHAPTER:A005:BEGIN tx=0eb451b467c699d5 -->
## 5. a005 — 三级系统的两两交互（2 steps · ~19s）

**A-page / Chapter**：`A005`
**基础场景**：`S-A005` — 中央整幅教材图占位（M002）持续在位，右侧窄栏做逐对指认与边界提示
**页面配方**：`image-with-reading-notes`
**核心判断**：三级系统存在两两交互；交互关系不等于跳级申请或完整接口时序。
**结构指纹**：`headline | image | reading-order | key-points | takeaway`
**语义关系**：原图的两两交互被逐对指认（R006，convergent）
**关系机制**：`persistent-media-reading` — 图片全程不卸载，指认焦点在图上逐对迁移，右侧只做对应说明
**持续元素**：标题区、教材图区 M002、逐对指认栏、边界提示
**内容槽位**：image 承载 M002；key-points 承载三对交互；reading-order 承载“不跳级、非完整接口时序”的限定
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 读图对象：教材图 3-23 展示 BMS—SNMS、SNMS—ENMS、BMS—ENMS 之间的两两交互（E005）
- 媒体：`M002` / textbook_original — 完整呈现图 3-23 的两两交互关系（教材原图待提供；当前使用 `占位图/16-9/M002.png` 占位，不得当作教材原图）
- 限定：交互说明系统之间存在联系，不等于企业申请可跳过二级节点，也不表示完整接口时序（S021）
- 边界：原图保持完整，不加字段地址或箭头标注（C005）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 把三个系统放在一起看两两交互 | `S-A005 · pairs-identified` (~11s) | 建立整幅教材图占位（M002）与右侧逐对指认栏，在图上依次指出三对交互 |
| 2 | 有交互不等于可跳级，也不等于完整接口时序 | `S-A005 · reading-bounded` (~8s) | 保持原图与三对指认结果，在下方落边界提示，明确不推断跳级与接口时序 |
<!-- CHAPTER:A005:END -->

<!-- CHAPTER:A006:BEGIN tx=e1e21ef05cfe8d51 -->
## 6. a006 — 拿到前缀之后的两条路径（3 steps · ~34s）

**A-page / Chapter**：`A006`
**基础场景**：`S-A006` — 共同起点位在上，左右两条途径卡并列，中部责任判据压在分叉处
**页面配方**：`split-compare-with-pivot`
**核心判断**：两条路径共同起点是先拿到前缀；差别是标识数据由谁管理，不是高下之分。
**结构指纹**：`headline | left | pivot | right`
**语义关系**：共同起点之后分叉（R007，convergent）
**关系机制**：`compare-and-reweight` — 两条途径保持并列，视觉权重落到中部责任判据，而不是轮流高亮左右卡
**持续元素**：标题区、共同起点位、两条途径卡、中部责任判据
**内容槽位**：left 承载托管与自建两条途径；pivot 承载“数据由谁管理”的判据；right 按 rough 保持 none，不由左栏复制内容
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 两条途径：选择二级节点的托管能力，或自己建设企业节点（S023）
- 共同起点：企业先申请并获得前缀（S024）
- 差别：企业标识数据由谁来管理（S025 exact）
- 边界：不画产品优劣比较，不是托管更简单、自建更高级（C006）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 企业拿到前缀后有两条注册途径 | `S-A006 · two-routes-opened` (~14s) | 建立共同起点位与左右两条途径卡，两卡等权、同时可辨 |
| 2 | 共同起点是先获得前缀，差别在数据由谁管理 | `S-A006 · pivot-on-data-ownership` (~11s) | 保持两卡，中部判据落位，把比较轴明确为数据管理责任 |
| 3 | 不是托管更简单或自建更高级，而是责任落在哪里 | `S-A006 · no-superiority-claim` (~9s) | 保持两卡与判据，加入排除“高下之分”的边界标注；不新增第三卡 |
<!-- CHAPTER:A006:END -->

<!-- CHAPTER:A007:BEGIN tx=be32590adcd5bfa4 -->
## 7. a007 — 托管与自建：数据谁管（5 steps · ~63s）

**A-page / Chapter**：`A007`
**基础场景**：`S-A007` — 左侧托管卡与右侧自建卡长期并排，底部指向配置卡单列承接边界
**页面配方**：`parallel-cards-self-contained`
**核心判断**：托管时数据由二级节点管理、责任主体还是企业；自建时 SNMS 只做分配和指向。
**结构指纹**：`headline | consign-card | selfbuild-card | pointer-card`
**语义关系**：托管路径保住责任主体（R008，forward），自建路径以指向配置为限（R009，convergent）
**关系机制**：`compare-and-reweight` — 两卡始终并排，讲哪条路径就把权重压到哪张卡，最后用指向配置卡收住边界
**持续元素**：标题区、托管卡、自建卡、指向配置卡
**内容槽位**：consign-card 承载二级节点托管与企业责任主体；selfbuild-card 承载企业自建与 SNMS 职责；pointer-card 承载指向配置的边界语义
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 托管：二级节点用自己的托管能力承接企业的标识注册和相关数据管理（S027）
- 责任：企业仍是标识对象和业务数据的责任主体（S028）
- 自建：企业节点管理企业标识数据，上级 SNMS 只负责前缀分配和指向配置（S029）
- 指向配置：只告诉上级体系下次查找该企业数据该到哪里接着找（S030）
- 边界：不画上级系统接管企业数据（C007）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 托管路径：二级节点承接注册与数据管理 | `S-A007 · hosting-takes-over` (~12s) | 建立托管与自建两卡并排，本步先把权重压到托管卡，落“二级节点承接”的动作 |
| 2 | 数据有人接手，责任人还是企业自己 | `S-A007 · accountability-retained` (~17s) | 保持托管卡权重，卡内分出“数据管理”和“责任主体”两层，责任主体仍指向企业 |
| 3 | 自建路径：企业节点管数据，SNMS 只做分配和指向 | `S-A007 · self-build-owns-data` (~18s) | 权重转到自建卡，落企业节点管数据与 SNMS 两项职责；托管卡保留为对照 |
| 4 | 指向配置告诉上级该到哪里接着找 | `S-A007 · pointer-explained` (~9s) | 保持两卡，底部指向配置卡落位，表达“指向下一处”的语义 |
| 5 | 指向不等于上级接管数据，它只指了一个方向 | `S-A007 · direction-only-bounded` (~7s) | 保持指向配置卡，加“非接管”的边界标注，形成终态 |
<!-- CHAPTER:A007:END -->

<!-- CHAPTER:A008:BEGIN tx=798f507b720fd716 -->
## 8. a008 — 机制收拢：资源与责任（2 steps · ~26s）

**A-page / Chapter**：`A008`
**基础场景**：`S-A008` — 左侧机制链卡与右侧归属判断卡并排，右卡在收束时压出结论
**页面配方**：`split-compare-with-thesis`
**核心判断**：申请链定资源与责任归属；前缀分配和指向配置在上级边界内，数据管理看路径。
**结构指纹**：`headline | left | right | bottom-thesis`
**语义关系**：机制链导出归属判断（R010，convergent）
**关系机制**：`cumulative-assembly` — 左卡一次收齐两段申请与路径分岔，右卡再把边界判断并置压成结论
**持续元素**：标题区、机制链卡、归属判断卡
**内容槽位**：left 承载 SNMS→BMS、ENMS→SNMS 与托管/自建选择；right 承载上级边界与路径依赖；bottom-thesis 按 rough 保持 none
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 机制链：SNMS 向 BMS 申请二级前缀，ENMS 向 SNMS 申请企业三级前缀，拿到前缀后按托管还是自建确定数据管理责任（S032 exact）
- 归属：前缀分配与指向配置属于上级系统边界；企业标识数据由谁承担取决于路径（S033）
- 边界：不把机制链画成办理指南（C008）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 整条机制捋一遍：两段申请加路径选择 | `S-A008 · chain-recapped` (~17s) | 建立左卡机制链，一次收齐两段申请及其后的路径分岔；右卡留位不发散 |
| 2 | 前缀分配与指向配置在上级边界，数据归属看路径 | `S-A008 · ownership-thesis-settled` (~9s) | 保持左卡完整链路，右卡落归属判断；两卡并置形成收束，不新增底栏 |
<!-- CHAPTER:A008:END -->

<!-- CHAPTER:A009:BEGIN tx=0747eec1e4742917 -->
## 9. a009 — 核心判断：前缀不等于数据管理（5 steps · ~55s）

**A-page / Chapter**：`A009`
**基础场景**：`S-A009` — 左侧回到开场的接入场景图（M003），右侧总结轨由上而下累加，终点落在核心判断
**页面配方**：`image-with-summary-rail`
**核心判断**：获得前缀和标识数据管理不是同一件事；申请链解决资源与责任归属。
**结构指纹**：`headline | image | summary-rail | summary-rail-2 | final-judgment`
**语义关系**：分工回收导出核心判断（R011，convergent）
**关系机制**：`cumulative-assembly` — 总结轨逐条累加回收，最后一步引出核心判断，收束图全程在位
**持续元素**：标题区、企业接入收束图 M003、总结轨、核心判断条
**内容槽位**：image 承载 M003；summary-rail 与 summary-rail-2 承载分工回收；final-judgment 承载核心判断及其边界
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 回收：回到那家企业，先由二级节点向上申请、BMS 审核分配，再由企业申请、SNMS 审核授予，随后按路径确定数据管理责任（S035）
- 分工：三级系统各管一段，上级审核分配、下级提交申请，谁拿前缀、谁管数据各归各位（S036）
- 核心判断：获得前缀和标识数据管理不是同一件事；前缀分配与指向配置在上级边界之内，数据由谁管理看路径（S037 exact）
- 阶段边界：申请链解决资源与责任归属，查询如何到达数据属于后续解析阶段，两者前后相接但不是一个流程（S038）
- 媒体：`M003` / photorealistic_ai — 回到接入任务的收束落点（占位图 `占位图/16-9/M003.png`，待替换为正式生成图）
- 边界：总结不展开解析阶段流程（C009）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 回到那家企业：两段申请加路径确定责任 | `S-A009 · enterprise-recap` (~16s) | 建立企业收束图与右侧总结轨，先落回收的第一条 |
| 2 | 三级各管一段：谁拿前缀、谁管数据，各归各位 | `S-A009 · division-settled` (~11s) | 保持图像与轨道，补第二条分工回收；轨道保持可读 |
| 3 | 核心判断：获得前缀和标识数据管理不是同一件事 | `S-A009 · core-judgment-formed` (~8s) | 保持收束图，总结轨落核心判断句并形成终点焦点 |
| 4 | 前缀分配与指向配置在上级边界，数据归属看路径 | `S-A009 · boundary-restated` (~9s) | 保持图像与轨道，在核心判断下补边界句；不重复已落判断 |
| 5 | 申请链解决资源与责任归属，解析是后续阶段 | `S-A009 · next-stage-marked` (~11s) | 轨道末端标出后续解析阶段的方向，不展开解析流程 |
<!-- CHAPTER:A009:END -->

## 素材清单

<!-- GLOBAL:materials:BEGIN -->
### A001

- `M001`：photorealistic_ai — 提供企业对象接入准备的工作语境

### A005

- `M002`：textbook_original — 完整呈现教材图 3-23 的两两交互关系

### A009

- `M003`：photorealistic_ai — 回到接入任务，提供收束落点
<!-- GLOBAL:materials:END -->
