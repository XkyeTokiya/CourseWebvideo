import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m005 from "./assets/M005.png";
import "./A011.css";

const states = [
  "object-carrier-attached",
  "three-goals-branched",
  "management-goal-criterion",
] as const;

const GOALS = [
  { no: "A", name: "加工数据在线采集", note: "作业过程" },
  { no: "B", name: "运行监测", note: "状态" },
  { no: "C", name: "设备资产管理", note: "台账" },
] as const;

function CncGlyph() {
  return (
    <svg className="cnc-machine-svg" viewBox="0 0 200 130" aria-hidden>
      <rect x="18" y="34" width="118" height="62" rx="4" className="cnc-struct" />
      <rect x="34" y="52" width="52" height="32" rx="3" className="cnc-soft-fill" />
      <line x1="34" y1="66" x2="86" y2="66" className="cnc-soft" />
      <line x1="34" y1="76" x2="70" y2="76" className="cnc-soft" />
      <circle cx="120" cy="66" r="13" className="cnc-accent-stroke" />
      <line x1="120" y1="53" x2="120" y2="79" className="cnc-soft" />
      <line x1="107" y1="66" x2="133" y2="66" className="cnc-soft" />
      <line x1="18" y1="96" x2="136" y2="96" className="cnc-struct" />
      <line x1="156" y1="34" x2="184" y2="34" className="cnc-struct" />
      <line x1="156" y1="34" x2="156" y2="76" className="cnc-struct" />
      <path d="M148 74 L156 92 L164 74 Z" className="cnc-accent-fill" />
      <line x1="184" y1="34" x2="184" y2="20" className="cnc-soft" />
    </svg>
  );
}

function ChipGlyph() {
  return (
    <svg className="cnc-chip-svg" viewBox="0 0 110 90" aria-hidden>
      <rect x="30" y="22" width="50" height="44" rx="4" className="cnc-struct" />
      <rect x="42" y="34" width="26" height="20" rx="2" className="cnc-accent-stroke" />
      <path d="M50 44 L55 49 L61 40" className="cnc-accent-stroke" />
      <line x1="30" y1="34" x2="18" y2="34" className="cnc-soft" />
      <line x1="30" y1="45" x2="18" y2="45" className="cnc-soft" />
      <line x1="30" y1="56" x2="18" y2="56" className="cnc-soft" />
      <line x1="80" y1="34" x2="92" y2="34" className="cnc-soft" />
      <line x1="80" y1="45" x2="92" y2="45" className="cnc-soft" />
      <line x1="80" y1="56" x2="92" y2="56" className="cnc-soft" />
    </svg>
  );
}

function GoalGlyph({ kind }: { kind: "collect" | "monitor" | "asset" }) {
  if (kind === "collect") {
    return (
      <svg className="cnc-goal-svg" viewBox="0 0 84 64" aria-hidden>
        <rect x="8" y="12" width="46" height="34" rx="3" className="cnc-struct" />
        <path d="M22 46 V54 H52 V46" className="cnc-soft" />
        <path d="M30 22 H46 M30 30 H42" className="cnc-soft" />
        <path d="M62 20 V44 M62 44 L56 36 M62 44 L68 36" className="cnc-accent-stroke" />
        <path d="M60 52 H74" className="cnc-soft" />
      </svg>
    );
  }
  if (kind === "monitor") {
    return (
      <svg className="cnc-goal-svg" viewBox="0 0 84 64" aria-hidden>
        <rect x="6" y="14" width="72" height="36" rx="3" className="cnc-struct" />
        <path d="M12 44 L22 32 L30 40 L40 22 L50 34 L58 30 L70 38" className="cnc-accent-stroke cnc-draw" pathLength={1} />
        <line x1="42" y1="50" x2="42" y2="58" className="cnc-soft" />
        <line x1="26" y1="58" x2="58" y2="58" className="cnc-soft" />
      </svg>
    );
  }
  return (
    <svg className="cnc-goal-svg" viewBox="0 0 84 64" aria-hidden>
      <rect x="10" y="8" width="60" height="48" rx="3" className="cnc-struct" />
      <line x1="22" y1="20" x2="58" y2="20" className="cnc-soft" />
      <line x1="22" y1="30" x2="58" y2="30" className="cnc-soft" />
      <line x1="22" y1="40" x2="46" y2="40" className="cnc-soft" />
      <circle cx="22" cy="20" r="3" className="cnc-accent-fill" />
      <circle cx="22" cy="30" r="3" className="cnc-accent-fill" />
      <circle cx="22" cy="40" r="3" className="cnc-accent-fill" />
    </svg>
  );
}

export default function A011({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const branched = step >= 1;
  const judged = step >= 2;

  return (
    <div className="cnc-scene scene-pad" data-state={state}>
      <header className="cnc-head">
        <h1 className="cnc-title">数控机床：三类管理目标</h1>
        <div className="cnc-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className="cnc-main">
        <figure className="cnc-media">
          <div className="cnc-media-frame">
            <img src={m005} alt="车间里一台数控机床的加工区，操作面板亮着，旁边是工件托盘" />
            <span className="cnc-media-tag">机加工车间</span>
          </div>
          <figcaption className="cnc-media-cap">匿名数控机床现场语境</figcaption>
        </figure>

        <section className="cnc-rail">
          <article className="cnc-object">
            <span className="cnc-kicker">01 对象 · 载体</span>
            <div className="cnc-object-line">
              <p className="cnc-object-name">数控机床</p>
              <CncGlyph />
            </div>
            <div className="cnc-carrier-line">
              <span className="cnc-carrier-note">设备内</span>
              <span className="cnc-carrier-name">安全芯片</span>
              <ChipGlyph />
            </div>
          </article>

          <article className={`cnc-goals${branched ? " is-on" : ""}`}>
            <span className="cnc-kicker">02 三类目标</span>
            <div className="cnc-goal-ghost" aria-hidden>
              {GOALS.map((goal) => (
                <span key={goal.no} className="cnc-goal-slot">
                  <b>{goal.no}</b>
                  <em>待展开</em>
                </span>
              ))}
            </div>
            <ul className="cnc-goal-list">
              {GOALS.map((goal, index) => (
                <li key={goal.no} style={{ transitionDelay: `${80 + index * 140}ms` }}>
                  <span className="cnc-goal-no">{goal.no}</span>
                  <GoalGlyph kind={index === 0 ? "collect" : index === 1 ? "monitor" : "asset"} />
                  <span className="cnc-goal-name">{goal.name}</span>
                  <span className="cnc-goal-note">{goal.note}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className={`cnc-judge${judged ? " is-on" : ""}`}>
            <span className="cnc-judge-label">判断依据</span>
            <p className="cnc-judge-line">
              看管理目标是否覆盖
              <em>这三类信息</em>
            </p>
            <p className="cnc-judge-not">
              不是只看
              <span className="cnc-strike">设备名称</span>
            </p>
          </article>
        </section>
      </div>
    </div>
  );
}
