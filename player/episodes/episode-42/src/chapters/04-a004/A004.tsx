import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const states = ["connect-need-stated", "data-usage-stated"] as const;

const USES = [
  { name: "采集", glyph: "fetch" },
  { name: "抄表", glyph: "meter" },
  { name: "在线监控", glyph: "monitor" },
  { name: "实时监测", glyph: "wave" },
  { name: "资产管理", glyph: "asset" },
] as const;

function DeviceGlyph() {
  return (
    <svg className="cd-device" viewBox="0 0 160 120" aria-hidden>
      <rect x="22" y="30" width="96" height="62" rx="4" className="cd-struct" />
      <line x1="22" y1="52" x2="118" y2="52" className="cd-soft" />
      <circle cx="42" cy="72" r="8" className="cd-accent-stroke" />
      <line x1="58" y1="68" x2="100" y2="68" className="cd-soft" />
      <line x1="58" y1="80" x2="88" y2="80" className="cd-soft" />
      <line x1="132" y1="61" x2="152" y2="61" className="cd-soft" />
      <line x1="30" y1="92" x2="30" y2="100" className="cd-soft" />
      <line x1="110" y1="92" x2="110" y2="100" className="cd-soft" />
    </svg>
  );
}

function UseGlyph({ kind }: { kind: (typeof USES)[number]["glyph"] }) {
  if (kind === "fetch") {
    return (
      <svg className="cd-use-svg" viewBox="0 0 60 60" aria-hidden>
        <line x1="30" y1="10" x2="30" y2="34" className="cd-accent-stroke" />
        <path d="M22 28 L30 40 L38 28" className="cd-accent-stroke" />
        <path d="M14 44 H46 L40 52 H20 Z" className="cd-soft-fill" />
      </svg>
    );
  }
  if (kind === "meter") {
    return (
      <svg className="cd-use-svg" viewBox="0 0 60 60" aria-hidden>
        <circle cx="30" cy="30" r="18" className="cd-struct" />
        <line x1="30" y1="30" x2="42" y2="20" className="cd-accent-stroke" />
        <circle cx="30" cy="30" r="3" className="cd-accent-fill" />
      </svg>
    );
  }
  if (kind === "monitor") {
    return (
      <svg className="cd-use-svg" viewBox="0 0 60 60" aria-hidden>
        <rect x="8" y="12" width="44" height="30" rx="3" className="cd-struct" />
        <polyline points="15,30 23,30 27,22 33,36 37,30 45,30" className="cd-accent-stroke" />
        <line x1="22" y1="50" x2="38" y2="50" className="cd-soft" />
      </svg>
    );
  }
  if (kind === "wave") {
    return (
      <svg className="cd-use-svg" viewBox="0 0 60 60" aria-hidden>
        <line x1="10" y1="30" x2="50" y2="30" className="cd-soft" />
        <polyline points="12,30 20,30 24,18 30,42 36,24 40,30 48,30" className="cd-accent-stroke" />
      </svg>
    );
  }
  return (
    <svg className="cd-use-svg" viewBox="0 0 60 60" aria-hidden>
      <rect x="16" y="8" width="30" height="44" rx="3" className="cd-struct" />
      <line x1="24" y1="22" x2="38" y2="22" className="cd-soft" />
      <line x1="24" y1="30" x2="38" y2="30" className="cd-soft" />
      <line x1="24" y1="38" x2="32" y2="38" className="cd-soft" />
      <circle cx="22" cy="18" r="2" className="cd-accent-fill" />
      <circle cx="22" cy="26" r="2" className="cd-accent-fill" />
    </svg>
  );
}

export default function A004({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const open = state === "data-usage-stated";

  return (
    <div className="cd-scene scene-pad">
      <header className="cd-head">
        <p className="cd-kicker">维度二 · 维度三</p>
        <h1 className="cd-title">连接需求、数据用途</h1>
        <div className="cd-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className={`cd-split${open ? " is-open" : ""}`}>
        <section className="cd-panel cd-left">
          <div className="cd-inner">
            <div className="cd-panel-head">
              <span className="cd-panel-idx hero-num">02</span>
              <h2 className="cd-panel-title">连接需求</h2>
            </div>
            <p className="cd-question">需不需要自己联网？</p>

            <div className="cd-chain">
              <div className="cd-chain-node">
                <DeviceGlyph />
                <span className="cd-chain-name">设备</span>
              </div>
              <div className="cd-chain-step">
                <span className="cd-chain-arrow" aria-hidden>↓</span>
                <span className="cd-chain-text">主动发起连接</span>
              </div>
              <div className="cd-chain-step">
                <span className="cd-chain-arrow" aria-hidden>↓</span>
                <span className="cd-chain-text">把数据持续带回来</span>
              </div>
            </div>
          </div>
        </section>

        <section className="cd-panel cd-right">
          <div className="cd-inner-right">
            <div className="cd-panel-head">
              <span className="cd-panel-idx hero-num">03</span>
              <h2 className="cd-panel-title">数据用途</h2>
            </div>
            <p className="cd-question">拿回来干什么用？</p>
            <ul className="cd-uses">
              {USES.map((use) => (
                <li className="cd-use" key={use.name}>
                  <UseGlyph kind={use.glyph} />
                  <span className="cd-use-name">{use.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
