import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010StabilityConditions.css";

const states = ["stability-caveat", "conditions-concretized", "checklist-consolidated"] as const;
type State = (typeof states)[number];

const CARD_ON_BY_STATE: Record<State, readonly [boolean, boolean, boolean]> = {
  "stability-caveat": [true, false, false],
  "conditions-concretized": [true, true, true],
  "checklist-consolidated": [true, true, true],
};

const FACTORS = [
  { id: "speed", label: "高速节拍" },
  { id: "light", label: "光照" },
  { id: "contam", label: "污染" },
  { id: "damage", label: "表面损伤" },
] as const;

const CHECKS = [
  "设备是否支持",
  "操作员怎么对准",
  "节拍是否允许逐件扫描",
  "码面能否一直保持清晰",
] as const;

const DAMAGE_BARS: Array<[number, number]> = [
  [44, 9],
  [58, 5],
  [68, 12],
  [85, 7],
  [97, 10],
  [112, 5],
  [122, 14],
  [141, 6],
  [152, 11],
  [168, 8],
  [181, 6],
  [192, 13],
  [210, 5],
  [220, 10],
  [235, 7],
  [247, 12],
  [264, 6],
  [275, 10],
  [290, 5],
  [300, 13],
  [318, 8],
  [331, 5],
  [341, 11],
  [357, 7],
  [369, 12],
  [386, 5],
  [396, 9],
];

function SpeedIcon() {
  return (
    <svg viewBox="0 0 40 40" className="a10-factor-icon" aria-hidden>
      <path d="M5 12h15M5 20h11M5 28h17" />
      <path d="M26 11l7 5-7 5M26 22l7 5-7 5" />
    </svg>
  );
}

function LightIcon() {
  return (
    <svg viewBox="0 0 40 40" className="a10-factor-icon" aria-hidden>
      <circle cx="20" cy="20" r="6" />
      <path d="M20 4v6M20 30v6M4 20h6M30 20h6M9 9l4 4M27 27l4 4M31 9l-4 4M13 27l-4 4" />
    </svg>
  );
}

function ContamIcon() {
  return (
    <svg viewBox="0 0 40 40" className="a10-factor-icon" aria-hidden>
      <path d="M20 5c5 7 10 11 10 17a10 10 0 0 1-20 0c0-6 5-10 10-17z" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="29" cy="25" r="2" />
      <circle cx="29" cy="11" r="1.6" />
    </svg>
  );
}

function DamageFactorIcon() {
  return (
    <svg viewBox="0 0 40 40" className="a10-factor-icon" aria-hidden>
      <rect x="7" y="8" width="26" height="24" />
      <path d="M20 8l-4 9 5 5-4 10" />
      <path d="M12 15h4M25 24h4" />
    </svg>
  );
}

const FACTOR_ICONS = {
  speed: SpeedIcon,
  light: LightIcon,
  contam: ContamIcon,
  damage: DamageFactorIcon,
} as const;

