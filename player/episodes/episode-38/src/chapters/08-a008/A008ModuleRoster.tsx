import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008ModuleRoster.css";

function ControlGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="mm-glyph" aria-hidden>
      <rect x="26" y="14" width="48" height="48" rx="4" className="mm-chip" />
      <line x1="10" y1="26" x2="26" y2="26" className="mm-pin" />
      <line x1="10" y1="40" x2="26" y2="40" className="mm-pin" />
      <line x1="10" y1="54" x2="26" y2="54" className="mm-pin" />
      <line x1="74" y1="26" x2="90" y2="26" className="mm-pin" />
      <line x1="74" y1="40" x2="90" y2="40" className="mm-pin" />
      <line x1="74" y1="54" x2="90" y2="54" className="mm-pin" />
      <rect x="42" y="30" width="16" height="16" className="mm-chip-core" />
    </svg>
  );
}

function DataGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="mm-glyph" aria-hidden>
      <circle cx="26" cy="58" r="7" className="mm-dot" />
      <path d="M42 46 a20 20 0 0 1 0 24" className="mm-wave" />
      <path d="M54 34 a32 32 0 0 1 0 48" className="mm-wave" />
      <line x1="14" y1="66" x2="88" y2="66" className="mm-base" />
      <circle cx="72" cy="22" r="5" className="mm-dot" />
    </svg>
  );
}

function NetworkGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="mm-glyph" aria-hidden>
      <circle cx="20" cy="20" r="7" className="mm-node" />
      <circle cx="82" cy="20" r="7" className="mm-node" />
      <circle cx="51" cy="62" r="7" className="mm-node" />
      <line x1="27" y1="24" x2="44" y2="56" className="mm-link" />
      <line x1="75" y1="24" x2="58" y2="56" className="mm-link" />
      <line x1="27" y1="20" x2="75" y2="20" className="mm-link" />
    </svg>
  );
}

function PowerGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="mm-glyph" aria-hidden>
      <rect x="24" y="22" width="52" height="44" rx="5" className="mm-battery" />
      <rect x="34" y="14" width="18" height="8" className="mm-battery-cap" />
      <path d="M54 30 l-14 20 h12 l-6 16 20 -22 h-12 z" className="mm-bolt" />
    </svg>
  );
}

function PeripheralGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="mm-glyph" aria-hidden>
      <rect x="12" y="28" width="46" height="24" rx="4" className="mm-plug" />
      <line x1="58" y1="34" x2="76" y2="34" className="mm-cable" />
      <line x1="58" y1="46" x2="76" y2="46" className="mm-cable" />
      <rect x="76" y="24" width="14" height="32" rx="3" className="mm-port" />
      <line x1="26" y1="24" x2="26" y2="12" className="mm-cable" />
      <line x1="40" y1="24" x2="40" y2="12" className="mm-cable" />
    </svg>
  );
}

const MODULES = [
  { index: "01", name: "主控模块", duty: "组织终端整体功能", Glyph: ControlGlyph },
  { index: "02", name: "数据接入模块", duty: "面对现场数据", Glyph: DataGlyph },
  { index: "03", name: "网络接入模块", duty: "连接网络那一侧", Glyph: NetworkGlyph },
  { index: "04", name: "电源模块", duty: "保障供电", Glyph: PowerGlyph },
  { index: "05", name: "外设接口模块", duty: "连接外部设备", Glyph: PeripheralGlyph },
] as const;

export default function A008ModuleRoster(_props: ChapterStepProps) {
  return (
    <section className="mm-scene scene-pad" data-state="five-modules-equal" aria-label="A008 五类模块分工">
      <header className="mm-head">
        <h1 className="mm-title">终端按职责分成五类模块</h1>
      </header>

      <div className="mm-main">
        <div className="mm-host" aria-hidden>
          <span className="mm-host-label">工业终端</span>
          <span className="mm-host-line" />
        </div>

        <div className="mm-cards">
          {MODULES.map((module, i) => (
            <article
              key={module.index}
              className="mm-card"
              style={{ "--mm-i": String(i) } as CSSProperties}
            >
              <span className="mm-idx hero-num">{module.index}</span>
              <div className="mm-icon">
                <module.Glyph />
              </div>
              <p className="mm-name">{module.name}</p>
              <p className="mm-duty">{module.duty}</p>
              <span className="mm-connector" aria-hidden />
            </article>
          ))}
        </div>

        <p className="mm-caption">五类模块各担一段职责，共同支撑终端的现场功能</p>
      </div>
    </section>
  );
}
