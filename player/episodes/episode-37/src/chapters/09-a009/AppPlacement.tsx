import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./AppPlacement.css";

const stateByStep = [
  "capability-encapsulated",
  "application-deployed",
  "carrier-role-completed",
] as const;

const STATIONS = [
  {
    no: "01",
    name: "封装",
    desc: "工业互联网标识的接入能力，可以封装成 UICC 的一种卡应用。",
  },
  {
    no: "02",
    name: "部署",
    desc: "把工业标识相关的应用打包成“工业标识应用”，放进 UICC 的卡应用区。",
  },
  {
    no: "03",
    name: "承载与通信",
    desc: "卡承载标识和安全材料；卡应用经终端接口发起通信请求，由终端提供联网承载。",
  },
] as const;

export default function AppPlacement({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const deployed = step >= 1;
  const completed = step >= 2;

  return (
    <div className={`ap-scene scene-pad is-${state}`}>
      <header className="ap-header">
        <p className="ap-kicker">部署位置</p>
        <h1 className="ap-title">把工业标识应用放进卡应用区</h1>
      </header>

      <div className="ap-main">
        <ol className="ap-track">
          {STATIONS.map((station, index) => {
            const status = index < step ? "is-past" : index === step ? "is-active" : "is-upcoming";
            return (
              <li key={station.no} className={`ap-station ${status}`}>
                <span className="ap-station-no hero-num">{station.no}</span>
                <div className="ap-station-body">
                  <p className="ap-station-name">{station.name}</p>
                  <p className="ap-station-desc">{station.desc}</p>
                </div>
                <span className="ap-station-state" aria-hidden="true" />
              </li>
            );
          })}
        </ol>

        <div className="ap-stage">
          <div className={`ap-card${deployed ? " is-deployed" : ""}${completed ? " is-completed" : ""}`}>
            <span className="ap-card-label">UICC</span>
            <span className="ap-card-chip" aria-hidden="true" />
            <div className="ap-app-zone">
              <span className="ap-app-zone-label">卡应用区</span>
              <div className="ap-app-slot">
                <span className="ap-app-chip">工业标识应用</span>
              </div>
            </div>
            <div className="ap-card-materials">
              <span className="ap-material">标识</span>
              <span className="ap-material">安全材料</span>
            </div>
          </div>

          <p className={`ap-exact${deployed ? " is-on" : ""}`}>
            工业标识应用部署在 UICC 卡应用区
          </p>

          <div className={`ap-signal${completed ? " is-on" : ""}`} aria-hidden="true">
            <span className="ap-signal-node">终端接口</span>
            <span className="ap-signal-link" />
            <span className="ap-signal-node is-terminal">终端 · 网络承载</span>
          </div>
          <p className={`ap-result${completed ? " is-on" : ""}`}>
            卡承载标识与安全材料，卡应用经终端接口发起通信请求。
          </p>
        </div>
      </div>
    </div>
  );
}
