import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005BarcodeLimits.css";

const states = ["limits-banded", "fit-conditions", "overflow-boundary"] as const;

const LIMITS = [
  { id: "capacity", title: "容量有限", note: "数据装不下太多" },
  { id: "damage", title: "受损影响读取", note: "码面一旦受损，读取就会受影响" },
  { id: "security", title: "安全性不足", note: "码面本身不提供足够的保密能力" },
] as const;

const FIT = [
  { id: "task", title: "只要简洁入口", note: "任务只需要一个标识入口" },
  { id: "device", title: "设备可复用", note: "现场已有一维识读设备" },
] as const;

const NOTES = [
  {
    index: "01",
    title: "先看局限",
    text: "容量、损伤、安全，三项先把边界划出来。",
  },
  {
    index: "02",
    title: "再看适用",
    text: "简单入口加上可复用的设备，方案才能保持简单。",
  },
  {
    index: "03",
    title: "最后看反例",
    text: "装不下的信息，不要硬往有限的码面上塞。",
  },
] as const;

function CapacityIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a5-icon" aria-hidden>
      <rect x="12" y="18" width="32" height="28" rx="3" />
      <path d="M20 38h16M20 31h10M20 24h16" />
      <path d="M52 20v22M48 24l4-4 4 4" />
      <path d="M18 46l6 6M30 46l6 6" opacity="0.4" />
    </svg>
  );
}

function DamageIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a5-icon" aria-hidden>
      <rect x="10" y="18" width="38" height="28" rx="3" />
      <path d="M18 26h22M18 32h14M18 38h20" />
      <path d="M40 14l-8 14 7 6-9 16" className="a5-icon-crack" />
    </svg>
  );
}

function SecurityIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a5-icon" aria-hidden>
      <path d="M22 30v-6a10 10 0 0 1 20 0v6" />
      <rect x="17" y="30" width="30" height="21" rx="3" />
      <path d="M32 38v6" />
      <path d="M12 12l40 40" className="a5-icon-slash" />
    </svg>
  );
}

function TaskIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a5-icon" aria-hidden>
      <rect x="14" y="16" width="36" height="36" rx="4" />
      <path d="M23 32l6 6 12-14" />
    </svg>
  );
}

function DeviceIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a5-icon" aria-hidden>
      <rect x="10" y="24" width="32" height="18" rx="4" />
      <path d="M22 42v10h12V42M26 30h8" />
      <path d="M44 30h10M48 24l6 6-6 6" />
    </svg>
  );
}

const ICONS = {
  capacity: CapacityIcon,
  damage: DamageIcon,
  security: SecurityIcon,
  task: TaskIcon,
  device: DeviceIcon,
} as const;

export default function A005BarcodeLimits({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const fitOn = phase >= 1;
  const overflowOn = phase >= 2;
  const note = NOTES[phase];

  return (
    <div className={`a5-scene scene-pad a5-phase-${phase}`}>
      <header className="a5-head">
        <div>
          <p className="a5-kicker">一维码 · 适用边界</p>
          <h1 className="a5-title">
            一维码的边界：<em>简单入口，装不下更多</em>
          </h1>
        </div>
        <span className="a5-head-tag">先看限制，再看适用</span>
      </header>

      <div className="a5-main">
        <section className="a5-bands">
          <article className="a5-band a5-band--limits is-on">
            <div className="a5-band-head">
              <span className="a5-band-index hero-num">01</span>
              <span className="a5-band-label">局限</span>
            </div>
            <div className="a5-band-body">
              {LIMITS.map((item, i) => {
                const Icon = ICONS[item.id];
                return (
                  <div key={item.id} className="a5-item card" style={{ "--a5-i": String(i) } as CSSProperties}>
                    <span className="a5-item-icon">
                      <Icon />
                    </span>
                    <div>
                      <p className="a5-item-title">{item.title}</p>
                      <p className="a5-item-note">{item.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          <article className={`a5-band a5-band--fit${fitOn ? " is-on" : ""}`}>
            <div className="a5-band-head">
              <span className="a5-band-index hero-num">02</span>
              <span className="a5-band-label">适用</span>
            </div>
            <div className="a5-band-body">
              {FIT.map((item, i) => {
                const Icon = ICONS[item.id];
                return (
                  <div key={item.id} className="a5-condition card" style={{ "--a5-i": String(i) } as CSSProperties}>
                    <span className="a5-item-icon">
                      <Icon />
                    </span>
                    <div>
                      <p className="a5-item-title">{item.title}</p>
                      <p className="a5-item-note">{item.note}</p>
                    </div>
                  </div>
                );
              })}
              <span className="a5-fit-arrow" aria-hidden>→</span>
              <div className="a5-fit-result">
                <span className="a5-fit-kicker">结果</span>
                <p>方案保持简单</p>
              </div>
            </div>
          </article>

          <article className={`a5-band a5-band--overflow${overflowOn ? " is-on" : ""}`}>
            <div className="a5-band-head">
              <span className="a5-band-index hero-num">03</span>
              <span className="a5-band-label">反例</span>
            </div>
            <div className="a5-band-body">
              <div className="a5-overflow-visual" aria-hidden>
                <span className="a5-overflow-frame" />
                <span className="a5-overflow-block" style={{ "--a5-i": "0" } as CSSProperties} />
                <span className="a5-overflow-block" style={{ "--a5-i": "1" } as CSSProperties} />
                <span className="a5-overflow-block" style={{ "--a5-i": "2" } as CSSProperties} />
              </div>
              <div className="a5-overflow-copy">
                <p className="a5-overflow-title">还有更多信息想装进去？</p>
                <p className="a5-overflow-note">不要硬往有限的码面上塞。一维码装不下那么多。</p>
              </div>
            </div>
          </article>
        </section>

        <aside className="a5-side">
          <div className="a5-side-label">
            <span>侧注</span>
            <span className="a5-side-en">SIDE NOTE</span>
          </div>
          <div className="a5-note card" key={`${phase}-${note.index}`}>
            <span className="a5-note-index hero-num">{note.index}</span>
            <p className="a5-note-title">{note.title}</p>
            <p className="a5-note-text">{note.text}</p>
            <span className="a5-note-rule" />
          </div>
          <div className="a5-side-spacer" />
        </aside>
      </div>
    </div>
  );
}
