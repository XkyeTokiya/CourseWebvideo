import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";
import m002 from "./assets/m002.png";

const states = ["mapping-established", "locate-not-move", "access-authenticated"] as const;

export default function A004Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stateIndex = states.indexOf(state);
  const boundaryOn = stateIndex >= 1;
  const authOn = stateIndex >= 2;

  return (
    <div className="a4-scene scene-pad">
      <header className="a4-head">
        <p className="a4-kicker">解析 · 编码指向哪里</p>
        <h1 className="a4-title">标识解析：把编码指向数据位置</h1>
      </header>

      <div className="a4-body">
        <figure className="a4-media">
          <div className="a4-photo">
            <img src={m002} alt="货架通道里，员工侧身用手持终端核对货物" />
          </div>
          <figcaption className="a4-cap">
            <span>M002 · 仓储查询现场</span>
            <span>货架通道与手持终端</span>
          </figcaption>
        </figure>

        <aside className="a4-rail" aria-label="解析的映射、边界与对接">
          <article className="a4-station a4-station1">
            <div className="a4-station-head">
              <span className="a4-no hero-num">01</span>
              <div className="a4-station-name">
                <span className="a4-station-label">映射</span>
                <span className="a4-station-tag">唯一标识码</span>
              </div>
            </div>
            <div className="a4-map">
              <span className="a4-code-plate">唯一标识码</span>
              <span className="a4-dash" aria-hidden>
                <i />
              </span>
              <span className="a4-node">
                <span className="a4-node-label">数据存储节点</span>
                <i aria-hidden />
                <i aria-hidden />
                <i aria-hidden />
              </span>
            </div>
            <p className="a4-station-foot">把物品的标识映射到数据存放的实际位置</p>
          </article>

          <article className={`a4-station a4-station2${boundaryOn ? " is-on" : ""}`}>
            <div className="a4-station-head">
              <span className="a4-no hero-num">02</span>
              <div className="a4-station-name">
                <span className="a4-station-label">边界</span>
                <span className="a4-station-tag">定位 ≠ 搬移</span>
              </div>
            </div>
            <div className="a4-compare">
              <div className="a4-side is-locate">
                <span className="a4-side-tag">定位</span>
                <span className="a4-side-mark">✓</span>
                <p>找到关联数据的位置</p>
              </div>
              <div className="a4-side is-move">
                <span className="a4-side-tag">搬移</span>
                <span className="a4-side-mark">×</span>
                <p>把数据搬进企业节点</p>
              </div>
            </div>
            <p className="a4-station-foot">数据还留在原来的系统里，解析负责告诉你要上哪儿找</p>
          </article>

          <article className={`a4-station a4-station3${authOn ? " is-on" : ""}`}>
            <div className="a4-station-head">
              <span className="a4-no hero-num">03</span>
              <div className="a4-station-name">
                <span className="a4-station-label">对接与安全</span>
                <span className="a4-station-tag">接入认证</span>
              </div>
            </div>
            <div className="a4-link">
              <span className="a4-link-box is-cloud">企业内部业务云平台</span>
              <span className="a4-link-line" aria-hidden />
              <span className="a4-link-node">
                <span className="a4-auth-tag">接入认证</span>
                企业节点
              </span>
              <span className="a4-link-line" aria-hidden />
              <span className="a4-link-box is-data">数据</span>
            </div>
            <p className="a4-station-foot">进来查数据之前，先验证一下身份</p>
          </article>
        </aside>
      </div>
    </div>
  );
}
