import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A012.css";

const states = ["meter-pair-matrixed", "communication-pair-matrixed", "matrix-complete"] as const;

const ROWS = [
  {
    no: "01",
    scene: "热力",
    object: "温控面板 · 热计量表 · 电磁阀",
    carrier: "UICC",
    actions: ["温控", "计量", "阀门调节"],
    group: "meter",
  },
  {
    no: "02",
    scene: "燃气",
    object: "入户燃气表",
    carrier: "安全芯片",
    actions: ["抄表", "监管", "全生命周期管理"],
    group: "meter",
  },
  {
    no: "03",
    scene: "大型装备",
    object: "厂内大型装备",
    carrier: "通信模组",
    actions: ["远程采集", "在线监控", "状态与位置查询"],
    group: "comm",
  },
  {
    no: "04",
    scene: "智能模具",
    object: "智能模具装备",
    carrier: "通信模组",
    actions: ["作业实时监测"],
    group: "comm",
  },
  {
    no: "05",
    scene: "数控机床",
    object: "数控机床",
    carrier: "安全芯片",
    actions: ["加工数据", "运行监测", "资产管理"],
    group: "machine",
  },
] as const;

function CarrierGlyph({ kind }: { kind: "uicc" | "chip" | "module" }) {
  if (kind === "uicc") {
    return (
      <svg className="mx-carrier-glyph" viewBox="0 0 60 46" aria-hidden>
        <rect x="4" y="4" width="52" height="38" rx="4" className="mx-struct" />
        <rect x="12" y="12" width="20" height="22" rx="2" className="mx-accent-stroke" />
        <line x1="40" y1="16" x2="50" y2="16" className="mx-soft" />
        <line x1="40" y1="24" x2="50" y2="24" className="mx-soft" />
        <line x1="40" y1="32" x2="46" y2="32" className="mx-soft" />
      </svg>
    );
  }
  if (kind === "chip") {
    return (
      <svg className="mx-carrier-glyph" viewBox="0 0 60 46" aria-hidden>
        <rect x="18" y="9" width="24" height="28" rx="3" className="mx-struct" />
        <rect x="24" y="16" width="12" height="14" rx="2" className="mx-accent-stroke" />
        <line x1="18" y1="16" x2="8" y2="16" className="mx-soft" />
        <line x1="18" y1="23" x2="8" y2="23" className="mx-soft" />
        <line x1="18" y1="30" x2="8" y2="30" className="mx-soft" />
        <line x1="42" y1="16" x2="52" y2="16" className="mx-soft" />
        <line x1="42" y1="23" x2="52" y2="23" className="mx-soft" />
        <line x1="42" y1="30" x2="52" y2="30" className="mx-soft" />
      </svg>
    );
  }
  return (
    <svg className="mx-carrier-glyph" viewBox="0 0 60 46" aria-hidden>
      <rect x="12" y="12" width="36" height="22" rx="3" className="mx-struct" />
      <path d="M20 23 H30" className="mx-accent-stroke" />
      <path d="M30 23 L26 19 M30 23 L26 27" className="mx-accent-stroke" />
      <path d="M44 17 L51 12 M44 23 H53 M44 29 L51 34" className="mx-accent-stroke" />
      <line x1="12" y1="23" x2="6" y2="23" className="mx-soft" />
    </svg>
  );
}

export default function A012({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const meterOn = step >= 0;
  const commOn = step >= 1;
  const machineOn = step >= 2;

  const groupOn = (group: string) =>
    group === "meter" ? meterOn : group === "comm" ? commOn : machineOn;

  return (
    <div className="mx-scene scene-pad" data-state={state}>
      <header className="mx-head">
        <h1 className="mx-title">五类场景矩阵：对象 · 载体 · 动作</h1>
        <div className="mx-head-note">全表等权 · 不排优先级</div>
      </header>

      <div className="mx-table">
        <div className="mx-table-head" aria-hidden>
          <span className="mx-col-no">编号</span>
          <span className="mx-col-scene">场景</span>
          <span className="mx-col-object">对象</span>
          <span className="mx-col-carrier">载体</span>
          <span className="mx-col-actions">对应动作</span>
        </div>

        {ROWS.map((row) => (
          <div
            className={`mx-row${groupOn(row.group) ? " is-on" : ""}`}
            data-group={row.group}
            key={row.no}
          >
            <span className="mx-col-no">{row.no}</span>
            <span className="mx-col-scene">{row.scene}</span>
            <span className="mx-col-object">{row.object}</span>
            <span className="mx-col-carrier">
              <CarrierGlyph
                kind={row.carrier === "UICC" ? "uicc" : row.carrier === "安全芯片" ? "chip" : "module"}
              />
              <b>{row.carrier}</b>
            </span>
            <span className="mx-col-actions">
              {row.actions.map((action) => (
                <i key={action}>{action}</i>
              ))}
            </span>
          </div>
        ))}

        <span className={`mx-ghost mx-ghost-meter${meterOn ? " is-off" : ""}`} aria-hidden>
          <b>01–02</b>
          <em>计量两行待补入</em>
        </span>
        <span className={`mx-ghost mx-ghost-comm${commOn ? " is-off" : ""}`} aria-hidden>
          <b>03–04</b>
          <em>通信模组两行待补入</em>
        </span>
        <span className={`mx-ghost mx-ghost-machine${machineOn ? " is-off" : ""}`} aria-hidden>
          <b>05</b>
          <em>机床行待补入</em>
        </span>

        <div className={`mx-bracket mx-bracket-meter${meterOn ? " is-on" : ""}`} aria-hidden>
          <span>计量场景</span>
        </div>
        <div className={`mx-bracket mx-bracket-comm${commOn ? " is-on" : ""}`} aria-hidden>
          <span>同载体 · 不同粒度</span>
        </div>
        <div className={`mx-bracket mx-bracket-machine${machineOn ? " is-on" : ""}`} aria-hidden>
          <span>机床场景</span>
        </div>
      </div>

      <footer className={`mx-foot${machineOn ? " is-on" : ""}`}>
        <span className="mx-foot-label">读法</span>
        <span className="mx-foot-item">先认对象</span>
        <span className="mx-foot-sep" aria-hidden>
          →
        </span>
        <span className="mx-foot-item">再对载体</span>
        <span className="mx-foot-sep" aria-hidden>
          →
        </span>
        <span className="mx-foot-item">最后看动作落在哪一层</span>
      </footer>
    </div>
  );
}
