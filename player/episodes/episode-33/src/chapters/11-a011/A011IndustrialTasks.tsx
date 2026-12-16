import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A011IndustrialTasks.css";

const states = [
  "production-tasked",
  "material-tasked",
  "quality-tasked",
  "maintenance-tasked",
] as const;
type State = (typeof states)[number];

const ROWS_ON_BY_STATE: Record<State, readonly [boolean, boolean, boolean, boolean]> = {
  "production-tasked": [true, false, false, false],
  "material-tasked": [true, true, false, false],
  "quality-tasked": [true, true, true, false],
  "maintenance-tasked": [true, true, true, true],
};

const TASKS = [
  {
    id: "production",
    no: "01",
    name: "生产管理",
    object: "设备、原材料、半成品、成品",
    action: "二维码附着其上，支持任务领取与信息绑定",
  },
  {
    id: "material",
    no: "02",
    name: "物料管理",
    object: "入库、出库、库存、上线投放的位置",
    action: "扫码确认",
  },
  {
    id: "quality",
    no: "03",
    name: "质量管理",
    object: "质检结果与质量参数",
    action: "操作员扫码，把两者关联起来",
  },
  {
    id: "maintenance",
    no: "04",
    name: "维护保养",
    object: "维护历史、保养日期、维修记录",
    action: "通过设备上的标识查找",
  },
] as const;

function ProductionIcon() {
  return (
    <svg viewBox="0 0 96 96" className="a11-icon" aria-hidden>
      <rect className="a11-icon-obj" x="8" y="8" width="18" height="18" />
      <rect className="a11-icon-obj" x="70" y="8" width="18" height="18" />
      <rect className="a11-icon-obj" x="8" y="70" width="18" height="18" />
      <rect className="a11-icon-obj" x="70" y="70" width="18" height="18" />
      <path className="a11-icon-link" d="M26 26l10 10M70 26L60 36M26 70l10-10M70 70L60 60" />
      <rect className="a11-icon-box" x="34" y="34" width="28" height="28" />
      <path className="a11-icon-line" d="M40 42h16M40 49h10M40 56h13" />
    </svg>
  );
}

function MaterialIcon() {
  return (
    <svg viewBox="0 0 96 96" className="a11-icon" aria-hidden>
      <rect className="a11-icon-box" x="16" y="34" width="64" height="52" />
      <path className="a11-icon-line" d="M16 50h64M32 34v52M64 34v52" />
      <path
        className="a11-icon-pin"
        d="M48 6c-8 0-14 6-14 14 0 10 14 24 14 24s14-14 14-24c0-8-6-14-14-14z"
      />
      <circle className="a11-icon-dot" cx="48" cy="20" r="4" />
      <path className="a11-icon-beam" d="M8 60h8M80 60h8" />
    </svg>
  );
}

function QualityIcon() {
  return (
    <svg viewBox="0 0 96 96" className="a11-icon" aria-hidden>
      <rect className="a11-icon-box" x="22" y="8" width="52" height="80" />
      <path className="a11-icon-line" d="M32 28h30M32 44h30M32 60h18" />
      <path className="a11-icon-check" pathLength={1} d="M32 74l7 7 12-14" />
      <path className="a11-icon-beam" d="M8 46h10M78 46h10" />
    </svg>
  );
}

function MaintenanceIcon() {
  return (
    <svg viewBox="0 0 96 96" className="a11-icon" aria-hidden>
      <rect className="a11-icon-box" x="16" y="10" width="48" height="76" />
      <path className="a11-icon-line" d="M26 28h28M26 42h28M26 56h18" />
      <circle className="a11-icon-gear" cx="68" cy="66" r="11" />
      <path className="a11-icon-gear" d="M68 48v6M68 78v6M50 66h6M80 66h6M55 53l4 4M77 75l4 4M81 53l-4 4M59 75l-4 4" />
      <circle className="a11-icon-dot" cx="68" cy="66" r="3.4" />
    </svg>
  );
}

const TASK_ICONS = {
  production: ProductionIcon,
  material: MaterialIcon,
  quality: QualityIcon,
  maintenance: MaintenanceIcon,
} as const;

export default function A011IndustrialTasks({ step }: ChapterStepProps) {
  const state: State = states[step] ?? states[states.length - 1];
  const rowOn = ROWS_ON_BY_STATE[state];

  return (
    <div className="a11-scene scene-pad">
      <header className="a11-head">
        <div>
          <p className="a11-kicker">工业任务 · 对象与扫码动作</p>
          <h1 className="a11-title">
            四类工业任务：<em>对象身份与现场动作</em>
          </h1>
        </div>
        <span className="a11-head-rule" aria-hidden />
      </header>

      <div className="a11-main">
        <section className="a11-rail card">
          <div className="a11-rail-head">
            <span className="a11-rail-title">任务总结带</span>
            <span className="a11-rail-sub">任务 · 对象 · 扫码动作</span>
          </div>

          <ol className="a11-rows">
            {TASKS.map((task, i) => {
              const Icon = TASK_ICONS[task.id];
              const on = rowOn[i];
              return (
                <li
                  key={task.id}
                  className={`a11-row a11-row--${task.id}${on ? " is-on" : ""}`}
                  style={{ "--a11-i": String(i) } as CSSProperties}
                >
                  <span className="a11-row-dot" aria-hidden />
                  <div className="a11-row-ghost" aria-hidden>
                    <span className="a11-ghost-no hero-num">{task.no}</span>
                    <span className="a11-ghost-line" />
                    <span className="a11-ghost-line a11-ghost-line--short" />
                  </div>
                  <div className="a11-row-fill" aria-hidden={!on}>
                    <div className="a11-row-head">
                      <span className="a11-row-no hero-num">{task.no}</span>
                      <h2 className="a11-row-name">{task.name}</h2>
                    </div>
                    <div className="a11-row-copy">
                      <p className="a11-row-line">
                        <span className="a11-row-label">对象</span>
                        <span>{task.object}</span>
                      </p>
                      <p className="a11-row-line a11-row-line--act">
                        <span className="a11-row-label">动作</span>
                        <span>{task.action}</span>
                      </p>
                    </div>
                    <div className="a11-row-visual">
                      <Icon />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <figure className="a11-media card">
          <img className="a11-media-img" src={m004} alt="M004 占位图：维护场景的现场语境" />
          <span className="a11-media-corner a11-media-corner--tr" aria-hidden />
          <span className="a11-media-corner a11-media-corner--bl" aria-hidden />
          <figcaption className="a11-media-caption">
            <span className="a11-media-badge">M004 · 占位图</span>
            <span className="a11-media-note">维护场景 · 现场语境</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
