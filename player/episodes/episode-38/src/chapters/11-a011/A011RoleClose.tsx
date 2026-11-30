import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A011RoleClose.css";

const states = [
  "recap-question",
  "ownership-premise",
  "module-role",
  "terminal-role",
  "identity-role",
  "shared-rule",
  "bounded-judgment",
] as const;

function ModuleGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="rl-glyph" aria-hidden>
      <rect x="26" y="16" width="48" height="48" rx="4" className="rl-box" />
      <line x1="8" y1="26" x2="26" y2="26" className="rl-pin" />
      <line x1="8" y1="40" x2="26" y2="40" className="rl-pin" />
      <line x1="8" y1="54" x2="26" y2="54" className="rl-pin" />
      <line x1="74" y1="26" x2="92" y2="26" className="rl-pin" />
      <line x1="74" y1="40" x2="92" y2="40" className="rl-pin" />
      <line x1="74" y1="54" x2="92" y2="54" className="rl-pin" />
    </svg>
  );
}

function TerminalGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="rl-glyph" aria-hidden>
      <rect x="18" y="12" width="52" height="44" rx="5" className="rl-box" />
      <rect x="28" y="22" width="32" height="22" rx="2" className="rl-screen" />
      <line x1="18" y1="68" x2="70" y2="68" className="rl-pin" />
      <circle cx="84" cy="36" r="5" className="rl-dot" />
      <path d="M92 26 a16 16 0 0 1 0 20" className="rl-wave" />
    </svg>
  );
}

function AnchorGlyph() {
  return (
    <svg viewBox="0 0 100 80" className="rl-glyph" aria-hidden>
      <circle cx="50" cy="40" r="18" className="rl-ring" />
      <circle cx="50" cy="40" r="7" className="rl-dot" />
      <line x1="50" y1="10" x2="50" y2="22" className="rl-pin" />
      <line x1="50" y1="58" x2="50" y2="70" className="rl-pin" />
      <line x1="20" y1="40" x2="32" y2="40" className="rl-pin" />
      <line x1="68" y1="40" x2="80" y2="40" className="rl-pin" />
    </svg>
  );
}

const ROLES = [
  {
    index: "01",
    name: "通信模组",
    line1: "提供联网和协议处理",
    line2: "让身份连得上、传得动",
    Glyph: ModuleGlyph,
  },
  {
    index: "02",
    name: "工业互联网终端",
    line1: "守住现场这一头",
    line2: "数据采得到、预处理得好、还能控制得住",
    Glyph: TerminalGlyph,
  },
  {
    index: "03",
    name: "工业ID",
    line1: "把两头的动作逐一锚定",
    line2: "到明确的工业对象上",
    Glyph: AnchorGlyph,
  },
] as const;

export default function A011RoleClose({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const premiseOn = active >= 1;
  const roleOn = (i: number) => active >= 2 + i;
  const ruleOn = active >= 5;
  const judgmentOn = active >= 6;
  const recapWeak = active >= 2;
  const rolesWeak = ruleOn;

  return (
    <section className="rl-scene scene-pad" data-state={state} aria-label="A011 各管一段的收束">
      <header className="rl-head">
        <h1 className="rl-title">三个角色，各管一段</h1>
        <span className="rl-head-note">本期总结</span>
      </header>

      <div className="rl-main">
        <article className={`rl-recap${recapWeak ? " is-weak" : ""}`}>
          <div className="rl-recap-question">
            <p className="rl-kicker">回到开场问题</p>
            <p className="rl-question">在需要设备主动通信的场景下，工业ID怎样与通信能力配合？</p>
            <p className="rl-answer">答案现在清楚了</p>
          </div>
          <div className={`rl-premise${premiseOn ? " is-on" : ""}`} aria-hidden={!premiseOn}>
            <p className="rl-premise-line">设备能采到数据，不代表数据知道自己来自谁</p>
            <p className="rl-premise-line-2">要把工业ID承载起来，并且跟着设备一路传出去</p>
          </div>
        </article>

        <div className="rl-roles">
          {ROLES.map((role, i) => (
            <article
              key={role.index}
              className={`rl-role${roleOn(i) ? " is-on" : ""}${active === 2 + i ? " is-current" : ""}${rolesWeak ? " is-weak" : ""}`}
            >
              <span className="rl-idx hero-num">{role.index}</span>
              <div className="rl-role-body" aria-hidden={!roleOn(i)}>
                <div className="rl-role-glyph"><role.Glyph /></div>
                <p className="rl-role-name">{role.name}</p>
                <p className="rl-role-line">{role.line1}</p>
                <p className="rl-role-line-2">{role.line2}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={`rl-converge${ruleOn ? " is-on" : ""}`} aria-hidden>
          <span /><span /><span />
        </div>

        <div className={`rl-rule${ruleOn ? " is-on" : ""}${judgmentOn ? " is-weak" : ""}`} aria-hidden={!ruleOn}>
          <span className="rl-rule-index hero-num">04</span>
          <p className="rl-rule-text">共同规律是各管一段、彼此咬合：一个管连接，一个管现场，一个管归属</p>
        </div>

        <div className={`rl-judgment${judgmentOn ? " is-on" : ""}`} aria-hidden={!judgmentOn}>
          <span className="rl-judgment-rule" aria-hidden />
          <div className="rl-judgment-copy">
            <p className="rl-judgment-line">工业ID能否稳定对应具体对象，取决于标识分配、绑定和管理</p>
            <p className="rl-judgment-line-2">需要主动通信时，模组和终端可以配合完成连接</p>
          </div>
          <span className="rl-judgment-mark" aria-hidden>ID</span>
        </div>
      </div>
    </section>
  );
}
