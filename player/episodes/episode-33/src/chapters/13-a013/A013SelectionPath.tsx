import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A013SelectionPath.css";

const states = [
  "step-one-active",
  "step-two-active",
  "step-three-active",
  "step-four-active",
  "path-consolidated",
] as const;
type State = (typeof states)[number];

type StepStatus = "past" | "active" | "upcoming" | "held";

const STATUS_BY_STATE: Record<State, readonly [StepStatus, StepStatus, StepStatus, StepStatus]> = {
  "step-one-active": ["active", "upcoming", "upcoming", "upcoming"],
  "step-two-active": ["past", "active", "upcoming", "upcoming"],
  "step-three-active": ["past", "past", "active", "upcoming"],
  "step-four-active": ["past", "past", "past", "active"],
  "path-consolidated": ["held", "held", "held", "held"],
};

const STATUS_LABEL: Record<StepStatus, string> = {
  upcoming: "待展开",
  active: "当前步",
  past: "已走过",
  held: "已保留",
};

const STEP_ONE_CELLS = Array.from({ length: 12 }, (_, i) => ({
  row: Math.floor(i / 4),
  col: i % 4,
}));

const STEP_TWO_CELLS = Array.from({ length: 12 }, (_, i) => ({
  row: Math.floor(i / 3),
  col: i % 3,
}));

const STEPS = [
  {
    id: "task",
    no: "01",
    name: "任务性质",
    lines: ["只需简洁的身份入口，", "还是确实需要更高的信息密度？"],
  },
  {
    id: "device",
    no: "02",
    name: "现场设备",
    lines: ["现场已有的识读设备，", "一维的，还是二维的？"],
  },
  {
    id: "reading",
    no: "03",
    name: "读取方式",
    lines: ["逐件扫描，还是设备多码捕获？", "并核对码与对象的对应关系。"],
  },
  {
    id: "verify",
    no: "04",
    name: "现场验证",
    lines: ["到真实的光照、节拍和表面状态里，", "验证一遍。"],
  },
] as const;

function TaskStepIcon() {
  return (
    <svg viewBox="0 0 240 90" className="a13-icon" aria-hidden>
      <rect className="a13-ic-frame" x="10" y="18" width="74" height="54" />
      <path className="a13-ic-line" d="M24 34h36M24 46h22M24 58h30" />
      <path className="a13-ic-div" d="M104 12v66" />
      <rect className="a13-ic-frame" x="118" y="13" width="100" height="64" />
      {STEP_ONE_CELLS.map((cell) => (
        <rect
          key={`${cell.row}-${cell.col}`}
          className="a13-ic-mod"
          x={126 + cell.col * 22}
          y={21 + cell.row * 18}
          width="14"
          height="14"
        />
      ))}
    </svg>
  );
}

function DeviceStepIcon() {
  return (
    <svg viewBox="0 0 240 90" className="a13-icon" aria-hidden>
      <rect className="a13-ic-frame" x="8" y="26" width="36" height="38" />
      <path className="a13-ic-beam" d="M46 45h20" />
      <rect className="a13-ic-frame" x="68" y="22" width="38" height="46" />
      <path className="a13-ic-bars" d="M76 33v24M84 33v24M92 33v24M100 33v24" />
      <rect className="a13-ic-frame" x="126" y="26" width="36" height="38" />
      <path className="a13-ic-beam" d="M164 45h18" />
      <rect className="a13-ic-frame" x="184" y="22" width="38" height="46" />
      {STEP_TWO_CELLS.map((cell) => (
        <rect
          key={`${cell.row}-${cell.col}`}
          className="a13-ic-mod"
          x={189 + cell.col * 11}
          y={26 + cell.row * 11}
          width="6"
          height="6"
        />
      ))}
    </svg>
  );
}

function ReadingStepIcon() {
  return (
    <svg viewBox="0 0 240 90" className="a13-icon" aria-hidden>
      <rect className="a13-ic-frame" x="6" y="30" width="28" height="30" />
      <path className="a13-ic-beam" d="M36 45h16" />
      <rect className="a13-ic-frame" x="54" y="24" width="26" height="42" />
      <path className="a13-ic-bars" d="M62 34v22M70 34v22" />
      <path className="a13-ic-div" d="M108 12v66" />
      <rect className="a13-ic-frame" x="122" y="30" width="28" height="30" />
      <path className="a13-ic-beam" d="M152 45h14" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="a13-ic-frame" x={172 + i * 22} y="24" width="16" height="42" />
          <path
            className="a13-ic-bars"
            d={`M${177 + i * 22} 34v22M${183 + i * 22} 34v22`}
          />
        </g>
      ))}
    </svg>
  );
}

