# Video Outline

<!-- GLOBAL:metadata:BEGIN -->
> **编译状态**：awaiting-checkpoint-plan
> **主题**：active-identification-note（主动标识工程笔记）
> **正文时长**：约 5 分 51 秒
> **章节**：9
> **Base scenes**：9
> **Accent frames**：0
> **Custom scene candidates**：0
> **Narration beats**：28
<!-- GLOBAL:metadata:END -->

## 整集视觉调度

<!-- GLOBAL:schedule:BEGIN -->
| A-page | Base scene | Recipe | Steps | Duration |
|---|---|---|---:|---:|
| A001 | S-A001 — 场景带在上、问题行在下的开场构图：顶部标题，场景图提供调用语境，场景带承载前提，问题行在下半部收束到主问题 | time-anchor-opening | 3 | ~27s |
| A002 | S-A002 — 横向分层：上方标题，左侧定义带放接口全名，右侧注记承载“共同入口”判断与使用方 | layered-bands-with-side-notes | 2 | ~31s |
| A003 | S-A003 — 三张等权卡横向排开：左为约定、中为方法集合、右为文档边界，卡内自带判据 | parallel-cards-self-contained | 3 | ~38s |
| A004 | S-A004 — 上下对应：上半部“四件事”卡、下半部“四层”卡，底部判断条收束文档边界 | parallel-cards-with-takeaway | 3 | ~35s |
| A005 | S-A005 — 上方往返带，请求发出后经二级节点处理再返回响应；右侧注记依次补各层职责与响应边界 | layered-bands-with-side-notes | 3 | ~36s |
| A006 | S-A006 — 并排卡片：认证卡与内容卡先并列等权，编码卡作为独立第三条规则在右侧加入 | parallel-cards-self-contained | 4 | ~60s |
| A007 | S-A007 — 上方判断带先立住“带 Token 不等于成功”，右侧注记依次补有效期规则与不可推断的边界 | layered-bands-with-side-notes | 3 | ~37s |
| A008 | S-A008 — 左侧核对场景图持续在场，右侧两条洞察轨道：先给核对顺序，再给机制衔接与边界 | image-with-insight-rail | 3 | ~40s |
| A009 | S-A009 — 左侧回到调用场景的收束图，右侧两条总结轨道；底部判断条在最后一步收束核心判断 | image-with-summary-rail | 4 | ~47s |
<!-- GLOBAL:schedule:END -->

## 0. cover — 封面（1 silent step · fixed 15s）

<!-- CHAPTER:A001:BEGIN tx=fd0f818c87b60939 -->
## 1. a001 — 二级节点 OpenAPI：一次请求包含什么（3 steps · ~27s）

**A-page / Chapter**：`A001`
**基础场景**：`S-A001` — 场景带在上、问题行在下的开场构图：顶部标题，场景图提供调用语境，场景带承载前提，问题行在下半部收束到主问题
**页面配方**：`time-anchor-opening`
**核心判断**：请求要明确目标和方法，并按接口要求提供认证信息及需要提交的数据；本集追问一次请求怎么组织
**结构指纹**：`headline | time-anchor | context-line | scene-image`
**语义关系**：调用场景引出组织问题（R001：G001 → G002，convergent）
**关系机制**：`premise-to-question` — 场景带全程保留，前提补齐后把视觉中心交给下半部的问题行
**持续元素**：标题、场景图（M001）、场景带、问题行
**内容槽位**：`time-anchor`（U001：调用场景与应用要确认的前提）、`context-line`（U002：接收方按约定处理与主问题）、`scene-image`（M001：应用调用前查阅接口文档的工作语境）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 场景：企业的应用要调用二级节点的一项服务 —— E002 / S002
- 应用要确认：访问什么、用什么方法、按接口要求提供身份信息；需要时说明数据格式 —— E008 / S003
- 接收方按约定处理请求并返回结果 —— E002 / S004
- 主问题原文“一次请求到底是怎么组织的？” —— E001 / S005（exact）
- 媒体：M001（photorealistic_ai，待提供，当前用占位图）
- 静默护栏：画面不出现具体接口清单、请求参数值或软件界面 —— C001

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 应用要调用二级节点的一项服务，该怎么开口 | `S-A001 · scene-question-posed` (~9s) | 建立标题、场景图与场景带，先立住调用场景，并以“这个应用该怎么开口”把问题带出；问题行未出现 |
| 2 | 应用要弄清的四类信息与接收方处理 | `S-A001 · requirements-chained` (~15s) | 保持场景与场景带，在带内依次补齐访问什么、用什么方法、身份信息、数据格式；在下方语境行补出接收方按约定处理并返回结果 |
| 3 | 主问题：一次请求怎么组织 | `S-A001 · question-dominant` (~3s) | 保持已补齐的前提，把视觉中心交给问题行，显示主问题全文 |
<!-- CHAPTER:A001:END -->

