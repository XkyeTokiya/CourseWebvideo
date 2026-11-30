import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008SixStepChain.css";

const states = ["chain-assembled", "position-mapped"] as const;

const STATIONS = [
  { id: "01", label: "授权渠道" },
  { id: "02", label: "信息准备" },
  { id: "03", label: "一致性校验" },
  { id: "04", label: "提交" },
  { id: "05", label: "管理员审核" },
  { id: "06", label: "审核通过" },
] as const;

/** 覆盖同一段链的两个位置判断；染色只区分“还没备齐”与“已递出在等”。 */
const COVER_TONE = ["", "info", "info", "wait", "wait", ""] as const;

const POSITIONS = [
  {
    id: "A",
    tone: "info",
    title: "卡在信息上",
    note: "准备和校验还没做完",
  },
  {
    id: "B",
    tone: "wait",
    title: "已经递出去",
    note: "还在等审核",
  },
] as const;

export default function A008SixStepChain({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));

  return (
    <div className={`fl-scene scene-pad fl-phase-${phase}`}>
      <header className="fl-head">
        <div className="fl-head-main">
          <p className="fl-kicker">整条申请链 · 六段</p>
          <h1 className="fl-title">
            一条<em>可复述</em>的申请链
          </h1>
        </div>
        <p className="fl-head-note">顺序固定 · 可回查</p>
      </header>

      <div className="rule fl-head-rule" />

      <div className="fl-main">
        <div className="fl-stage">
          <div className="fl-chain">
            <div className="fl-line" aria-hidden />
            <div className="fl-line-fill" aria-hidden />

            <div className="fl-scale">
              {STATIONS.map((station, i) => (
                <div
                  key={station.id}
                  className={`fl-station${
                    COVER_TONE[i] ? ` fl-station--${COVER_TONE[i]}` : ""
                  }${i === STATIONS.length - 1 ? " fl-station--end" : ""}`}
                  style={{ "--fl-i": String(i) } as CSSProperties}
                >
                  <span className="fl-num hero-num">{station.id}</span>
                  <span className="fl-tick" aria-hidden />
                  <span className="fl-plate">
                    <span className="fl-label">{station.label}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="fl-brackets" aria-hidden>
              <span className="fl-bracket fl-bracket--a">
                <i />
                <i />
              </span>
              <span className="fl-bracket fl-bracket--b">
                <i />
                <i />
              </span>
            </div>
          </div>
        </div>

        <div className="fl-band card">
          <p className="fl-band-label">回查位置</p>
          {POSITIONS.map((position) => (
            <div
              key={position.id}
              className={`fl-cell fl-cell--${position.tone}`}
            >
              <span className="fl-cell-bar" aria-hidden />
              <div className="fl-cell-body">
                <p className="fl-cell-title">{position.title}</p>
                <p className="fl-cell-note">{position.note}</p>
              </div>
            </div>
          ))}
          <p className="fl-band-note">沿这条链，随时能判断自己走到哪一步</p>
        </div>
      </div>
    </div>
  );
}
