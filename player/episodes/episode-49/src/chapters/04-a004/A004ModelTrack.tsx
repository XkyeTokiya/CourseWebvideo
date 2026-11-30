import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004ModelTrack.css";

const states = ["template-then-registration", "identifier-object-linked"] as const;
type DtState = (typeof states)[number];

const STATIONS = [
  { id: "01", role: "数据模板", desc: "定义标识的数据模型", kind: "template" },
  { id: "02", role: "注册标识", desc: "按模型录入相应数据", kind: "register" },
  { id: "03", role: "描述对象", desc: "标识与对象数据建立对应", kind: "object" },
] as const;

function StationVisual({ kind }: { kind: (typeof STATIONS)[number]["kind"] }) {
  if (kind === "template") {
    return (
      <div className="dt-sheet" aria-hidden="true">
        <span className="dt-sheet-head" />
        <span className="dt-slot" style={{ "--dt-i": "0" } as CSSProperties} />
        <span className="dt-slot" style={{ "--dt-i": "1" } as CSSProperties} />
        <span className="dt-slot" style={{ "--dt-i": "2" } as CSSProperties} />
        <span className="dt-sheet-tag">数据模型</span>
      </div>
    );
  }
  if (kind === "register") {
    return (
      <div className="dt-press" aria-hidden="true">
        <span className="dt-press-head" />
        <span className="dt-press-guide" />
        <span className="dt-press-base" />
        <span className="dt-press-port" />
      </div>
    );
  }
  return (
    <div className="dt-object" aria-hidden="true">
      <span className="dt-object-shape" />
      <span className="dt-object-link" />
      <span className="dt-object-data">
        <i />
        <i />
        <i />
      </span>
      <span className="dt-object-tag">对象数据</span>
    </div>
  );
}

export default function A004ModelTrack({ step }: ChapterStepProps) {
  const state: DtState = states[step] ?? states[states.length - 1]!;
  const linked = state === "identifier-object-linked";

  return (
    <div className={`dt-scene scene-pad${linked ? " is-linked" : ""}`}>
      <header className="dt-head">
        <p className="dt-kicker">标识如何组织</p>
        <h1 className="dt-title">
          标识与描述对象的数据<em>对应</em>
        </h1>
      </header>

      <div className="dt-track">
        <ol className="dt-stations">
          {STATIONS.map((station, index) => (
            <li
              className="dt-station card"
              data-kind={station.kind}
              key={station.id}
              style={{ "--dt-i": String(index) } as CSSProperties}
            >
              <div className="dt-station-head">
                <span className="dt-idx hero-num">{station.id}</span>
                <span className="dt-role">{station.role}</span>
              </div>
              <div className="dt-visual">
                <StationVisual kind={station.kind} />
              </div>
              <p className="dt-desc">{station.desc}</p>
            </li>
          ))}
        </ol>

        <svg className="dt-svg" viewBox="0 0 1700 640" aria-hidden="true">
          <path className="dt-rail-a" d="M500 240 H630" />
          <path className="dt-rail-b-base" d="M1070 240 H1200" />
          <path className="dt-rail-b-live" d="M1070 240 H1200" />
          <path className="dt-lane" d="M850 522 H1420" />
          <path className="dt-lane-live" d="M850 522 H1420" />
          <path className="dt-out" d="M850 420 V478" />
          <path className="dt-dock" d="M1420 478 V420" />
        </svg>

        <span className="dt-token" aria-hidden="true">
          标识
        </span>
      </div>
    </div>
  );
}
