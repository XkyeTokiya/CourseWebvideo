import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009.css";
import m003 from "./assets/M003.png";

const states = ["directions-stated", "data-route-traced", "query-route-traced"] as const;
type A009State = (typeof states)[number];

const DIRECTIONS = ["数据", "查询", "控制"] as const;
const DATA_ROUTE = ["终端采集", "载体关联", "服务侧", "业务云"] as const;
const QUERY_ROUTE = ["用户按标识", "服务侧依据标识", "定位数据"] as const;

export default function A009Chapter({ step }: ChapterStepProps) {
  const state: A009State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);

  return (
    <div className={`a9-scene scene-pad is-${state}`}>
      <header className="a9-head">
        <p className="a9-kicker">三个方向 · 数据与查询</p>
        <h1 className="a9-title">
          数据与查询<em>怎么走</em>
        </h1>
      </header>

      <div className="a9-main">
        <figure className="a9-media">
          <div className="a9-frame">
            <img
              className="a9-photo"
              src={m003}
              alt="终端、载体与服务侧的空间语境示意（占位图，待替换）"
            />
            <span className="a9-frame-tag">现场—服务空间语境</span>
            <span className="a9-frame-cap">场景示意 · 占位图待替换</span>
          </div>
        </figure>

        <aside className="a9-rail" aria-label="数据与查询两条协作方向">
          <div className="a9-directions">
            <span className="a9-directions-kicker">配合的三个方向</span>
            <div className="a9-direction-row">
              {DIRECTIONS.map((direction) => (
                <span key={direction} className="a9-direction-chip">
                  {direction}
                </span>
              ))}
            </div>
            <p className="a9-directions-note">关键看它们怎么配合</p>
          </div>

          <div className={`a9-route${stateIndex >= 1 ? " is-on" : ""}`}>
            {stateIndex >= 1 ? (
              <>
                <div className="a9-route-head">
                  <span className="a9-route-kicker">方向 01</span>
                  <span className="a9-route-name">数据方向</span>
                </div>
                <div className="a9-chain">
                  {DATA_ROUTE.map((node, i) => (
                    <span className="a9-chain-cell" key={node}>
                      <span className="a9-node">{node}</span>
                      {i < DATA_ROUTE.length - 1 && (
                        <span className="a9-arrow" aria-hidden>
                          →
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                <p className="a9-route-note">
                  现场数据经载体进入服务侧，再由业务云组织成应用可用的形式
                </p>
              </>
            ) : (
              <span className="a9-route-ghost">数据方向 · 待展开</span>
            )}
          </div>

          <div className={`a9-route${stateIndex >= 2 ? " is-on" : ""}`}>
            {stateIndex >= 2 ? (
              <>
                <div className="a9-route-head">
                  <span className="a9-route-kicker">方向 02</span>
                  <span className="a9-route-name">查询方向</span>
                </div>
                <div className="a9-chain">
                  {QUERY_ROUTE.map((node, i) => (
                    <span className="a9-chain-cell" key={node}>
                      <span className="a9-node">{node}</span>
                      {i < QUERY_ROUTE.length - 1 && (
                        <span className="a9-arrow" aria-hidden>
                          →
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                <p className="a9-route-note">
                  用户按标识发起请求，服务侧依据标识与数据的对应关系定位数据
                </p>
              </>
            ) : (
              <span className="a9-route-ghost">查询方向 · 待展开</span>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
