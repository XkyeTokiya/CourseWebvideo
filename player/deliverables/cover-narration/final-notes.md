# 封面口播最终稿说明（51 期）

- 来源：`team-review/review.md` 与 `team-review/revised/episode-01.txt … episode-51.txt`（用户团队审稿交付，51 份齐全、UTF-8、单一自然段、仅可朗读文本）。
- 放行依据：用户 2026-11-30 更新说明「基本已经完成」，并指示本轮不合成 TTS、但需保证 TTS 链条走通、翻页时间与 TTS 音频时长一致（抽测）。本目录按 team-review 修订稿逐字发布。
- 本目录 51 份为最终发布源（`final/episode-XX.txt`），与 `team-review/revised/` 的差异只有 1 处，见下。

## 与团队修订稿的唯一差异

- **episode-19**：原文「…VAA、Handle、OID、Ecode、GS1 都是候选…」与正文批准口播存在 20 字连续重合（`VAA、Handle、OID、Ecode、GS1`），触发 `COVER_DUPLICATE_WITH_APPROVED_TEXT`。改为「…VAA、Handle 和 OID、Ecode、GS1 都是候选…」，保留五套体系名称与原有顺序，仅调整第一处分隔词；字当量 75→76，目标仍 20 秒，复核通过。

该项是团队审稿「通用待核：正文去重」中唯一一条实际冲突；其余 50 条与正文批准口播的最长连续重合均 < 20 字（最长 18 字，episode-46 的安全分层列举）。

## 发布前校验（权威验证器 `verify_cover_narration.py`）

- 51/51 `PASS`：0 failures、0 warnings。
- 目标时长 13–20 秒（推荐窗口 12–20 秒内），字当量 49–78。
- 逐期传入任务包、正文 `approved-spoken-text.txt`、`src/data/cover.json`；封面标题逐字检查、红线表达、内部编号、数字念读、正文去重、封面 JSON 输入完整性全部机检通过。
- 机器报告随正式输入发布为 `player/episodes/<id>/inputs/<id>-cover-narration-validation.json`。

## 团队审稿遗留的「待核/需你判断」项

团队审稿把以下事项留给用户；用户已表示「基本已经完成」，本轮按团队修订稿发布，未再改词：

- EP01：案例稿回退为清单原稿（保留「设备能控制」的被动读法风险）。
- EP26 / EP51：保留案例稿口径。
- EP19 / EP37 / EP41 / EP34 / EP05：专业代号与行话（VAA/Handle 念法、UICC、SM1/SM2、RFID 首现、私码）保留现状。
- EP30：SNMS/BMS 两级审核压缩为「上级系统」；EP42：行业例子由五项压成三项；EP40：五层架构用「分了几层」概括。
- EP44「才算真的建成」/ EP45「节点才转得起来」/ EP48「两边的账才对得上」三个「才…」收尾未错开。
- 事实依据（任务包）与封面 `lede`/`chips` 的对齐：本轮已补封面 JSON 机检与人工抽读；正文语义与事实仍以团队审稿结论为准。

## 使用方式

批准/发布记录见 `approval-record.md`；播放器接入后，正式输入为 `player/episodes/<id>/inputs/approved-cover-narration.txt`，TTS 合成属于后续 Checkpoint Audio，本轮不生成正式音频。
