import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002PassiveEntry.css";

const states = [
  "anchor-established",
  "encoding-attached",
  "passive-path",
  "entry-not-system",
] as const;

const SURFACES = [
  { id: "device", label: "设备", note: "设备表面", position: "top" },
  { id: "material", label: "物料", note: "物料表面", position: "left" },
  { id: "semi", label: "半成品", note: "半成品表面", position: "right" },
  { id: "product", label: "成品", note: "成品表面", position: "bottom" },
] as const;

function DeviceIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a2-icon" aria-hidden>
      <rect x="12" y="20" width="40" height="20" rx="3" />
      <path d="M20 40v14h24V40M26 26h12M32 26v8" />
      <path d="M44 30h8M44 34h8" />
    </svg>
  );
}

function MaterialIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a2-icon" aria-hidden>
      <path d="M12 28l20-10 20 10-20 10-20-10z" />
      <path d="M12 28v16l20 10 20-10V28M32 38v16" />
    </svg>
  );
}

function SemiIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a2-icon" aria-hidden>
      <circle cx="32" cy="32" r="10" />
      <path d="M32 8v10M32 46v10M8 32h10M46 32h10M15 15l7 7M42 42l7 7M49 15l-7 7M22 42l-7 7" />
    </svg>
  );
}

function ProductIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a2-icon" aria-hidden>
      <rect x="14" y="16" width="36" height="36" rx="4" />
      <path d="M23 34l6 6 12-14" />
    </svg>
  );
}

function LinearGlyph() {
  const bars: Array<[number, number, number]> = [
    [4, 2, 12], [9, 3, 17], [15, 2, 14], [20, 4, 18], [27, 2, 12], [32, 3, 16], [38, 2, 19],
  ];
  return (
    <svg viewBox="0 0 48 28" className="a2-code-glyph" aria-hidden>
      {bars.map(([x, w, h]) => (
        <rect key={x} x={x} y={20 - h} width={w} height={h} />
      ))}
      <line x1="2" y1="24" x2="46" y2="24" />
    </svg>
  );
}

function PlaneGlyph() {
  const cells: Array<[number, number]> = [
    [9, 5], [17, 5], [27, 5], [35, 5],
    [9, 12], [21, 12], [29, 12], [37, 12],
    [13, 19], [21, 19], [31, 19],
  ];
  return (
    <svg viewBox="0 0 48 28" className="a2-code-glyph" aria-hidden>
      <rect x="4" y="2" width="40" height="24" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="5" height="5" className="a2-code-cell" />
      ))}
    </svg>
  );
}

const SURFACE_ICONS = {
  device: DeviceIcon,
  material: MaterialIcon,
  semi: SemiIcon,
  product: ProductIcon,
} as const;

export default function A002PassiveEntry({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const attached = phase >= 1;
  const pathOn = phase >= 2;
  const boundaryOn = phase >= 3;

  return (
    <div className={`a2-scene scene-pad a2-phase-${phase}`}>
      <header className={`a2-head${boundaryOn ? " is-boundary" : ""}`}>
        <div>
          <p className="a2-kicker">共同前提 · 被动标识载体</p>
          <h1 className="a2-title">
            两类码都是<em>被动入口</em>
          </h1>
        </div>
        <div className="a2-callback">
          <span className="a2-callback-tag">承接 A001</span>
          <span>同一件货的选择</span>
        </div>
      </header>

      <div className="a2-main">
        <section className={`a2-field${attached ? " is-attached" : ""}`}>
          <div className="a2-ring" aria-hidden />
          <svg className="a2-connectors" viewBox="0 0 1120 640" aria-hidden>
            <line x1="560" y1="264" x2="560" y2="120" />
            <line x1="280" y1="389" x2="240" y2="389" />
            <line x1="840" y1="389" x2="880" y2="389" />
            <line x1="560" y1="514" x2="560" y2="658" />
          </svg>

          {SURFACES.map((surface, i) => {
            const Icon = SURFACE_ICONS[surface.id];
            return (
              <div
                key={surface.id}
                className={`a2-surface card a2-surface--${surface.position}`}
                style={{ "--a2-i": String(i) } as CSSProperties}
              >
                <span className="a2-surface-icon">
                  <Icon />
                </span>
                <span className="a2-surface-copy">
                  <span className="a2-surface-label">{surface.label}</span>
                  <span className="a2-surface-note">{surface.note}</span>
                </span>
              </div>
            );
          })}


          <div className="a2-anchor card">
            <p className="a2-anchor-kicker">工业互联网标识编码</p>
            <p className="a2-anchor-hero">一个对象在系统中的身份编码</p>
            <div className="a2-anchor-codes">
              <span className="a2-code-chip">
                <LinearGlyph />
                一维码
              </span>
              <span className="a2-code-chip">
                <PlaneGlyph />
                二维码
              </span>
              <span className="a2-code-shared">共同承载</span>
            </div>
          </div>

          <div className={`a2-shared${attached ? " is-on" : ""}`}>
            <span className="a2-shared-rule" />
            <span>同一段身份编码 · 贴到对象表面</span>
            <span className="a2-shared-rule" />
          </div>
        </section>

        <aside className={`a2-side${pathOn ? " is-path" : ""}`}>
          <div className={`a2-path card${pathOn ? " is-on" : ""}`}>
            <div className="a2-path-head">
              <span className="a2-path-title">被动读取路径</span>
              <span className="a2-path-tag">逐层交接</span>
            </div>

            <p className="a2-path-idle">读取路径待接入</p>

            <div className="a2-path-chain">
              <div className="a2-path-node">
                <span className="a2-node-index hero-num">01</span>
                <div className="a2-node-copy">
                  <p className="a2-node-name">对象表面上的码面</p>
                  <p className="a2-node-note">只承载那段标识编码</p>
                </div>
              </div>
              <span className="a2-path-link" aria-hidden />
              <div className="a2-path-node">
                <span className="a2-node-index hero-num">02</span>
                <div className="a2-node-copy">
                  <p className="a2-node-name">识读设备</p>
                  <p className="a2-node-note">扫描枪 · 手机 · PDA</p>
                </div>
              </div>
              <span className="a2-path-link" aria-hidden />
              <div className="a2-path-node">
                <span className="a2-node-index hero-num">03</span>
                <div className="a2-node-copy">
                  <p className="a2-node-name">后续系统</p>
                  <p className="a2-node-note">接收并处理读出的内容</p>
                </div>
              </div>
            </div>

            <p className="a2-path-foot">设备把码读出来，再交给后面的系统处理。</p>

            <div className="a2-negative">
              <span className="a2-negative-mark">×</span>
              <span>两类码本身不负责联网</span>
              <span className="a2-negative-sep" />
              <span>不是独立运行的信息系统</span>
            </div>
          </div>

          <div className={`a2-boundary card${boundaryOn ? " is-on" : ""}`}>
            <p className="a2-boundary-kicker">边界</p>
            <p className="a2-boundary-text">
              码面是对象入口，<em>不是信息系统本身</em>
            </p>
            <span className="a2-boundary-stamp">入口 ≠ 本体</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