<!-- CHAPTER:A002:BEGIN tx=41261813cd42523f -->
## 2. a002 — 接口：一个共同入口（2 steps · ~31s）

**A-page / Chapter**：`A002`
**基础场景**：`S-A002` — 横向分层：上方标题，左侧定义带放接口全名，右侧注记承载“共同入口”判断与使用方
**页面配方**：`layered-bands-with-side-notes`
**核心判断**：API 是系统可以调用的共同入口；应用、系统和平台都从这里访问功能与服务
**结构指纹**：`headline | ordered-bands | side-notes`
**语义关系**：接口定义引出服务对象（R002：G003 → G004，forward）
**关系机制**：`definition-to-role` — 定义带固定接口全名，侧注补充入口判断与使用方，权重从名称转向角色
**持续元素**：标题、定义带、侧注区
**内容槽位**：`ordered-bands`（U003：应用程序接口与 API 全称）、`side-notes`（U004：共同入口不是软件页面、使用方）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 应用程序接口，英文全称 Application Programming Interface，缩写 API —— E002 / S007（exact）
- 它是可以被系统调用的共同入口，不是一个软件页面 —— E002 / S008（exact）
- 应用、不同系统和平台通过标准化入口访问二级节点的功能和服务 —— E002 / S009
- 静默护栏：不把入口说成软件页面或固定界面 —— C002

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 接口的名字与全称 | `S-A002 · name-established` (~14s) | 建立标题与定义带，放入“应用程序接口 API”及英文全称；侧注区暂空，不出现任何界面或页面图形 |
| 2 | 共同入口的角色与使用方 | `S-A002 · entry-roles-settled` (~17s) | 保持定义带，在侧注补“可以被系统调用的共同入口，不是软件页面”与使用方；画面稳定为名称加角色 |
<!-- CHAPTER:A002:END -->

<!-- CHAPTER:A003:BEGIN tx=8d913c9168bed9e8 -->
## 3. a003 — HTTP 传输与 REST 约定（3 steps · ~38s）

