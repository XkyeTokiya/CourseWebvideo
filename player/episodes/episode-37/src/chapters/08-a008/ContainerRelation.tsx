import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ContainerRelation.css";

const stateByStep = [
  "container-boundary-set",
  "contents-grouped",
  "terminal-collaboration-clarified",
] as const;

const APP_CHIPS = ["SIM", "USIM", "ISIM"] as const;
const SYSTEM_CHIPS = ["卡属性", "操作系统"] as const;

export default function ContainerRelation({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`ct-scene scene-pad is-${state}`}>
      <header className="ct-header">
        <p className="ct-kicker">边界 · UICC 是容器</p>
        <h1 className="ct-title">UICC 是容器：应用与终端协作</h1>
      </header>

      <div className="ct-main">
        <section className="ct-container">
          <header className="ct-container-head">
            <span className="ct-container-tag">UICC</span>
            <p className="ct-container-title">承载应用的卡载体</p>
          </header>

          <div className="ct-inner">
            <div className="ct-group">
              <p className="ct-group-label">卡应用</p>
              <div className="ct-chips">
                {APP_CHIPS.map((chip, index) => (
                  <span
                    key={chip}
                    className="ct-chip"
                    style={{ "--ct-i": String(index) } as CSSProperties}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="ct-group">
              <p className="ct-group-label">系统内容</p>
              <div className="ct-chips">
                {SYSTEM_CHIPS.map((chip, index) => (
                  <span
                    key={chip}
                    className="ct-chip is-system"
                    style={{ "--ct-i": String(index + APP_CHIPS.length) } as CSSProperties}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <p className="ct-exact">容器内：SIM/USIM/ISIM 等卡应用，以及卡属性与操作系统</p>
          </div>

          <p className="ct-boundary">UICC 是承载应用的卡载体，不是完整终端</p>
        </section>

        <div className="ct-gap" aria-hidden="true">
          <span className="ct-link" />
          <span className="ct-link-label">卡 ↔ 终端 接口</span>
          <span className="ct-link-note">协作关系 · 不是芯片内部电路</span>
        </div>

        <section className="ct-terminal">
          <header className="ct-terminal-head">
            <span className="ct-terminal-tag">终端</span>
            <p className="ct-terminal-title">与卡协作的外部设备</p>
          </header>
          <div className="ct-terminal-body">
            <span className="ct-terminal-chip">通信部件</span>
            <p className="ct-terminal-note">需要联网时，由终端中的通信部件提供网络承载。</p>
          </div>
          <p className="ct-terminal-scope">这是应用与终端的协作关系，不是芯片内部的电路结构。</p>
        </section>
      </div>
    </div>
  );
}
