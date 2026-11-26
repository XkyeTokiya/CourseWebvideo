import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const STATE_BY_STEP = [
  "trigger-required",
  "demand-triggered",
  "request-handed-off",
] as const;

type A004State = (typeof STATE_BY_STEP)[number];

function WrenchGlyph() {
  return (
    <svg className="a4-glyph" viewBox="0 0 48 48" aria-hidden>
      <path d="M31 8 C26 8 23 12 23 16 C23 18 24 20 25 21 L12 34 C10 36 10 39 12 41 C14 43 17 43 19 41 L32 28 C33 29 35 30 37 30 C41 30 45 27 45 22 L38 25 L35 22 L37 15 C35 12 33 8 31 8 Z" />
    </svg>
  );
}

function ChartGlyph() {
  return (
    <svg className="a4-glyph" viewBox="0 0 48 48" aria-hidden>
      <path d="M8 40 H42 M12 34 V22 M22 34 V14 M32 34 V26 M42 34 V18" />
    </svg>
  );
}

function FingerprintGlyph() {
  return (
    <svg className="a4-glyph a4-fingerprint" viewBox="0 0 48 48" aria-hidden>
      <path d="M15 31 C12 27 12 20 16 16 C20 11 29 11 33 16" />
      <path d="M19 33 C16 29 16 24 19 20 C23 16 29 16 32 20" />
      <path d="M23 35 C21 32 21 27 23 24 C25 21 29 22 30 25" />
      <path d="M27 37 C27 33 27 30 28 28" />
    </svg>
  );
}

export default function A004({ step }: ChapterStepProps) {
  const state: A004State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const triggered = state !== "trigger-required";
  const handedOff = state === "request-handed-off";

  return (
    <div className={`a4-scene scene-pad a4-${state}`}>
      <header className="a4-head">
        <p className="a4-eyebrow">请求</p>
        <h1 className="a4-title">业务需要才会发生</h1>
      </header>

      <section className="a4-console">
        <span className="a4-rail-line" aria-hidden />

        <div className="a4-zone a4-switch-zone">
          <p className="a4-zone-label">业务需要</p>
          <div className="a4-switch" aria-hidden>
            <span className="a4-switch-track" />
            <span className="a4-switch-knob" />
          </div>
          <p className="a4-switch-status">
            <span className="a4-status-off">不会自己发生</span>
            <span className="a4-status-on">需要，才发起</span>
          </p>
        </div>

        <div className="a4-zone a4-demand-zone">
          <p className="a4-zone-label">需求的来源</p>

          <div className="a4-sources" aria-hidden={!triggered}>
            <div className="a4-source">
              <WrenchGlyph />
              <span className="a4-source-main">检修</span>
              <span className="a4-source-sub">查设备资料</span>
            </div>
            <div className="a4-source">
              <ChartGlyph />
              <span className="a4-source-main">生产</span>
              <span className="a4-source-sub">核对数据</span>
            </div>
          </div>

          <div className="a4-request-node" aria-hidden={!triggered}>
            <span className="a4-request-word">请求</span>
            <p className="a4-request-quote">“我需要这个对象的相关信息”</p>
          </div>
        </div>

        <div className="a4-zone a4-handoff-zone">
          <p className="a4-zone-label">交给解析系统</p>

          <span className="a4-handoff-arrow" aria-hidden>
            ↓
          </span>

          <div className="a4-intake" aria-hidden={!handedOff}>
            <span className="a4-intake-label">解析系统</span>
            <span className="a4-intake-slot" />
            <span className="a4-start">查询开始</span>
          </div>

          <div className={`a4-token${handedOff ? " is-on" : ""}`} aria-hidden={!handedOff}>
            <FingerprintGlyph />
            <span>目标标识</span>
          </div>
        </div>
      </section>
    </div>
  );
}
