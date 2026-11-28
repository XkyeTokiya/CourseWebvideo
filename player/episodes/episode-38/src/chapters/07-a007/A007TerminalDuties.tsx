import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007TerminalDuties.css";

const states = [
  "terminal-defined",
  "dual-role",
  "five-tasks",
  "division-paired",
] as const;

const TASKS = ["采集或汇聚", "预处理", "加密", "控制", "数据传输"] as const;

const RAIL_STEPS = ["01 定义", "02 角色", "03 任务", "04 分工"] as const;

function TerminalGlyph() {
  return (
    <svg viewBox="0 0 150 120" className="tm-glyph" aria-hidden>
      <rect x="10" y="12" width="100" height="76" rx="8" className="tm-glyph-frame" />
      <rect x="24" y="26" width="72" height="42" rx="4" className="tm-glyph-screen" />
      <line x1="24" y1="100" x2="134" y2="100" className="tm-glyph-base" />
      <circle cx="126" cy="54" r="5" className="tm-glyph-dot" />
      <path d="M136 42 a18 18 0 0 1 0 24" className="tm-glyph-wave" />
      <path d="M142 34 a26 26 0 0 1 0 40" className="tm-glyph-wave" />
    </svg>
  );
}

export default function A007TerminalDuties({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const rowOn = (i: number) => active >= i;
  const divisionOn = active >= 3;

  return (
    <section className="tm-scene scene-pad" data-state={state} aria-label="A007 终端的现场职责">
      <header className="tm-head">
        <h1 className="tm-title">工业互联网终端：采集、处理与控制现场数据</h1>
      </header>

      <div className="tm-main">
        <aside className="tm-rail" aria-hidden>
          <TerminalGlyph />
          <div className="tm-ports">
            {RAIL_STEPS.map((label, i) => (
              <span key={label} className={`tm-port${active === i ? " is-active" : ""}`}>
                {label}
              </span>
            ))}
          </div>
        </aside>

        <div className="tm-rows">
        <article className={`tm-row tm-row-1${rowOn(0) ? " is-on" : ""}${active === 0 ? " is-current" : ""}`}>
          <span className="tm-idx hero-num">01</span>
          <div className="tm-body" aria-hidden={!rowOn(0)}>
            <p className="tm-kicker">终端是什么</p>
            <p className="tm-exact">终端连接感知延伸层和网络层，负责采集、汇聚并向网络发送数据</p>
          </div>
        </article>

        <article className={`tm-row tm-row-2${rowOn(1) ? " is-on" : ""}${active === 1 ? " is-current" : ""}`}>
          <span className="tm-idx hero-num">02</span>
          <div className="tm-body" aria-hidden={!rowOn(1)}>
            <p className="tm-kicker">两重角色</p>
            <div className="tm-role-grid">
              <div className="tm-role">
                <span className="tm-role-label">通信角度</span>
                <span className="tm-role-value">网络的一个端节点</span>
              </div>
              <div className="tm-role">
                <span className="tm-role-label">行业应用角度</span>
                <span className="tm-role-value">还要提供行业真正需要的功能</span>
              </div>
            </div>
            <p className="tm-row-note">所以终端的模样五花八门，功能差别也很大</p>
          </div>
        </article>

        <article className={`tm-row tm-row-3${rowOn(2) ? " is-on" : ""}${active === 2 ? " is-current" : ""}`}>
          <span className="tm-idx hero-num">03</span>
          <div className="tm-body" aria-hidden={!rowOn(2)}>
            <p className="tm-kicker">终端要干的事</p>
            <ul className="tm-tasks">
              {TASKS.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className={`tm-row tm-row-4${rowOn(3) ? " is-on" : ""}${active === 3 ? " is-current" : ""}`}>
          <span className="tm-idx hero-num">04</span>
          <div className="tm-body" aria-hidden={!rowOn(3)}>
            <p className="tm-kicker">分工要看清</p>
            <div className="tm-division">
              <div className="tm-side tm-side-terminal">
                <span className="tm-side-name">工业互联网终端</span>
                <span className="tm-side-duty">面对设备与现场过程</span>
              </div>
              <span className="tm-division-vs" aria-hidden>|</span>
              <div className="tm-side tm-side-module">
                <span className="tm-side-name">通信模组</span>
                <span className="tm-side-duty">面对连接与协议处理</span>
              </div>
            </div>
          </div>
        </article>
        </div>
      </div>

      <div className={`tm-takeaway${divisionOn ? " is-on" : ""}`} aria-hidden={!divisionOn}>
        <span className="tm-takeaway-rule" aria-hidden />
        <p className="tm-takeaway-text">两下一配合，工业对象的状态才能变成可传递、可关联的数据</p>
      </div>
    </section>
  );
}
