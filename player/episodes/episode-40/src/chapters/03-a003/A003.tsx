import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const states = ["layer-positioned", "devices-and-actions"] as const;
type A003State = (typeof states)[number];

/** 生产设备：机床类轮廓 */
function ProductionGlyph() {
  return (
    <svg viewBox="0 0 160 120" className="a3-glyph" aria-hidden>
      <path d="M24 100 H136" />
      <rect x="40" y="44" width="80" height="42" />
      <path d="M58 44 V24 H98 V44" />
      <path d="M72 86 V68 H90 V86" />
      <path d="M44 100 V110 H52 V100" />
      <path d="M108 100 V110 H116 V100" />
    </svg>
  );
}

/** 传感设备：探头 + 信号弧 */
function SensingGlyph() {
  return (
    <svg viewBox="0 0 160 120" className="a3-glyph" aria-hidden>
      <path d="M28 100 H136" />
      <circle cx="56" cy="58" r="11" />
      <path d="M56 69 V100" />
      <path d="M74 44 A26 26 0 0 1 74 72" />
      <path d="M88 32 A42 42 0 0 1 88 84" />
      <path d="M102 22 A58 58 0 0 1 102 94" />
    </svg>
  );
}

/** 仪器仪表：表盘 + 指针 */
function InstrumentGlyph() {
  return (
    <svg viewBox="0 0 160 120" className="a3-glyph" aria-hidden>
      <circle cx="80" cy="60" r="34" />
      <path d="M80 60 L98 38" />
      <path d="M52 36 V28 M80 26 V18 M108 36 V28" />
      <path d="M64 94 H96" />
      <path d="M68 100 H92" />
      <circle cx="80" cy="60" r="3" />
    </svg>
  );
}

/** 监控设备：监视屏 + 现场波形 */
function MonitorGlyph() {
  return (
    <svg viewBox="0 0 160 120" className="a3-glyph" aria-hidden>
      <rect x="28" y="30" width="104" height="62" />
      <path d="M52 62 H66 L74 46 L88 74 L96 60 H110" />
      <path d="M72 92 H88 M80 92 V102" />
      <path d="M58 108 H102" />
    </svg>
  );
}

const DEVICES = [
  { key: "production", name: "生产设备", Glyph: ProductionGlyph },
  { key: "sensing", name: "传感设备", Glyph: SensingGlyph },
  { key: "instrument", name: "仪器仪表", Glyph: InstrumentGlyph },
  { key: "monitor", name: "监控设备", Glyph: MonitorGlyph },
] as const;

const ACTIONS = [
  { key: "collect", label: "数据采集", kind: "up" },
  { key: "comm", label: "通信", kind: "both" },
  { key: "control", label: "反向控制", kind: "down" },
] as const;

function DirectionGlyph({ kind }: { kind: "up" | "both" | "down" }) {
  if (kind === "up") {
    return (
      <svg viewBox="0 0 64 64" className="a3-dir" aria-hidden>
        <path d="M32 56 V12" className="a3-dir-line" />
        <path d="M20 24 L32 12 L44 24" className="a3-dir-head" />
        <circle cx="32" cy="56" r="4" className="a3-pulse is-up" />
      </svg>
    );
  }
  if (kind === "both") {
    return (
      <svg viewBox="0 0 64 64" className="a3-dir" aria-hidden>
        <path d="M24 56 V12" className="a3-dir-line" />
        <path d="M44 12 V56" className="a3-dir-line is-dashed" />
        <path d="M17 24 L24 12 L31 24" className="a3-dir-head" />
        <path d="M37 44 L44 56 L51 44" className="a3-dir-head" />
        <circle cx="24" cy="46" r="4" className="a3-pulse is-up" />
        <circle cx="44" cy="22" r="4" className="a3-pulse is-down" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="a3-dir" aria-hidden>
      <path d="M32 12 V56" className="a3-dir-line" />
      <path d="M20 44 L32 56 L44 44" className="a3-dir-head" />
      <circle cx="32" cy="12" r="4" className="a3-pulse is-down" />
    </svg>
  );
}

export default function A003Chapter({ step }: ChapterStepProps) {
  const state: A003State = states[step] ?? states[states.length - 1]!;
  const filled = state === "devices-and-actions";

  return (
    <div className={`a3-scene scene-pad is-${state}`}>
      <header className="a3-head">
        <p className="a3-kicker">服务架构 · 第一层</p>
        <h1 className="a3-title">
          终端设备层：<em>感知现场</em>
        </h1>
      </header>

      <div className="a3-main">
        <aside className="a3-locator">
          <p className="a3-loc-kicker">层定位</p>
          <span className="a3-loc-index hero-num">01</span>
          <h2 className="a3-loc-title">终端设备层</h2>
          <p className="a3-loc-note">先从最贴近现场的一层说起</p>
          <span className="a3-loc-line" aria-hidden />
          <span className="a3-loc-caption">现场</span>
        </aside>

        <div className={`a3-link a3-link-loc${filled ? " is-on" : ""}`} aria-hidden>
          <svg viewBox="0 0 48 100" preserveAspectRatio="none">
            <path d="M4 50 H44" pathLength={1} />
            <path d="M34 43 L44 50 L34 57" pathLength={1} />
          </svg>
        </div>

        <div className="a3-devices" aria-label="终端设备层的四类设备">
          {DEVICES.map((device, i) => {
            const Glyph = device.Glyph;
            return (
              <div
                key={device.key}
                className="a3-device card"
                style={{ "--a3-i": String(i) } as CSSProperties}
              >
                <span className="a3-device-glyph">
                  <Glyph />
                </span>
                {filled ? (
                  <span className="a3-device-name">{device.name}</span>
                ) : (
                  <span className="a3-device-blank" aria-hidden />
                )}
              </div>
            );
          })}
        </div>

        <div className={`a3-link a3-link-act${filled ? " is-on" : ""}`} aria-hidden>
          <svg viewBox="0 0 48 100" preserveAspectRatio="none">
            <path d="M4 50 H16" pathLength={1} />
            <path d="M16 16.7 V83.3" pathLength={1} />
            <path d="M16 16.7 H46" pathLength={1} />
            <path d="M16 50 H46" pathLength={1} />
            <path d="M16 83.3 H46" pathLength={1} />
          </svg>
        </div>

        <section className={`a3-actions${filled ? " is-on" : ""}`} aria-label="终端设备层的三项职责">
          {ACTIONS.map((action, i) => (
            <div
              key={action.key}
              className="a3-action"
              style={{ "--a3-i": String(i) } as CSSProperties}
            >
              {filled ? (
                <>
                  <span className="a3-action-kicker">职责</span>
                  <span className="a3-action-name">{action.label}</span>
                  <span className="a3-action-dir">
                    <DirectionGlyph kind={action.kind} />
                  </span>
                </>
              ) : (
                <span className="a3-action-blank" aria-hidden />
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
