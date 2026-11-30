import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./PiercePlan.css";

const STATE_BY_STEP = [
  "identity-established",
  "support-shown",
  "dimensions-shown",
  "side-notes-complete",
] as const;
type PierceState = (typeof STATE_BY_STEP)[number];

const SUPPORT_ROWS = [
  { verb: "支撑", object: "企业数字化转型" },
  { verb: "打通", object: "产业链供应链畅通" },
  { verb: "促进", object: "不同类型企业融通" },
] as const;

const DIMENSIONS = [
  { name: "服务企业数", tag: "覆盖范围" },
  { name: "覆盖行业数", tag: "覆盖范围" },
  { name: "累计注册量", tag: "单一总量" },
  { name: "日均解析量", tag: "使用频率" },
  { name: "主动标识载体部署量", tag: "现场部署" },
  { name: "重点领域应用成效", tag: "业务效果" },
] as const;

const CARRIER_CHIPS = ["芯片", "通信模组", "终端"] as const;

export default function PiercePlan({ step }: ChapterStepProps) {
  const state: PierceState = STATE_BY_STEP[step] ?? STATE_BY_STEP.at(-1)!;
  const supportOn = state !== "identity-established";
  const notesOn = state === "dimensions-shown" || state === "side-notes-complete";
  const complete = state === "side-notes-complete";

  return (
    <div className="pp-scene scene-pad" data-state={state}>
      <header className="pp-head">
        <h1 className="pp-title">2024—2026：以“贯通”为关键词</h1>
      </header>

      <section className="pp-identity card">
        <div className="pp-identity-main">
          <p className="pp-kicker">
            <span className="pp-square" aria-hidden />
            政策身份
          </p>
          <p className="pp-identity-title">《工业互联网标识解析体系“贯通”行动计划（2024—2026 年）》</p>
        </div>
        <div className="pp-identity-meta">
          <p className="pp-meta-line">十二部门印发</p>
          <p className="pp-meta-line">文号：工信部联信管〔2023〕271 号</p>
          <p className="pp-meta-line">政策文本落款：2024 年 1 月 21 日</p>
        </div>
      </section>

      <div className="pp-main">
        <div className="pp-support" aria-hidden={!supportOn}>
          {SUPPORT_ROWS.map((row, index) => (
            <article
              className="pp-support-row card"
              key={row.object}
              style={{ "--pp-i": String(index) } as CSSProperties}
            >
              <span className="pp-verb">{row.verb}</span>
              <span className="pp-object">{row.object}</span>
            </article>
          ))}
        </div>

        <aside className="pp-notes" aria-hidden={!notesOn}>
          <p className="pp-notes-head">观察维度 · 规模应用怎么看</p>
          <ul className="pp-dim-list">
            {DIMENSIONS.map((dim, index) => (
              <li
                className="pp-dim-row"
                key={dim.name}
                style={{ "--pp-i": String(index) } as CSSProperties}
              >
                <span className="pp-dim-name">{dim.name}</span>
                <span className="pp-dim-tag">{dim.tag}</span>
              </li>
            ))}
          </ul>

          <div className="pp-carrier" aria-hidden={!complete}>
            <div className="pp-carrier-head">
              <p className="pp-carrier-title">主动标识载体</p>
              <p className="pp-carrier-sub">能自己主动上报信息的载体</p>
            </div>
            <div className="pp-carrier-diagram">
              <span className="pp-embed-label">标识能力嵌入</span>
              <div className="pp-carrier-chips">
                {CARRIER_CHIPS.map((chip) => (
                  <span className="pp-cchip" key={chip}>
                    {chip}
                  </span>
                ))}
              </div>
              <span className="pp-carrow" aria-hidden>
                →
              </span>
              <span className="pp-creq">通过网络主动发起解析请求</span>
            </div>
            <p className="pp-carrier-note">不依赖二维码扫码枪等外部识读设备</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