export default function A010StabilityConditions({ step }: ChapterStepProps) {
  const state: State = states[step] ?? states[states.length - 1];
  const cardOn = CARD_ON_BY_STATE[state];
  const takeawayOn = state === "checklist-consolidated";

  return (
    <div className="a10-scene scene-pad">
      <header className="a10-head">
        <div>
          <p className="a10-kicker">现场条件 · 识读比较</p>
          <h1 className="a10-title">
            识读稳定性，<em>取决于现场条件</em>
          </h1>
        </div>
        <span className="a10-head-tag">不能只盯着码的形状</span>
      </header>

      <div className="a10-cards">
        <article className={`a10-card a10-card--caveat card${cardOn[0] ? " is-on" : ""}`}>
          <div className="a10-card-head">
            <span className="a10-card-no hero-num">01</span>
            <span className="a10-card-tag">条件卡</span>
          </div>
          <div className="a10-card-ghost" aria-hidden>
            <span className="a10-ghost-block" />
            <span className="a10-ghost-line" />
            <span className="a10-ghost-line a10-ghost-line--short" />
          </div>
          <div className="a10-card-body" aria-hidden={!cardOn[0]}>
            <h2 className="a10-card-title">能读出来，但稳定吗？</h2>
            <p className="a10-card-text">
              手机或 PDA 能在生产现场读出来，识读稳定性仍受现场条件牵制。
            </p>
            <div className="a10-stability">
              <svg viewBox="0 0 460 150" className="a10-sv" aria-hidden>
                <rect className="a10-sv-device" x="18" y="36" width="78" height="78" />
                <rect className="a10-sv-screen" x="30" y="48" width="54" height="40" />
                <line className="a10-sv-home" x1="46" y1="100" x2="68" y2="100" />
                <path className="a10-sv-beam" d="M100 75H168" />
                <rect className="a10-sv-tag" x="172" y="34" width="70" height="82" />
                <path className="a10-sv-bars" d="M186 48v54M198 48v54M210 48v54M222 48v54M232 48v54" />
                <line className="a10-sv-base" x1="266" y1="75" x2="440" y2="75" />
                <path
                  className="a10-sv-wave"
                  pathLength={1}
                  d="M266 75C286 42 302 108 322 75S354 38 372 98 400 102 420 62 438 76 440 75"
                />
              </svg>
              <div className="a10-stability-labels">
                <span className="a10-pill a10-pill--process">可读</span>
                <span className="a10-pill a10-pill--warn">稳定性受现场条件牵制</span>
              </div>
            </div>
          </div>
        </article>

        <article className={`a10-card a10-card--risk card${cardOn[1] ? " is-on" : ""}`}>
          <div className="a10-card-head">
            <span className="a10-card-no hero-num">02</span>
            <span className="a10-card-tag">条件卡</span>
          </div>
          <div className="a10-card-ghost" aria-hidden>
            <span className="a10-ghost-block" />
            <span className="a10-ghost-line" />
            <span className="a10-ghost-line a10-ghost-line--short" />
          </div>
          <div className="a10-card-body" aria-hidden={!cardOn[1]}>
            <h2 className="a10-card-title">现场条件会拖住识读</h2>
            <p className="a10-card-text">高速产线里，速度和稳定性都要打问号。</p>
            <div className="a10-factors">
              {FACTORS.map((factor, i) => {
                const Icon = FACTOR_ICONS[factor.id];
                return (
                  <div
                    key={factor.id}
                    className="a10-factor"
                    style={{ "--a10-fi": String(i) } as CSSProperties}
                  >
                    <span className="a10-factor-icon-wrap">
                      <Icon />
                    </span>
                    <span className="a10-factor-label">{factor.label}</span>
                  </div>
                );
              })}
            </div>
            <p className="a10-card-foot a10-card-foot--warn">都可能造成失败或延误</p>
          </div>
        </article>

        <article className={`a10-card a10-card--same card${cardOn[2] ? " is-on" : ""}`}>
          <div className="a10-card-head">
            <span className="a10-card-no hero-num">03</span>
            <span className="a10-card-tag">条件卡</span>
          </div>
          <div className="a10-card-ghost" aria-hidden>
            <span className="a10-ghost-block" />
            <span className="a10-ghost-line" />
            <span className="a10-ghost-line a10-ghost-line--short" />
          </div>
          <div className="a10-card-body" aria-hidden={!cardOn[2]}>
            <h2 className="a10-card-title">一维码同样怕损伤</h2>
            <p className="a10-card-text">一维码同样怕这些损伤。</p>
            <div className="a10-damage">
              <svg viewBox="0 0 440 140" className="a10-sv" aria-hidden>
                <rect className="a10-damage-frame" x="28" y="26" width="384" height="96" />
                {DAMAGE_BARS.map(([x, w], i) => (
                  <rect
                    key={`${x}-${w}`}
                    className="a10-damage-bar"
                    x={x}
                    y="38"
                    width={w}
                    height="72"
                    style={{ "--a10-bi": String(i) } as CSSProperties}
                  />
                ))}
                <path
                  className="a10-damage-crack"
                  pathLength={1}
                  d="M236 18l-16 28 20 20-15 29 20 17-11 26"
                />
              </svg>
              <div className="a10-stability-labels">
                <span className="a10-pill a10-pill--warn">同受现场条件约束</span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <section className={`a10-take${takeawayOn ? " is-on" : ""}`}>
        <div className="a10-take-ghost" aria-hidden>
          <span className="a10-take-tag">比较清单</span>
          <span className="a10-take-ghost-line" />
        </div>
        <div className="a10-take-fill" aria-hidden={!takeawayOn}>
          <div className="a10-take-lead">
            <span className="a10-take-tag a10-take-tag--on">比较识读</span>
            <p className="a10-take-title">
              不能只看<em>码的形状</em>
            </p>
            <p className="a10-take-sub">还要同时核对</p>
          </div>
          <ol className="a10-checks">
            {CHECKS.map((item, i) => (
              <li
                key={item}
                className="a10-check"
                style={{ "--a10-ci": String(i) } as CSSProperties}
              >
                <svg viewBox="0 0 32 32" className="a10-check-mark" aria-hidden>
                  <rect x="3" y="3" width="26" height="26" />
                  <path pathLength={1} d="M8 17l6 6 11-13" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
