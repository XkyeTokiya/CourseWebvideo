import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A002.css";

const STATE_BY_STEP = [
  "preset-materials-shown",
  "identity-proof-marked",
  "active-initiation-ready",
] as const;
type A002State = (typeof STATE_BY_STEP)[number];

const MATERIALS = [
  {
    idx: "01",
    name: "唯一序列号",
    note: "载体自己的唯一编号",
    glyph: "serial",
  },
  {
    idx: "02",
    name: "标识前缀预写号",
    note: "预先写入的标识前缀",
    glyph: "prefix",
  },
  {
    idx: "03",
    name: "安全认证证书",
    note: "由 CA 签发",
    glyph: "certificate",
  },
] as const;

function SerialGlyph() {
  const bars = [
    [8, 5],
    [17, 3],
    [24, 8],
    [36, 3],
    [43, 6],
    [53, 4],
    [61, 9],
    [74, 3],
    [81, 6],
  ] as const;
  return (
    <svg viewBox="0 0 96 54" className="a2-glyph" aria-hidden>
      <rect x="1" y="8" width="94" height="38" rx="4" className="a2-glyph-frame" />
      {bars.map(([x, w]) => (
        <rect key={x} x={x} y="17" width={w} height="20" className="a2-glyph-ink" />
      ))}
    </svg>
  );
}

function PrefixGlyph() {
  return (
    <svg viewBox="0 0 96 54" className="a2-glyph" aria-hidden>
      <path d="M8 14 H56 L66 27 L56 40 H8 Z" className="a2-glyph-frame" />
      <line x1="70" y1="27" x2="90" y2="27" className="a2-glyph-dash" />
      <text x="24" y="33" className="a2-glyph-label">
        前缀
      </text>
    </svg>
  );
}

function CertificateGlyph() {
  return (
    <svg viewBox="0 0 96 54" className="a2-glyph" aria-hidden>
      <path d="M32 6 H64 V30 C64 41 48 48 48 48 C48 48 32 41 32 30 Z" className="a2-glyph-frame" />
      <path d="M40 27 L46 33 L58 19" className="a2-glyph-check" />
      <line x1="72" y1="18" x2="90" y2="18" className="a2-glyph-dash" />
      <line x1="72" y1="27" x2="84" y2="27" className="a2-glyph-dash" />
      <line x1="72" y1="36" x2="88" y2="36" className="a2-glyph-dash" />
    </svg>
  );
}

const GLYPHS = {
  serial: SerialGlyph,
  prefix: PrefixGlyph,
  certificate: CertificateGlyph,
} as const;

export default function A002({ step }: ChapterStepProps) {
  const state: A002State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const identityVisible = state !== "preset-materials-shown";
  const activeVisible = state === "active-initiation-ready";

  return (
    <div
      className={`a2-scene scene-pad${identityVisible ? " is-identity" : ""}${activeVisible ? " is-active" : ""}`}
    >
      <header className="a2-head">
        <div className="a2-title-block">
          <p className="a2-kicker">
            <span className="a2-kicker-mark" aria-hidden />
            装机之前 · 预置身份
          </p>
          <h1 className="a2-title">预置身份与主动发起</h1>
        </div>
        <div className="a2-scheme" aria-label="方案限定">
          <span className="a2-scheme-kicker">方案示例</span>
          <span className="a2-scheme-text">预置证书 · 企业节点注册</span>
        </div>
      </header>

      <div className="a2-main">
        <section className="a2-top" aria-label="载体装进设备之前预置的材料">
          <figure className="a2-media">
            <div className="a2-media-card card">
              <div className="a2-media-frame">
                <img src={m001} alt="匿名工业设备与嵌入式载体的占位图" />
                <span className="a2-media-tag">M001 · 占位图</span>
              </div>
              <figcaption className="a2-media-caption">
                <strong>匿名工业设备与嵌入式载体</strong>
                <span>正式 AI 配图待提供</span>
              </figcaption>
            </div>
          </figure>

          <div className="a2-materials">
            <p className="a2-materials-lead">
              装进设备之前，身上已经预置了
              <em>三样东西</em>
            </p>
            <ul className="a2-material-list">
              {MATERIALS.map((m, i) => {
                const Glyph = GLYPHS[m.glyph];
                return (
                  <li
                    key={m.idx}
                    className="a2-material card"
                    style={{ "--a2-i": String(i) } as CSSProperties}
                  >
                    <span className="a2-material-idx hero-num">{m.idx}</span>
                    <span className="a2-material-copy">
                      <strong>{m.name}</strong>
                      <span>{m.note}</span>
                    </span>
                    <Glyph />
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="a2-identity" aria-hidden={!identityVisible} aria-label="三样材料的身份证明作用">
          <span className="a2-identity-label">身份证明</span>
          <p className="a2-identity-line">
            这三样，就是它第一次见人时亮出来的<span>身份证明</span>。
          </p>
          <span className="a2-identity-note">预置材料 · 不是业务数据</span>
        </section>

        <section className="a2-active" aria-hidden={!activeVisible} aria-label="载体主动发起身份交互">
          <svg className="a2-active-signal" viewBox="0 0 268 64" aria-hidden>
            <rect x="2" y="18" width="46" height="28" rx="4" className="a2-sig-chip" />
            <text x="25" y="37" textAnchor="middle" className="a2-sig-label">
              载体
            </text>
            <path d="M56 32 C84 12 110 12 134 32" pathLength="100" className="a2-sig-wave a2-sig-wave-1" />
            <path d="M56 32 C88 2 124 2 152 32" pathLength="100" className="a2-sig-wave a2-sig-wave-2" />
            <path d="M56 32 C92 -8 138 -8 170 32" pathLength="100" className="a2-sig-wave a2-sig-wave-3" />
            <rect x="188" y="14" width="72" height="36" rx="6" className="a2-sig-node" />
            <text x="224" y="37" textAnchor="middle" className="a2-sig-label">
              系统
            </text>
          </svg>
          <p className="a2-active-line">
            按预先配置<span>主动发起</span>身份交互
          </p>
          <span className="a2-active-note">不需要人工扫码</span>
        </section>
      </div>
    </div>
  );
}