**A-page / Chapter**：`A003`
**基础场景**：`S-A003` — 三张等权卡横向排开：左为约定、中为方法集合、右为文档边界，卡内自带判据
**页面配方**：`parallel-cards-self-contained`
**核心判断**：方法表达请求意图；允许哪些方法以实际文档为准，方法名推断不了字段和业务规则
**结构指纹**：`headline | left | middle | right`
**语义关系**：约定承载方法集合，方法再受文档边界约束（R003：G005 → G006，convergent）
**关系机制**：`equal-weight-accumulation` — 三张卡等权依次出现，阅读焦点从左向右推进，结束时不留选中项
**持续元素**：标题、三张卡的位置与等权比例
**内容槽位**：`left`（U005：HTTP 与 REST 的定义）、`middle`（U006：常见方法与意图对应）、`right`（U007：文档边界与不可推断）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- HTTP 是网络传输协议，REST 是设计接口的约定 —— E003 / S011（exact）
- GET、POST、PUT、DELETE 是常见方法；方法表达读取、提交、更新、删除 —— E003 / S012
- 某个接口允许哪些方法以实际文档为准；方法名推断不了字段与业务规则 —— E003 / S013（exact）
- 静默护栏：不凭方法名推断接口字段或业务规则 —— C003

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | HTTP 与 REST 各是什么 | `S-A003 · convention-defined` (~9s) | 建立标题与左侧卡，放入 HTTP 传输协议与 REST 约定的定义；中右卡尚未出现 |
| 2 | 常见方法与请求意图 | `S-A003 · methods-mapped` (~15s) | 保持左卡，加入中间卡的方法集合与四类意图对应；两卡等权，不留选中项 |
| 3 | 文档边界与不可推断 | `S-A003 · method-boundary` (~14s) | 加入右侧边界卡：允许哪些方法以文档为准，方法名推断不了字段与业务规则；三卡等权 |
<!-- CHAPTER:A003:END -->

<!-- CHAPTER:A004:BEGIN tx=3c0bb59077f3b4ed -->
## 4. a004 — 一次请求的四件事（3 steps · ~35s）

**A-page / Chapter**：`A004`
**基础场景**：`S-A004` — 上下对应：上半部“四件事”卡、下半部“四层”卡，底部判断条收束文档边界
**页面配方**：`parallel-cards-with-takeaway`
**核心判断**：方法、目标和请求头各有职责；请求数据是否需要，以实际接口文档为准
**结构指纹**：`headline | elements-card | layers-card | takeaway`
**语义关系**：四件事落到四层（R004：G007 → G008，convergent），边界由底部判断条收束
**关系机制**：`requirement-to-layer-mapping` — 上下两卡保持对应位置，逐项落位后由判断条收束
**持续元素**：标题、四件事卡、四层卡、判断条
**内容槽位**：`elements-card`（U008：目标、方法、认证、数据格式）、`layers-card`（U009：方法、目标、请求头、请求数据）、`takeaway`（U010：哪些必需以文档为准）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 要确认：访问什么资源（请求目标）、用什么方法、是否要求认证、提交数据的格式 —— E008 / S015
- HTTP 方法说明意图，请求目标指向接口位置，请求头按接口要求提供认证或内容类型，请求数据按需承载业务输入 —— E008 / S016、S017、S018、S019
- 请求目标与请求数据是抽象概念；哪些内容必需以实际文档为准 —— E005 / S020
- 静默护栏：不编造字段、接口路径或状态码 —— C004

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 一次调用要确认哪几件事 | `S-A004 · requirements-named` (~17s) | 建立标题与四件事卡，依次点出目标、方法、认证与数据格式；四层卡未出现 |
| 2 | 四件事分别落在哪一层 | `S-A004 · layers-mapped` (~14s) | 保持四件事卡，加入四层卡并把四项要求逐项落到方法、目标、请求头、请求数据；两卡上下对应 |
| 3 | 哪些必需以文档为准 | `S-A004 · takeaway-settled` (~4s) | 保持两卡，判断条出现并收束：哪些内容必需以实际接口文档为准 |
<!-- CHAPTER:A004:END -->

<!-- CHAPTER:A005:BEGIN tx=ae31a2e6c04bdba9 -->
## 5. a005 — 一次交互：请求与响应（3 steps · ~36s）

