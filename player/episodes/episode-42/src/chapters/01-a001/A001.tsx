import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A001.css";

const states = ["carrier-capabilities-stated", "boundary-question-raised"] as const;

const capabilities = [
  { id: "01", title: "嵌入设备", detail: "载体嵌入设备内部" },
  { id: "02", title: "主动发起连接", detail: "借助自身或所在终端的通信能力" },
  { id: "03", title: "承载标识与安全材料", detail: "标识与安全材料由载体承载" },
] as const;

function CarrierDrawing() {
  return (
    <svg
      className="cb-drawing"
      viewBox="0 0 1140 700"
      role="img"
      aria-label="主动标识载体嵌入设备的示意图：载体在设备内部，经自身或所在终端主动发起连接，并承载标识与安全材料"
    >
      <g className="cb-tick" aria-hidden>
        <path d="M24 56 V24 H56" />
        <path d="M1084 24 H1116 V56" />
        <path d="M1116 644 V676 H1084" />
        <path d="M56 676 H24 V644" />
      </g>

      <rect className="cb-housing" x="70" y="100" width="620" height="470" rx="6" pathLength={1} />
      <text className="cb-caption" x="90" y="596">设备</text>

      <g className="cb-panel" aria-hidden>
        <rect x="110" y="150" width="200" height="300" rx="4" />
        <line x1="130" y1="200" x2="290" y2="200" />
        <line x1="130" y1="240" x2="290" y2="240" />
        <line x1="130" y1="280" x2="250" y2="280" />
        <circle cx="150" cy="340" r="10" />
        <circle cx="190" cy="340" r="10" />
        <circle cx="230" cy="340" r="10" />
        <line x1="110" y1="500" x2="310" y2="500" />
        <line x1="110" y1="520" x2="310" y2="520" />
        <line x1="110" y1="540" x2="310" y2="540" />
      </g>

      <text className="cb-label" x="475" y="222" textAnchor="middle">主动标识载体</text>

      <g className="cb-module">
        <rect className="cb-carrier" x="390" y="250" width="170" height="120" rx="4" />
        <rect className="cb-chip" x="412" y="272" width="44" height="44" rx="2" />
        <line className="cb-chip-pin" x1="412" y1="280" x2="400" y2="280" />
        <line className="cb-chip-pin" x1="412" y1="292" x2="400" y2="292" />
        <line className="cb-chip-pin" x1="412" y1="304" x2="400" y2="304" />
      </g>

      <g className="cb-tokens">
        <path className="cb-soft-line" d="M475 370 V396 M390 396 H680 M445 396 V430 M605 396 V430" />
        <rect className="cb-token" x="390" y="430" width="120" height="46" rx="4" />
        <text className="cb-token-text" x="450" y="461" textAnchor="middle">标识</text>
        <rect className="cb-token" x="530" y="430" width="150" height="46" rx="4" />
        <text className="cb-token-text" x="605" y="461" textAnchor="middle">安全材料</text>
      </g>

      <g className="cb-route">
        <path
          className="cb-signal"
          d="M560 300 H620 V180 H700"
          pathLength={1}
        />
        <path className="cb-signal-pulse" d="M560 300 H620 V180 H700" />
        <circle className="cb-grommet" cx="690" cy="180" r="7" />
        <g className="cb-arcs" aria-hidden>
          <path d="M720 155 A34 34 0 0 1 720 205" />
          <path d="M742 140 A54 54 0 0 1 742 220" />
          <path d="M764 125 A74 74 0 0 1 764 235" />
        </g>
        <text className="cb-accent-label" x="700" y="116">主动连接</text>
      </g>

      <g className="cb-terminal-group">
        <path className="cb-soft-line" d="M560 355 H700 V490 H760" />
        <circle className="cb-grommet" cx="690" cy="355" r="6" />
        <rect className="cb-terminal" x="760" y="430" width="220" height="120" rx="4" />
        <text className="cb-label" x="870" y="498" textAnchor="middle">所在终端</text>
      </g>

      <g className="cb-pin cb-pin-1" aria-hidden>
        <circle cx="350" cy="310" r="19" />
        <text x="350" y="317" textAnchor="middle">01</text>
        <line className="cb-pin-line" x1="369" y1="310" x2="390" y2="310" />
      </g>
      <g className="cb-pin cb-pin-2" aria-hidden>
        <circle cx="640" cy="140" r="19" />
        <text x="640" y="147" textAnchor="middle">02</text>
        <line className="cb-pin-line" x1="640" y1="159" x2="640" y2="180" />
      </g>
      <g className="cb-pin cb-pin-3" aria-hidden>
        <circle cx="350" cy="453" r="19" />
        <text x="350" y="460" textAnchor="middle">03</text>
        <line className="cb-pin-line" x1="369" y1="453" x2="390" y2="453" />
      </g>
    </svg>
  );
}

export default function A001({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const questionDominant = state === "boundary-question-raised";

  return (
    <div className="cb-scene scene-pad">
      <header className="cb-head">
        <h1 className="cb-title">主动标识适合哪些行业场景</h1>
        <div className="cb-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className="cb-main">
        <figure className={`cb-sheet card${questionDominant ? " is-dim" : ""}`}>
          <CarrierDrawing />
        </figure>

        <section className={`cb-notes${questionDominant ? " is-weak" : ""}`} aria-label="载体能力">
          <p className="cb-notes-head">载体能做什么</p>
          {capabilities.map((item) => (
            <article className="cb-note" key={item.id}>
              <span className="cb-note-idx hero-num">{item.id}</span>
              <div className="cb-note-body">
                <h2 className="cb-note-title">{item.title}</h2>
                <p className="cb-note-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </section>
      </div>

      <div
        className={`cb-questions${questionDominant ? " is-on" : ""}`}
        aria-hidden={!questionDominant}
      >
        <p className="cb-q cb-q-main">这样的载体，<br />到底该用在哪儿？</p>
        <p className="cb-q">是不是所有行业都适合？</p>
        <p className="cb-q">换个行业，是不是就得换一套办法？</p>
        <p className="cb-q-close">今天我们就把这个问题讲清楚。</p>
      </div>
    </div>
  );
}
