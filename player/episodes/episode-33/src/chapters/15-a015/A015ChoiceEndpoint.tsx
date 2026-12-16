import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A015ChoiceEndpoint.css";

const states = ["common-law", "endpoint-named", "appearance-excluded"] as const;
type State = (typeof states)[number];

const LIT_BY_STATE: Record<State, readonly [boolean, boolean, boolean]> = {
  "common-law": [true, false, false],
  "endpoint-named": [true, true, false],
  "appearance-excluded": [true, true, true],
};

const LAW_ITEMS = [
  { id: "passive", label: "被动标识载体" },
  { id: "device", label: "需识读设备介入" },
  { id: "capacity", label: "容量有限" },
] as const;

function PassiveIcon() {
  return (
    <svg viewBox="0 0 44 44" className="a15-law-svg" aria-hidden>
      <path d="M7 11h21l9 11-9 11H7z" />
      <circle cx="14" cy="22" r="2.4" />
      <path d="M20 18h11M20 26h8" />
    </svg>
  );
}

function DeviceIcon() {
  return (
    <svg viewBox="0 0 44 44" className="a15-law-svg" aria-hidden>
      <rect x="5" y="11" width="14" height="16" />
      <path d="M22 19h7M29 19h7" strokeDasharray="3 3" />
      <rect x="31" y="11" width="9" height="22" />
      <path d="M34 18h3M34 24h3" />
    </svg>
  );
}

function CapacityIcon() {
  return (
    <svg viewBox="0 0 44 44" className="a15-law-svg" aria-hidden>
      <rect x="9" y="9" width="26" height="24" />
      <path d="M15 27V20M22 27V16M29 27V22" />
      <path d="M9 37h26" strokeDasharray="3 3" />
    </svg>
  );
}

const LAW_ICONS = {
  passive: PassiveIcon,
  device: DeviceIcon,
  capacity: CapacityIcon,
} as const;

export default function A015ChoiceEndpoint({ step }: ChapterStepProps) {
  const state: State = states[step] ?? states[states.length - 1];
  const lit = LIT_BY_STATE[state];
  const closing = state === "appearance-excluded";

  return (
    <div className="a15-scene scene-pad">
      <header className="a15-head">
        <div>
          <p className="a15-kicker">收束 · 选择终点</p>
          <h1 className="a15-title">
            选择的终点：<em>稳定、低成本读出对象身份</em>
          </h1>
        </div>
        <span className="a15-head-rule" aria-hidden />
      </header>

      <ol className="a15-cards">
        <li className={`a15-card a15-card--law card${lit[0] ? " is-lit" : ""}`}>
          <div className="a15-card-head">
            <span className="a15-card-no hero-num">01</span>
            <span className="a15-card-tag">共同规律</span>
          </div>
          <div className="a15-card-body">
            <div className="a15-card-ghost" aria-hidden>
              <span className="a15-ghost-block" />
              <span className="a15-ghost-side" />
            </div>
            <div className="a15-card-fill" aria-hidden={!lit[0]}>
              <div className="a15-law-items">
                {LAW_ITEMS.map((item, i) => {
                  const Icon = LAW_ICONS[item.id];
                  return (
                    <div
                      key={item.id}
                      className="a15-law-item"
                      style={{ "--a15-i": String(i) } as CSSProperties}
                    >
                      <span className="a15-law-icon">
                        <Icon />
                      </span>
                      <span className="a15-law-label">{item.label}</span>
                    </div>
                  );
                })}
              </div>
              <div className="a15-law-var">
                <span className="a15-var-chip">逐件读取</span>
                <span className="a15-var-sep">/</span>
                <span className="a15-var-chip">多码读取</span>
                <span className="a15-var-arrow" aria-hidden />
                <span className="a15-var-note">看设备与现场配置</span>
              </div>
            </div>
          </div>
        </li>

        <li className={`a15-card a15-card--endpoint card${lit[1] ? " is-lit" : ""}`}>
          <div className="a15-card-head">
            <span className="a15-card-no hero-num">02</span>
            <span className="a15-card-tag">选择终点</span>
          </div>
          <div className="a15-card-body">
            <div className="a15-card-ghost" aria-hidden>
              <span className="a15-ghost-block" />
              <span className="a15-ghost-side" />
            </div>
            <div className="a15-card-fill" aria-hidden={!lit[1]}>
              <div className="a15-endpoint-copy">
                <p className="a15-endpoint-neg">
                  不是<em>哪种码更先进</em>，
                </p>
                <p className="a15-endpoint-pos">
                  而是哪种方案能让对象身份被<strong>稳定、低成本</strong>地读出来。
                </p>
              </div>
              <div className="a15-endpoint-demo" aria-hidden>
                <span className="a15-old-chip">更先进？</span>
                <span className="a15-endpoint-arrow" />
                <div className="a15-target-demo">
                  <svg viewBox="0 0 104 104" className="a15-target-rings">
                    <circle className="a15-ring a15-ring--outer" pathLength={1} cx="52" cy="52" r="44" />
                    <circle className="a15-ring a15-ring--mid" pathLength={1} cx="52" cy="52" r="29" />
                    <circle className="a15-ring-core" cx="52" cy="52" r="10" />
                  </svg>
                  <div className="a15-target-chips">
                    <span className="a15-target-chip">稳定</span>
                    <span className="a15-target-chip">低成本</span>
                    <span className="a15-target-label">读出对象身份</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>

        <li
          className={`a15-card a15-card--closing card${lit[2] ? " is-lit" : ""}${
            closing ? " is-closing" : ""
          }`}
        >
          <div className="a15-card-head">
            <span className="a15-card-no hero-num">03</span>
            <span className="a15-card-tag">排除外观判断</span>
          </div>
          <div className="a15-card-body">
            <div className="a15-card-ghost" aria-hidden>
              <span className="a15-ghost-block" />
              <span className="a15-ghost-side" />
            </div>
            <div className="a15-card-fill" aria-hidden={!lit[2]}>
              <div className="a15-closing-copy">
                <p className="a15-closing-lead">
                  外观更复杂的图形，<em>并不自带优势</em>。
                </p>
                <p className="a15-closing-final">
                  适合现场的识读方案，<strong>才是真正的答案</strong>。
                </p>
              </div>
              <div className="a15-closing-demo" aria-hidden>
                <svg viewBox="0 0 118 118" className="a15-complex-svg">
                  <rect x="10" y="10" width="98" height="98" />
                  <rect x="28" y="28" width="62" height="62" transform="rotate(45 59 59)" />
                  <circle cx="59" cy="59" r="24" />
                  <path d="M18 42h82M18 59h82M18 76h82M42 18v82M59 18v82M76 18v82" />
                  <path className="a15-complex-slash" pathLength={1} d="M12 106L106 12" />
                </svg>
                <span className="a15-endpoint-arrow" />
                <span className="a15-fit-stamp">
                  <svg viewBox="0 0 28 28" aria-hidden>
                    <path pathLength={1} d="M4 15l7 7L24 5" />
                  </svg>
                  适合现场
                </span>
              </div>
            </div>
          </div>
        </li>
      </ol>
    </div>
  );
}
