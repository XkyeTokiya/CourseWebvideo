import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import placeholderM004 from "./assets/M004.png";
import "./AcceptanceChecklist.css";

const stateByStep = [
  "baseline-recalled",
  "four-layer-checklist-complete",
  "four-layers-evidenced",
] as const;
type AcceptanceState = (typeof stateByStep)[number];

type LayerGlyph = "data" | "interface" | "performance" | "deployment";

const LAYERS: ReadonlyArray<{
  no: string;
  topic: string;
  question: string;
  glyph: LayerGlyph;
}> = [
  { no: "01", topic: "数据", question: "能不能管理、能不能同步", glyph: "data" },
  { no: "02", topic: "接口", question: "四类角色是不是全覆盖", glyph: "interface" },
  { no: "03", topic: "性能", question: "是不是留足冗余", glyph: "performance" },
  { no: "04", topic: "部署", question: "资源是不是承诺可扩展", glyph: "deployment" },
];

const EVIDENCE_LINE = "四层同时落到证据上，才从“能运行”走向“可验收、可持续演进”";

function LayerMark({ kind }: { kind: LayerGlyph }) {
  if (kind === "data") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden>
        <ellipse cx="36" cy="17" rx="23" ry="8" />
        <path d="M13 17v19c0 4.4 10.3 8 23 8s23-3.6 23-8V17" />
        <path d="M13 36v19c0 4.4 10.3 8 23 8s23-3.6 23-8V36" />
      </svg>
    );
  }
  if (kind === "interface") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden>
        <rect x="5" y="8" width="22" height="16" />
        <rect x="45" y="48" width="22" height="16" />
        <path d="M27 16h13v22" />
        <path d="M37 33l3 5 3-5" />
        <path d="M45 56H32V34" />
        <path d="M35 39l-3-5-3 5" />
      </svg>
    );
  }
  if (kind === "performance") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden>
        <path d="M10 49a26 26 0 0 1 52 0" />
        <path d="M15 40l4 2M36 25v5M57 40l-4 2" />
        <line x1="36" y1="49" x2="52" y2="31" />
        <circle cx="36" cy="49" r="3.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 72 72" aria-hidden>
      <rect x="16" y="46" width="40" height="12" />
      <rect x="16" y="27" width="40" height="12" />
      <rect x="16" y="8" width="40" height="12" />
      <path d="M10 14l-4 4 4 4M62 58l4-4-4-4" />
    </svg>
  );
}

function ConvergeMark() {
  return (
    <div className="a10-converge" aria-hidden>
      <svg viewBox="0 0 190 150">
        {[0, 1, 2, 3].map((index) => (
          <path
            key={index}
            className="a10-converge-line"
            style={{ "--a10-i": String(index) } as CSSProperties}
            d={`M6 ${18 + index * 38} H74 Q110 ${18 + index * 38} 128 75`}
            pathLength={1}
          />
        ))}
        <circle className="a10-converge-dot" cx="140" cy="75" r="9" />
      </svg>
      <span className="a10-converge-label">技术底线</span>
    </div>
  );
}

export default function AcceptanceChecklist({ step }: ChapterStepProps) {
  const state: AcceptanceState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);
  // 0 = 只有读图顺序骨架，1 = 四层核对点铺开，2 = 四层同时落到证据上
  const level = Math.min(stateIndex, 2);
  const evidenced = stateIndex >= 2;

  return (
    <div className="scene-pad a10-scene" data-state={state}>
      <header className="a10-head">
        <p className="a10-kicker">回到开头 · 四层验收清单</p>
        <h1 className="a10-title">四层技术验收清单</h1>
      </header>

      <div className="a10-main">
        <aside className="a10-side">
          <figure className="a10-media">
            <img
              src={placeholderM004}
              alt="建设现场里，工程师对着摊开的复核清单逐项核对设备与记录"
            />
            <figcaption>
              <span className="a10-media-id">M004 · 建设现场复核</span>
              <span className="a10-media-tag">回扣开场的四个问题</span>
            </figcaption>
          </figure>

          <section className="a10-basis" aria-label="技术底线的口径">
            <span className="a10-basis-kicker">底线口径</span>
            <div className="a10-basis-off">
              <span className="a10-basis-off-text">组件越多越好</span>
              <svg className="a10-basis-slash" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden>
                <line x1="1" y1="4" x2="99" y2="20" pathLength={1} vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="a10-basis-on">
              <span className="a10-basis-arrow" aria-hidden>
                →
              </span>
              <span className="a10-basis-on-text">每一块都能回到可复核的问题</span>
            </div>
          </section>
        </aside>

        <div className="a10-reading">
          <div className="a10-reading-head">
            <span className="a10-reading-kicker">读图顺序 · 01 → 04</span>
            {level === 0 && <span className="a10-reading-wait">四层核对点待铺开</span>}
          </div>

          <ol className="a10-rail" aria-label="四层验收清单">
            {LAYERS.map((layer, index) => (
              <li
                key={layer.no}
                className={`a10-item is-level-${level}`}
                style={{ "--a10-i": String(index) } as CSSProperties}
              >
                <span className="a10-item-node">
                  <span className="a10-item-no hero-num">{layer.no}</span>
                </span>
                <div className="a10-item-copy">
                  {level >= 1 ? (
                    <>
                      <span className="a10-item-topic">{layer.topic}</span>
                      <p className="a10-item-question">{layer.question}</p>
                    </>
                  ) : (
                    <>
                      <span className="a10-item-slot" aria-hidden />
                      <span className="a10-item-slot is-short" aria-hidden />
                    </>
                  )}
                </div>
                {level >= 1 && (
                  <>
                    <span className="a10-item-mark" aria-hidden>
                      <LayerMark kind={layer.glyph} />
                    </span>
                    <span className="a10-item-box">
                      <span className="a10-item-box-label">核对点</span>
                    </span>
                  </>
                )}
                {evidenced && (
                  <span className="a10-item-evidence" aria-label="已落到证据">
                    <svg viewBox="0 0 24 24" aria-hidden>
                      <path d="M5 12.5L10 17.5L19 6.5" pathLength={1} />
                    </svg>
                    已落到证据
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <section
        className={`a10-verdict${evidenced ? " is-on" : ""}`}
        aria-label="四层汇成的收束结论"
      >
        <div className="a10-verdict-copy">
          <span className="a10-verdict-kicker">四层证据 → 结论</span>
          {evidenced ? (
            <p className="a10-verdict-text">{EVIDENCE_LINE}</p>
          ) : (
            <span className="a10-verdict-slot" aria-hidden />
          )}
        </div>
        {evidenced && <ConvergeMark />}
      </section>
    </div>
  );
}
