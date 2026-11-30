import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004Chapter.css";

const states = [
  "three-directions-listed",
  "landings-mapped",
  "boundary-held",
] as const;

const BANDS = [
  {
    no: "01",
    name: "标识解析应用方案",
    note: "把标识能力落到一个能用的应用方案",
    alt: false,
  },
  {
    no: "02",
    name: "商业模式",
    note: "想清楚业务怎么组织、怎么运作",
    alt: true,
  },
  {
    no: "03",
    name: "公共应用支撑",
    note: "为公共场景提供支撑",
    alt: true,
  },
] as const;

export default function A004Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const bounded = state === "boundary-held";

  return (
    <div className={`a4-scene scene-pad a4-state-${state}`}>
      <header className="a4-head">
        <p className="a4-kicker mono">服务能力 · 方向</p>
        <h1 className="a4-title">服务能力朝哪个方向设计？</h1>
        <p className="a4-lede">三条能力带，先看清能力落在哪里。</p>
      </header>

      <div className="a4-bands">
        {BANDS.map((band, i) => (
          <article
            key={band.name}
            className="a4-band"
            style={{ "--a4-i": String(i) } as CSSProperties}
          >
            <span className="a4-band-no hero-num">{band.no}</span>
            <div className="a4-band-name-wrap">
              <span className="a4-band-name">{band.name}</span>
              {band.alt && <span className="a4-band-alt mono">二者择一</span>}
            </div>
            <div className="a4-note">
              <span className="a4-note-kicker mono">落点</span>
              <p className="a4-note-text">{band.note}</p>
            </div>
          </article>
        ))}
      </div>

      <footer className="a4-boundary" aria-hidden={!bounded}>
        <div className="a4-boundary-cell">
          <span className="a4-boundary-kicker mono">这是</span>
          <strong className="a4-boundary-claim a4-boundary-claim--direction">
            能力方向
          </strong>
        </div>
        <span className="a4-boundary-neq" aria-hidden>
          ≠
        </span>
        <div className="a4-boundary-cell">
          <span className="a4-boundary-kicker mono">不是</span>
          <strong className="a4-boundary-claim a4-boundary-claim--result">
            既定商业结果
          </strong>
          <span className="a4-boundary-note">
            能形成怎样的结果，取决于具体运营
          </span>
        </div>
      </footer>
    </div>
  );
}