function VerifyStepIcon() {
  return (
    <svg viewBox="0 0 240 90" className="a13-icon" aria-hidden>
      <circle className="a13-ic-ring" cx="44" cy="45" r="12" />
      <path
        className="a13-ic-line"
        d="M44 28V17M44 62V73M28 45H17M60 45H71M33 34L25 26M55 56l8 8M55 34l8-8M33 56l-8 8"
      />
      <circle className="a13-ic-ring" cx="120" cy="48" r="21" />
      <path className="a13-ic-line" d="M120 20v8M120 34v14l10 7" />
      <path className="a13-ic-wave" d="M166 54c10-16 20 10 32-2s18 4 30 0" />
      <path className="a13-ic-line" d="M172 66h26M206 66h24" />
      <path className="a13-ic-check" pathLength={1} d="M196 26l7 7 14-16" />
    </svg>
  );
}

const STEP_ICONS = {
  task: TaskStepIcon,
  device: DeviceStepIcon,
  reading: ReadingStepIcon,
  verify: VerifyStepIcon,
} as const;

export default function A013SelectionPath({ step }: ChapterStepProps) {
  const state: State = states[step] ?? states[states.length - 1];
  const statuses = STATUS_BY_STATE[state];
  const consolidated = state === "path-consolidated";

  return (
    <div className="a13-scene scene-pad">
      <header className="a13-head">
        <div>
          <p className="a13-kicker">现场选择 · 四步初选路径</p>
          <h1 className="a13-title">
            四步初选与<em>现场验证</em>
          </h1>
        </div>
        <span className="a13-head-rule" aria-hidden />
      </header>

      <div className="a13-track">
        <div className="a13-rail" aria-hidden>
          <span className="a13-rail-base" />
          <span className={`a13-rail-fill a13-rail-fill--${state}`} />
          <div className="a13-nodes">
            {statuses.map((status, i) => (
              <span key={i} className={`a13-node a13-node--${status}`}>
                <span className="a13-node-dot" />
              </span>
            ))}
          </div>
        </div>

        <ol className="a13-steps">
          {STEPS.map((item, i) => {
            const status = statuses[i];
            const Icon = STEP_ICONS[item.id];
            return (
              <li
                key={item.id}
                className={`a13-step card a13-step--${status}`}
                style={{ "--a13-i": String(i) } as CSSProperties}
              >
                <div className="a13-step-head">
                  <span className="a13-step-no hero-num">{item.no}</span>
                  <span className="a13-step-status">{STATUS_LABEL[status]}</span>
                </div>

                <div className="a13-step-content">
                  <div className="a13-step-ghost" aria-hidden>
                    <span className="a13-ghost-block" />
                    <span className="a13-ghost-line" />
                    <span className="a13-ghost-line a13-ghost-line--short" />
                  </div>

                  <div className="a13-step-body" aria-hidden={status === "upcoming"}>
                    <h2 className="a13-step-name">{item.name}</h2>
                    <div className="a13-step-icon">
                      <Icon />
                    </div>
                    <p className="a13-step-lines">
                      {item.lines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <section className={`a13-take${consolidated ? " is-on" : ""}`}>
        <div className="a13-take-ghost" aria-hidden>
          <span className="a13-take-tag">结论条</span>
          <span className="a13-take-ghost-line" />
        </div>

        <div className="a13-take-fill" aria-hidden={!consolidated}>
          <div className="a13-take-lead">
            <span className="a13-take-tag a13-take-tag--on">四步之后</span>
            <p className="a13-take-title">
              前两步圈出候选，<em>后两步决定能否落地</em>。
            </p>
          </div>

          <div className="a13-groups">
            <div className="a13-group a13-group--a">
              <span className="a13-group-tag">01–02</span>
              <span className="a13-group-text">圈出候选</span>
            </div>
            <div className="a13-group a13-group--b">
              <span className="a13-group-tag">03–04</span>
              <span className="a13-group-text">决定能否落地</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
