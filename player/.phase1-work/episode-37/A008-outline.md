## 8. a008 — UICC 作为容器（3 steps · ~37s）

**A-page / Chapter**：`A008`
**基础场景**：`S-A008` — UICC 作为共享锚点容器，内部关联组逐层补入，外层终端协作区与范围说明层守住边界
**页面配方**：`common-anchor-association-groups`
**核心判断**：UICC 是容器；卡应用与终端协作，联网承载由终端提供，不是芯片内部电路。
**结构指纹**：`headline | shared-anchor | association-groups | scope-boundary`
**语义关系**：容器边界决定内容关系（R013）；卡应用与终端协作而非芯片内部电路（R014）
**关系机制**：`anchor-with-containment` — 共享锚点持续可见，关联组按包含关系补入，范围说明层把“协作关系”与“芯片内部电路”区分开
**持续元素**：标题、UICC 容器锚点、内部关联组、终端协作区、范围说明
**内容槽位**：`shared-anchor`→S041 卡载体边界；`association-groups`→S042 卡应用与卡属性/操作系统；`scope-boundary`→S043 卡-终端接口协作 + S044 终端联网承载
**可见标题**：`保留`
**强调页**：`none`
**额外复杂场景**：`none`
**信息池**：
- UICC 是承载应用的卡载体，不是完整终端 —— A008（S041，E006/E012）
- 容器内含 SIM/USIM/ISIM 卡应用，以及卡属性与操作系统 —— A008（S042 exact，E007）
- 卡应用通过卡与终端之间的接口同终端协作 —— A008（S043，E007/E012）
- 联网时由终端中的通信部件提供网络承载 —— A008（S044，E012）
- 边界：不画芯片内部电路、频段或协议参数 —— A008（C013）

| Step | Narration focus | Scene · Semantic state | 本步场景指令 |
|---|---|---|---|
| 1 | 容器边界 | `S-A008 · container-boundary-set` (~12s) | 建立 UICC 锚点与容器外框，S041 边界判断落位，内部关联组与外层协作区留空 |
| 2 | 容器内容 | `S-A008 · contents-grouped` (~8s) | 锚点内按关联组补 S042 卡应用与卡属性/操作系统，容器位置不变 |
| 3 | 与终端协作 | `S-A008 · terminal-collaboration-clarified` (~17s) | 外层补 S043 卡-终端接口协作与 S044 终端联网承载；范围说明层排除“芯片内部电路”，边界完成 |
