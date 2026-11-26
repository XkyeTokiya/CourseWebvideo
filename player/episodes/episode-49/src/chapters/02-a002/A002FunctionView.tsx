import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002FunctionView.css";

const states = [
  "product-anchored",
  "function-groups-associated",
  "perspective-framed",
] as const;
type FvState = (typeof states)[number];

const GROUPS = [
  { id: "01", name: "身份认证", glyph: "auth" },
  { id: "02", name: "标识操作", glyph: "handle" },
  { id: "03", name: "数据管理", glyph: "data" },
] as const;

function GroupGlyph({ kind }: { kind: (typeof GROUPS)[number]["glyph"] }) {
  if (kind === "auth") {
    return (
      <svg viewBox="0 0 64 64" className="fv-glyph" aria-hidden>
        <path d="M32 7 54 15v17c0 13-9 22-22 26C19 54 10 45 10 32V15Z" />
        <path d="M22 31l7 7 13-14" />
      </svg>
    );
  }
  if (kind === "handle") {
    return (
      <svg viewBox="0 0 64 64" className="fv-glyph" aria-hidden>
        <path d="M12 26h28l12 10-12 10H12Z" />
        <circle cx="18" cy="36" r="4" />
        <path d="M40 26l8 10-8 10" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="fv-glyph" aria-hidden>
      <rect x="10" y="13" width="44" height="10" rx="2" />
      <rect x="10" y="27" width="44" height="10" rx="2" />
      <rect x="10" y="41" width="44" height="10" rx="2" />
    </svg>
  );
}

export default function A002FunctionView({ step }: ChapterStepProps) {
  const state: FvState = states[step] ?? states[states.length - 1]!;
  const associated = state !== "product-anchored";
  const framed = state === "perspective-framed";

  return (
    <div
      className={`fv-scene scene-pad${associated ? " is-associated" : ""}${framed ? " is-framed" : ""}`}
    >
      <header className="fv-head">
        <p className="fv-kicker">观察视角</p>
        <h1 className="fv-title">从标准接口看功能关系</h1>
        <p className="fv-lead">看身份认证、标识操作与数据管理怎样配合</p>
      </header>

      <div className="fv-board">
        <div className="fv-anchor">
          <p className="fv-anchor-label">产品定位</p>
          <p className="fv-anchor-name hero-num">IDHub</p>
          <p className="fv-anchor-sub">面向企业节点的产品</p>
        </div>

        <svg className="fv-fan" viewBox="0 0 1700 300" aria-hidden>
          <path
            className="fv-fan-base"
            d="M850 170 V240 M290 240 H1410 M290 240 V300 M850 240 V300 M1410 240 V300"
          />
          <path
            className="fv-fan-live"
            d="M850 170 V240 M290 240 H1410 M290 240 V300 M850 240 V300 M1410 240 V300"
          />
          <circle className="fv-socket" cx="290" cy="296" r="7" />
          <circle className="fv-socket" cx="850" cy="296" r="7" />
          <circle className="fv-socket" cx="1410" cy="296" r="7" />
        </svg>

        <ol className="fv-groups">
          {GROUPS.map((group, index) => (
            <li
              className="fv-group card"
              key={group.id}
              style={{ "--fv-i": String(index) } as CSSProperties}
            >
              <div className="fv-group-top">
                <span className="fv-group-idx hero-num">{group.id}</span>
                <GroupGlyph kind={group.glyph} />
              </div>
              <p className="fv-group-name">{group.name}</p>
            </li>
          ))}
        </ol>

        <div className="fv-note" aria-hidden={!framed}>
          <span className="fv-note-kicker">观察视角</span>
          <p className="fv-note-text">这个视角呈现的是接口与功能的关系</p>
        </div>
      </div>
    </div>
  );
}
