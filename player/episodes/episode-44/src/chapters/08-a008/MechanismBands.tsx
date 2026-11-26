import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./MechanismBands.css";

const stateByStep = [
  "peak-mechanism-formed",
  "redundancy-mechanism-formed",
  "availability-note-added",
  "expansion-path-laid",
] as const;
type MechanismState = (typeof stateByStep)[number];

const TRACE_POINTS =
  "M8 166 L48 152 L88 160 L128 136 L168 146 L208 118 L248 130 L288 100 L328 108 L368 72 L408 92 L448 84";
const TRACE_AREA = `${TRACE_POINTS} L448 190 L8 190 Z`;
const WAVE_POINTS =
  "M8 118 C40 116 52 112 74 116 S110 100 130 106 S166 92 190 98 S226 70 248 76 S286 64 308 70 S344 52 366 58 S404 44 452 50";

const EXPANSION = [
  { label: "数据库硬盘", detail: "按注册与解析数量扩容" },
  { label: "注册与解析系统", detail: "支持负载均衡" },
  { label: "带宽、计算、存储", detail: "按实际情况扩展" },
] as const;

function PeakDemo() {
  return (
    <div className="a8-peak">
      <svg className="a8-trace" viewBox="0 0 460 220" aria-hidden>
        <line className="a8-trace-baseline" x1="8" y1="190" x2="452" y2="190" />
        <path className="a8-trace-area" d={TRACE_AREA} />
        <path className="a8-trace-line" d={TRACE_POINTS} pathLength={1} />
        <line className="a8-trace-drop" x1="368" y1="72" x2="368" y2="190" />
        <circle className="a8-trace-dot" cx="368" cy="72" r="7" />
      </svg>
      <span className="a8-peak-flag">
        <span className="a8-peak-flag-label">历史峰值</span>
        <span className="a8-peak-flag-note">真实经受过的最大压力</span>
      </span>
    </div>
  );
}

function WaveDemo() {
  return (
    <div className="a8-wave">
      <svg viewBox="0 0 460 180" aria-hidden>
        <line className="a8-wave-ceiling" x1="8" y1="42" x2="452" y2="42" />
        <line className="a8-wave-base" x1="8" y1="128" x2="452" y2="128" />
        <path className="a8-wave-line" d={WAVE_POINTS} pathLength={1} />
      </svg>
      <div className="a8-wave-legend">
        <span className="a8-wave-key is-base">日常流量</span>
        <span className="a8-wave-key is-surge">高峰波动</span>
        <span className="a8-wave-key is-ceil">冗余余量</span>
      </div>
    </div>
  );
}

function AvailabilityDemo() {
  return (
    <div className="a8-avail">
      <div className="a8-avail-beam">
        <span>服务连续性</span>
        <i aria-hidden />
        <i aria-hidden />
        <i aria-hidden />
      </div>
      <div className="a8-avail-pillars">
        {["系统", "存储", "网络"].map((label, index) => (
          <span
            key={label}
            className="a8-avail-pillar"
            style={{ "--a8-i": String(index) } as CSSProperties}
          >
            <span className="a8-avail-rod" aria-hidden />
            <span className="a8-avail-label">{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ExpansionList() {
  return (
    <ul className="a8-expand">
      {EXPANSION.map((item, index) => (
        <li
          key={item.label}
          className="a8-expand-row"
          style={{ "--a8-i": String(index) } as CSSProperties}
        >
          <span className="a8-expand-label">{item.label}</span>
          <span className="a8-expand-detail">{item.detail}</span>
          <span className="a8-expand-arrow" aria-hidden>
            <svg viewBox="0 0 40 16">
              <path d="M2 8h30M25 2l8 6-8 6" />
            </svg>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function MechanismBands({ step }: ChapterStepProps) {
  const state: MechanismState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);
  const redundancyFilled = stateIndex >= 1;
  const availabilityAdded = stateIndex >= 2;
  const expansionLaid = stateIndex >= 3;

  return (
    <div className="scene-pad a8-scene" data-state={state}>
      <header className="a8-head">
        <p className="a8-kicker">第三问 · 性能的底层</p>
        <h1 className="a8-title">指标背后的机制与扩展路径</h1>
        <p className="a8-sub">不背数字，看三项机制怎么撑住容量与连续性</p>
      </header>

      <div className="a8-main">
        <div className="a8-bands">
          <section className="a8-band is-peak">
            <div className="a8-band-head">
              <span className="a8-band-no">机制一</span>
              <span className="a8-band-name">峰值估算</span>
              <span className="a8-band-tag">容量从哪来</span>
            </div>
            <div className="a8-band-body">
              <div className="a8-demo">
                <PeakDemo />
              </div>
              <div className="a8-band-copy">
                <h2>用历史解析峰值估算解析能力</h2>
                <p>峰值代表了节点真实经受过的最大压力，按它估容量，才不会凭空拍一个数。</p>
              </div>
            </div>
          </section>

          <section className={`a8-band is-redundancy${redundancyFilled ? " is-filled" : ""}`}>
            <div className="a8-band-head">
              <span className="a8-band-no">机制二</span>
              <span className="a8-band-name">冗余抗波动</span>
              <span className="a8-band-tag">高峰怎么扛</span>
            </div>
            {redundancyFilled ? (
              <div className="a8-band-body">
                <div className="a8-demo">
                  <WaveDemo />
                </div>
                <div className="a8-band-copy">
                  <h2>用带宽冗余抵抗流量波动</h2>
                  <p>高峰来临时，多出来的余量接住波动，不至于被挤爆。</p>
                </div>
              </div>
            ) : (
              <p className="a8-wait">再看带宽冗余怎么接住高峰</p>
            )}
          </section>
        </div>

        <aside className="a8-side">
          <section className={`a8-note is-avail${availabilityAdded ? " is-filled" : ""}`}>
            <div className="a8-note-head">
              <span className="a8-note-no">机制三</span>
              <span className="a8-note-name">整体可用性</span>
            </div>
            {availabilityAdded ? (
              <>
                <AvailabilityDemo />
                <p className="a8-note-copy">
                  系统、存储、网络的整体可用性保护服务连续性；任何一环出故障，服务都可能中断。
                </p>
              </>
            ) : (
              <p className="a8-wait">两条机制带之后，再看整体可用性</p>
            )}
          </section>

          <section className={`a8-note is-expand${expansionLaid ? " is-filled" : ""}`}>
            <div className="a8-note-head">
              <span className="a8-note-no">扩展路径</span>
              <span className="a8-note-name">往远了看</span>
            </div>
            {expansionLaid ? (
              <ExpansionList />
            ) : (
              <p className="a8-wait">机制讲完，再落到可扩展的工程路径</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