**A-page / Chapter**：`A005`
**基础场景**：`S-A005` — 上方往返带，请求发出后经二级节点处理再返回响应；右侧注记依次补各层职责与响应边界
**页面配方**：`layered-bands-with-side-notes`
**核心判断**：二级节点按接口定义处理请求并按文档返回响应；请求数据仅在需要时携带
**结构指纹**：`headline | ordered-bands | side-notes`
**语义关系**：接收执行走向文档化响应（R005：G010 → G011，forward）
**关系机制**：`roundtrip-then-roles` — 往返带先建立方向，侧注在同一画面内补各层职责与响应边界
**持续元素**：标题、往返带、侧注区
**内容槽位**：`ordered-bands`（U011：接收、需要时处理、返回响应）、`side-notes`（U012：各层职责回收与响应参数边界）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 二级节点按接口定义接收方法、目标和请求头；需要时处理请求数据并返回文档规定的响应 —— E008 / S022
- 目标指向资源、方法表达意图、请求头按要求提供信息、请求数据按需、响应把结果带回 —— E008 / S023
- 响应包含哪些参数同样由接口文档定义，不能靠通用想象补齐 —— E005 / S024
- 静默护栏：不靠通用想象补齐响应参数 —— C005

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 请求发出后二级节点怎么处理并返回 | `S-A005 · roundtrip-established` (~15s) | 建立标题与往返带，按请求发出、按文档接收处理、返回响应建立方向；侧注区未出现 |
| 2 | 各层在往返里各自承担什么 | `S-A005 · roles-recap-settled` (~15s) | 保持往返带，侧注补目标、方法、请求头、请求数据与响应各自的职责；不改变往返方向 |
| 3 | 响应内容也由文档定义 | `S-A005 · response-boundary` (~6s) | 保持画面，侧注补“响应包含什么要看接口文档，不能凭想象补齐” |
<!-- CHAPTER:A005:END -->

<!-- CHAPTER:A006:BEGIN tx=da2f1203d08b4995 -->
## 6. a006 — 请求头两条线与编码（4 steps · ~60s）

**A-page / Chapter**：`A006`
**基础场景**：`S-A006` — 并排卡片：认证卡与内容卡先并列等权，编码卡作为独立第三条规则在右侧加入
**页面配方**：`parallel-cards-self-contained`
**核心判断**：认证回答谁在调用，内容类型回答格式怎么解释；UTF-8 只管字符对不对，编码不决定数据模型
**结构指纹**：`headline | auth-card | content-card | encoding-card`
**语义关系**：认证线与内容线并立（R006：G012 与 G013，parallel），编码规则在两条线之外单列（G014）
**关系机制**：`parallel-lines-then-encoding` — 两条职责线保持对称等权，编码卡独立补入，不并入任一条职责线
**持续元素**：标题、认证卡、内容卡、编码卡
**内容槽位**：`auth-card`（U013：Authorization、Bearer 示例、以文档为准）、`content-card`（U014：Content-Type、application/json、两条职责线）、`encoding-card`（U015：UTF-8 的作用与边界）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- Authorization 携带认证信息；Bearer 加空格加 token 是示例，实际认证要求以文档为准 —— E006 / S026
- Content-Type 说明请求数据内容类型，application/json 表示按 JSON 组织 —— E006 / S027
- 身份认证和内容解释是两条不同的职责线 —— E009 / S028（exact）
- 示例接口用 UTF-8 传输与存储文本；实际编码以文档为准；编码不决定数据模型属性 —— E004 / S029
- 静默护栏：不采用教材示例值或声称两小时时效为现行规则 —— C006

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | Authorization 携带什么、回答谁的身份 | `S-A006 · auth-line-established` (~23s) | 建立标题与认证卡：Authorization 携带认证信息、Bearer 示例、实际要求以文档为准、回答调用者身份；内容卡与编码卡未出现 |
| 2 | Content-Type 说明什么 | `S-A006 · content-line-established` (~13s) | 保持认证卡，加入内容卡：说明请求数据内容类型、application/json 示例；两卡对称等权 |
| 3 | 两条职责线不能混 | `S-A006 · two-lines-separated` (~5s) | 保持两卡，用“谁在调用”与“格式怎么解释”把两卡明确区分为两条职责线；不合并、不新增卡片 |
| 4 | UTF-8 负责什么、不管什么 | `S-A006 · encoding-boundary` (~19s) | 保持两条线，加入编码卡：UTF-8 负责表示字符、实际编码以文档为准、编码不决定数据模型属性 |
<!-- CHAPTER:A006:END -->

