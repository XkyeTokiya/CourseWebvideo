## 6. a006 — 类型与 UICC 入口（2 steps · ~30s）

**A-page / Chapter**：`A006`
**基础场景**：`S-A006` — 主带横向铺开主动载体类型，侧栏把焦点收束到 UICC，边界层拆开两个易混概念
**页面配方**：`layered-bands-with-side-notes`
**核心判断**：UICC 是主动载体类型之一；理解它先分开“卡应用”和“工业标识应用”。
**结构指纹**：`headline | ordered-bands | side-notes | boundary`
**语义关系**：从类型列表聚焦到 UICC（R009），再区分卡应用与工业标识应用（R010）
**关系机制**：`pivot-and-split` — 主带保持类型全景，焦点转向 UICC 后由侧栏补名称与全称，边界层并列拆开两个概念
**持续元素**：标题、类型主带、UICC 聚焦区、边界概念区
**内容槽位**：`ordered-bands`→S029 四类载体；`side-notes`→S030 UICC 名称与全称；`boundary`→S031 卡应用、S032 工业标识应用
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- 常见类型：UICC、通信模组、微控制单元、通信终端 —— A006（S029，E005）
- UICC：通用集成电路卡，Universal Integrated Circuit Card —— A006（S030 exact，E006）
- 卡应用：UICC 内部承载应用的位置 —— A006（S031，E007）
- 工业标识应用：封装工业互联网标识接入能力的卡应用 —— A006（S032，E008）
- 边界：不讲其他类型的内部结构，留给第 38 集 —— A006（C010）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 类型列举与聚焦 UICC | `S-A006 · types-pivoted-to-uicc` (~20s) | 主带列出四类载体；焦点收束到 UICC，侧栏补 S030 名称与全称 |
| 2 | 拆开两个概念 | `S-A006 · concepts-separated` (~10s) | 保持类型主带与聚焦区，边界层并列补 S031“卡应用”与 S032“工业标识应用”两个定义 |
