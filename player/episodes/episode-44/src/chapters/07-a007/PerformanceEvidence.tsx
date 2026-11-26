import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./PerformanceEvidence.css";

const stateByStep = [
  "peak-capacity-card-mounted",
  "bandwidth-redundancy-card-mounted",
  "availability-card-mounted",
  "provenance-boundary-firmed",
] as const;
type PerformanceState = (typeof stateByStep)[number];

type EvidenceKind = "peak" | "bandwidth" | "availability";

const EVIDENCE: ReadonlyArray<{
  no: string;
  kicker: string;
  hero: string;
  heroNote: string;
  exact: string;
  kind: EvidenceKind;
  wait: string;
}> = [
  {
    no: "01",
    kicker: "解析能力",
    hero: "3×",
    heroNote: "节点历史解析峰值",
    exact: "解析能力：至少达到节点历史解析峰值的 3 倍",
    kind: "peak",
    wait: "先看解析能力",
  },
  {
    no: "02",
    kicker: "带宽冗余",
    hero: "2–3×",
    heroNote: "在 1 万 QPS 基础上",
    exact: "带宽：在满足 1 万 QPS 标识解析的基础上，具备 2–3 倍冗余",
    kind: "bandwidth",
    wait: "再看带宽冗余",
  },
  {
    no: "03",
    kicker: "整体可用性",
    hero: "99.99%",
    heroNote: "系统 / 存储 / 网络",
    exact: "可用性：系统、存储、网络高可用，整体可用性达到 99.99%",
    kind: "availability",
    wait: "最后看整体可用性",
  },
];

function EvidenceDemo({ kind }: { kind: EvidenceKind }) {
  if (kind === "peak") {
    return (
      <div className="a7-demo-peak" aria-hidden>
        <div className="a7-scale">
          <span className="a7-scale-label is-start">历史峰值</span>
          <span className="a7-scale-label is-end">3 倍容量</span>
          <span className="a7-scale-bar">
            <span className="a7-scale-fill" />
            <span className="a7-scale-marker" />
          </span>
        </div>
        <p className="a7-demo-note">按真实经受过的最大压力估算</p>
      </div>
    );
  }
  if (kind === "bandwidth") {
    return (
      <div className="a7-demo-bandwidth" aria-hidden>
        <div className="a7-band-row">
          <span className="a7-band-label">基础</span>
          <span className="a7-band-track">
            <span className="a7-band-fill is-base" />
          </span>
          <span className="a7-band-value">1 万 QPS</span>
        </div>
        <div className="a7-band-row">
          <span className="a7-band-label">冗余</span>
          <span className="a7-band-track">
            <span className="a7-band-fill is-redundancy" />
          </span>
          <span className="a7-band-value">2–3 倍</span>
        </div>
        <p className="a7-demo-note">高峰来临时不被挤爆</p>
      </div>
    );
  }
  return (
    <div className="a7-demo-availability" aria-hidden>
      {[
        ["系统", "系统持续可用"],
        ["存储", "存储持续可用"],
        ["网络", "网络持续可用"],
      ].map(([label], index) => (
        <span key={label} className="a7-layer" style={{ "--a7-i": String(index) } as CSSProperties}>
          <span className="a7-layer-tick">✓</span>
          {label}
        </span>
      ))}
      <p className="a7-demo-note">三环同时成立，服务才连续</p>
    </div>
  );
}

export default function PerformanceEvidence({ step }: ChapterStepProps) {
  const state: PerformanceState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);
  const provenanceFirmed = stateIndex >= 3;

  return (
    <div className="scene-pad a7-scene" data-state={state}>
      <header className="a7-head">
        <p className="a7-kicker">第三问 · 性能</p>
        <h1 className="a7-title">性能验收的典型指标</h1>
        <p className="a7-sub">先看三项指标，再看它们归到哪一版</p>
      </header>

      <div className="a7-main">
        <section className={`a7-provenance${provenanceFirmed ? " is-firmed" : ""}`}>
          <div className="a7-prov-left">
            <span className="a7-prov-kicker">来源带 · 版本归属</span>
            <p className="a7-prov-title">2021 年建设导则</p>
          </div>
          <div className="a7-prov-right">
            {provenanceFirmed ? (
              <>
                <p className="a7-prov-exact">
                  指标归属：2021 年建设导则列出的典型指标；实际建设依据适用的标准和验收要求确定指标
                </p>
                <span className="a7-prov-stamp">按适用标准确定</span>
              </>
            ) : (
              <span className="a7-prov-tag">典型指标 · 待确认归属</span>
            )}
          </div>
        </section>

        <ol className="a7-grid" aria-label="三项性能证据">
          {EVIDENCE.map((item, index) => {
            const filled = stateIndex >= index;
            return (
              <li
                key={item.no}
                className={`a7-card${filled ? " is-filled" : ""}`}
                style={{ "--a7-i": String(index) } as CSSProperties}
              >
                <div className="a7-card-top">
                  <span className="a7-card-no hero-num">{item.no}</span>
                  <span className="a7-card-kicker">{filled ? item.kicker : "待展开"}</span>
                </div>
                {filled ? (
                  <>
                    <div className="a7-hero-row">
                      <span className="a7-hero hero-num">{item.hero}</span>
                      <span className="a7-hero-note">{item.heroNote}</span>
                    </div>
                    <div className="a7-card-demo">
                      <EvidenceDemo kind={item.kind} />
                    </div>
                    <p className="a7-exact">{item.exact}</p>
                  </>
                ) : (
                  <p className="a7-card-wait">{item.wait}</p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