<!-- CHAPTER:A007:BEGIN tx=835e99895226daba -->
## 7. a007 — 带上 Token 不等于成功（3 steps · ~37s）

**A-page / Chapter**：`A007`
**基础场景**：`S-A007` — 上方判断带先立住“带 Token 不等于成功”，右侧注记依次补有效期规则与不可推断的边界
**页面配方**：`layered-bands-with-side-notes`
**核心判断**：带 Token 不等于成功；示例中的有效期与实际认证要求以文档为准，方法、认证头、内容类型都不能替代字段和业务结果
**结构指纹**：`headline | ordered-bands | side-notes`
**语义关系**：有效期规则划出推断边界（R007：G015 → G016，forward）
**关系机制**：`claim-then-boundaries` — 判断带先立住结论，侧注依次补规则与边界，判断带全程保留
**持续元素**：标题、判断带、侧注区
**内容槽位**：`ordered-bands`（U016：Token 先获取、有有效期、以文档为准）、`side-notes`（U017：POST 与 application/json 的不可推断）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 请求头里带着 Token，不等于请求一定成功 —— E007 / S030
- 示例 Token 需先获取、过期后重新获取；有效期与认证要求以文档为准 —— E007 / S031
- 看到 POST 不能推断字段，看到 application/json 不能推断全部属性，三者不能替代字段和业务结果 —— E007 / S032（exact）
- 静默护栏：不以两小时数值作当前服务承诺 —— C007

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 带 Token 不等于成功 | `S-A007 · claim-posed` (~7s) | 建立标题与判断带，只放“带着 Token 不等于请求一定成功”；侧注区未出现 |
| 2 | 示例 Token 的获取与有效期 | `S-A007 · token-rule-stated` (~13s) | 保持判断带，侧注补先获取、有有效期、过期重新获取、以文档为准 |
| 3 | 方法名和内容类型推断不了什么 | `S-A007 · inference-boundary` (~17s) | 保持前两区，侧注继续补 POST 与 application/json 的不可推断，以及三者不能替代字段和业务结果 |
<!-- CHAPTER:A007:END -->

<!-- CHAPTER:A008:BEGIN tx=a2a41c29e6f25e83 -->
## 8. a008 — 一个核对顺序（3 steps · ~40s）

**A-page / Chapter**：`A008`
**基础场景**：`S-A008` — 左侧核对场景图持续在场，右侧两条洞察轨道：先给核对顺序，再给机制衔接与边界
**页面配方**：`image-with-insight-rail`
**核心判断**：先核对方法、目标与所需请求头；需要时按文档填写数据，再按文档解释响应
**结构指纹**：`headline | image | insight-rail | insight-rail-2`
**语义关系**：核对顺序通向机制衔接（R008：G017 → G018，forward）
**关系机制**：`sequential-check-then-link` — 图片持续，同一轨道依次补核对顺序、机制衔接与用途边界
**持续元素**：标题、核对场景图（M002）、两条洞察轨道
**内容槽位**：`image`（M002：按文档逐层核对的回查语境）、`insight-rail`（U018：核对顺序）、`insight-rail-2`（U019：OpenAPI 与标识数据模型的衔接与边界）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 核对顺序：先方法与目标，再认证头与内容类型，需要时按文档填数据，随后按文档解释响应 —— E008 / S034
- OpenAPI 规定调用表达方式，标识数据模型定义业务对象结构，两者靠实际文档衔接 —— E005 / S035
- OpenAPI 是标准化调用入口，不是某一份接口清单，也不是固定不变的软件界面 —— E002 / S036（exact）
- 媒体：M002（photorealistic_ai，待提供，当前用占位图）
- 静默护栏：不展开下一集接口请求内容 —— C008

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 按文档核对一轮请求的顺序 | `S-A008 · checklist-anchored` (~15s) | 建立标题、核对场景图与第一条轨道，依次列出方法与目标、请求头、请求数据、响应四个核对点 |
| 2 | OpenAPI 与标识数据模型怎么衔接 | `S-A008 · mechanism-linked` (~15s) | 保持图片与第一条轨道，加入第二条轨道：调用表达方式与业务对象结构两方，靠实际文档衔接 |
| 3 | OpenAPI 不是什么 | `S-A008 · scope-boundary` (~10s) | 保持画面，在第二条轨道补“不是某一份接口清单，也不是固定不变的软件界面” |
<!-- CHAPTER:A008:END -->

