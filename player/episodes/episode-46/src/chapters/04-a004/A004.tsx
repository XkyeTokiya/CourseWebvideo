import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const STATE_BY_STEP = [
  "application-controls",
  "subject-identity",
  "behavior-and-interface",
] as const;
type A4State = (typeof STATE_BY_STEP)[number];

const CONTROLS = [
  "访问控制",
  "攻击防范",
  "入侵防范",
  "行为管控",
  "协议安全",
  "接口安全",
] as const;

function UserGlyph() {
  return (
    <svg viewBox="0 0 64 64" className="ap-glyph" aria-hidden>
      <circle cx="32" cy="21" r="11" />
      <path d="M11 55 C13 42 22 36 32 36 C42 36 51 42 53 55" />
    </svg>
  );
}

function TerminalGlyph() {
  return (
    <svg viewBox="0 0 64 64" className="ap-glyph" aria-hidden>
      <rect x="8" y="12" width="48" height="32" rx="3" />
      <line x1="24" y1="52" x2="40" y2="52" />
      <line x1="32" y1="44" x2="32" y2="52" />
      <polyline points="18,24 23,29 18,34" />
      <line x1="28" y1="34" x2="38" y2="34" />
    </svg>
  );
}

function FingerprintGlyph() {
  return (
    <svg viewBox="0 0 120 120" className="ap-fingerprint-svg" aria-hidden>
      <path d="M60 22 C39 22 24 37 24 58 C24 70 28 79 34 88" />
      <path d="M60 34 C45 34 36 44 36 58 C36 70 41 79 47 88" />
      <path d="M60 46 C52 46 48 51 48 58 C48 67 52 75 57 84" />
      <path d="M60 22 C81 22 96 37 96 58 C96 72 91 82 84 91" />
      <path d="M60 34 C75 34 84 44 84 58 C84 69 80 78 74 87" />
      <path d="M60 46 C68 46 72 51 72 58 C72 67 68 75 63 84" />
      <line x1="60" y1="22" x2="60" y2="84" />
    </svg>
  );
}

export default function A004({ step }: ChapterStepProps) {
  const state: A4State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const identityVisible = state !== "application-controls";
  const interfaceVisible = state === "behavior-and-interface";

  return (
    <div
      className={`ap-scene scene-pad${identityVisible ? " is-identity" : ""}${
        interfaceVisible ? " is-interface" : ""
      }`}
    >
      <header className="ap-head">
        <div className="ap-head-main">
          <p className="ap-layer">
            <span className="ap-layer-num hero-num">03</span>
            应用层
          </p>
          <h2 className="ap-title">主体、行为与接口</h2>
        </div>
        <p className="ap-loc">
          <span className="ap-loc-arrow" aria-hidden>
            ←
          </span>
          跨过网络边界之后
        </p>
      </header>

      <div className="ap-cards">
        <section className="ap-card ap-card-controls">
          <div className="ap-card-body">
            <div className="ap-card-head">
              <span className="ap-card-idx">01</span>
              <p className="ap-card-title">控制项</p>
            </div>
            <p className="ap-card-lead">标识解析系统以及相关应用，要覆盖</p>
            <ul className="ap-controls">
              {CONTROLS.map((control, index) => (
                <li
                  className="ap-control"
                  key={control}
                  style={{ "--ap-i": String(index) } as CSSProperties}
                >
                  <i aria-hidden />
                  {control}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`ap-card ap-card-identity${identityVisible ? "" : " is-empty"}`}>
          <div className="ap-card-body">
            <div className="ap-card-head">
              <span className="ap-card-idx">02</span>
              <p className="ap-card-title">主体身份</p>
            </div>
            <div className="ap-identity">
              <div className="ap-id-row">
                <UserGlyph />
                <span>用户</span>
              </div>
              <div className="ap-auth">
                <span className="ap-auth-line" aria-hidden />
                <span className="ap-auth-badge">身份认证与鉴别</span>
                <span className="ap-auth-line" aria-hidden />
              </div>
              <div className="ap-id-row">
                <TerminalGlyph />
                <span>终端</span>
              </div>
              <div className="ap-unique">
                <FingerprintGlyph />
                <span className="ap-unique-word">身份标识唯一</span>
              </div>
            </div>
            <p className="ap-exact">用户与终端：身份认证与鉴别，身份标识唯一</p>
          </div>
        </section>

        <section className={`ap-card ap-card-interface${interfaceVisible ? "" : " is-empty"}`}>
          <div className="ap-card-body">
            <div className="ap-card-head">
              <span className="ap-card-idx">03</span>
              <p className="ap-card-title">行为与接口</p>
            </div>
            <ol className="ap-steps">
              <li>
                <span className="ap-step-idx">01</span>
                确认来访问的人是谁
              </li>
              <li>
                <span className="ap-step-idx">02</span>
                约束他能做什么
              </li>
              <li>
                <span className="ap-step-idx">03</span>
                保护应用对外的接口
              </li>
            </ol>
            <div className="ap-channel">
              <span className="ap-channel-node">应用</span>
              <span className="ap-channel-line" aria-hidden />
              <span className="ap-channel-lock" aria-hidden />
              <span className="ap-channel-line" aria-hidden />
              <span className="ap-channel-node">其他系统</span>
            </div>
            <p className="ap-interface-def">应用对外提供服务、和别的系统打交道的通道</p>
          </div>
        </section>
      </div>
    </div>
  );
}