<!-- CHAPTER:A009:BEGIN tx=39574f3422a8dc9f -->
## 9. a009 — 本期总结：四层各司其职（4 steps · ~47s）

**A-page / Chapter**：`A009`
**基础场景**：`S-A009` — 左侧回到调用场景的收束图，右侧两条总结轨道；底部判断条在最后一步收束核心判断
**页面配方**：`image-with-summary-rail`
**核心判断**：各部分各司其职、请求数据按需提供；不能用方法名、认证头或内容类型猜字段和业务结果
**结构指纹**：`headline | image | summary-rail | summary-rail-2 | final-judgment`
**语义关系**：四层回收导出共同规律（R009：G019 → G020，forward），规律通向核心判断（R010：G020 → G021，forward）
**关系机制**：`recap-to-judgment` — 收束图与总结轨道保持，先回收四层、再收到规律，最后在底部判断条落定核心判断
**持续元素**：标题、收束图（M003）、两条总结轨道、底部判断条
**内容槽位**：`image`（M003：回到调用场景的收束落点）、`summary-rail`（U020：四层回收）、`summary-rail-2`（U021：各司其职与以文档为准）、`final-judgment`（U022：核心判断）
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 回到开头场景：企业应用要调用二级节点，一次请求是它开口说话的全部准备 —— E008 / S038
- 四层回收：目标与方法、请求头、请求数据、响应各管各的事 —— E008 / S038
- 哪些内容必需，以实际接口文档为准 —— E008 / S039
- 核心判断：不要用方法名、认证头或内容类型猜字段和业务结果，一层一层核对 —— E005 / S040（exact）
- 媒体：M003（photorealistic_ai，待提供，当前用占位图）
- 静默护栏：总结不展开下一集请求演示 —— C009

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 回到开头的调用场景 | `S-A009 · scene-restored` (~11s) | 建立标题与收束图，画面回到开头场景；两条总结轨道与判断条尚未填内容 |
| 2 | 四层各自管什么 | `S-A009 · layers-recollected` (~18s) | 保持收束图，第一条轨道依次回收目标与方法、请求头、请求数据、响应；不新增卡片 |
| 3 | 各司其职、必需项看文档 | `S-A009 · responsibility-settled` (~6s) | 保持回收结果，第二条轨道补“各司其职，哪些必需以接口文档为准” |
| 4 | 核心判断：一层一层核对 | `S-A009 · judgment-settled` (~12s) | 保持收束图与两条轨道，底部判断条出现并落定核心判断；判断只在判断条出现一次，不在别处重复 |
<!-- CHAPTER:A009:END -->

## 素材清单

<!-- GLOBAL:materials:BEGIN -->
### A001

- `M001`：photorealistic_ai — 提供应用调用前查阅接口文档的工作语境（待提供；当前用 `占位图/16-9/M001.png` 占位，不是教材原图）

### A008

- `M002`：photorealistic_ai — 提供按文档逐层核对的回查语境（待提供；当前用 `占位图/16-9/M002.png` 占位，不是教材原图）

### A009

- `M003`：photorealistic_ai — 回到调用场景，提供收束落点（待提供；当前用 `占位图/16-9/M003.png` 占位，不是教材原图）
<!-- GLOBAL:materials:END -->
