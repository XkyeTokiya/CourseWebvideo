import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002Chapter.css";

const states = [
  "infrastructure-docking",
  "converge-three-services",
  "platform-capabilities",
  "platform-boundary",
] as const;
type A2State = (typeof states)[number];

const stateByStep: A2State[] = [
  "infrastructure-docking",
  "converge-three-services",
  "platform-capabilities",
  "platform-boundary",
];

export default function A002Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const open = state !== "infrastructure-docking";
  const platform = state === "platform-capabilities" || state === "platform-boundary";
  const guarded = state === "platform-boundary";

  return (
    <div className="a2-scene scene-pad" data-state={state}>
      <header className="a2-head">
        <h1 className="a2-title">信息基础设施与公共服务平台</h1>
        <span className="a2-head-rule rule" aria-hidden />
      </header>

      <div className="a2-stage">
        <div className={`a2-flow${guarded ? " is-weak" : ""}`}>
          <div className="a2-node" data-node="top">
            <span className="a2-node-kicker">上层</span>
            <span className="a2-node-name">国家顶级节点</span>
          </div>

          <div className="a2-wire" data-wire="down">
            <span className="a2-wire-line" aria-hidden />
            <span className="a2-wire-arrow" aria-hidden />
            <span className="a2-wire-label">体系级能力沿行业范围落地</span>
          </div>

          <div className={`a2-hub${open ? " is-open" : ""}${platform ? " is-platform" : ""}`}>
            <div className="a2-hub-head">
              <span className="a2-hub-kicker">中间层</span>
              <span className="a2-hub-name">二级节点</span>
              <span className="a2-hub-badges">
                <span className="a2-badge">信息基础设施</span>
                <span className="a2-badge a2-badge-platform">公共服务平台</span>
              </span>
            </div>
            <div className="a2-services">
              <span className="a2-service">标识注册</span>
              <span className="a2-service">标识解析</span>
              <span className="a2-service">标识数据服务</span>
            </div>
          </div>

          <aside className="a2-recursive">
            <span className="a2-recursive-name">递归节点</span>
          </aside>

          <div className="a2-wire" data-wire="up">
            <span className="a2-wire-line" aria-hidden />
            <span className="a2-wire-arrow" aria-hidden />
            <span className="a2-wire-label">企业请求需要明确的行业入口</span>
          </div>

          <div className="a2-node" data-node="bottom">
            <span className="a2-node-kicker">下层</span>
            <span className="a2-node-name">企业节点</span>
          </div>
        </div>

        <div className="a2-track">
          <div
            className={`a2-layer${state === "infrastructure-docking" ? " is-on" : ""}`}
            aria-hidden={state !== "infrastructure-docking"}
          >
            <p className="a2-kicker">定位</p>
            <p className="a2-lead">
              重要的信息基础设施：向上对接国家顶级节点，向下连接企业节点，还能和递归节点协同。
            </p>
          </div>

          <div
            className={`a2-layer${state === "converge-three-services" ? " is-on" : ""}`}
            aria-hidden={state !== "converge-three-services"}
          >
            <p className="a2-kicker">汇合</p>
            <p className="a2-lead">
              体系级能力沿行业服务范围落到底下企业；企业产生的服务请求，也需要一个明确的行业入口。这一上一下，在二级节点汇合。
            </p>
            <p className="a2-exact">面向服务的行业提供三类基础服务：标识注册、标识解析、标识数据服务</p>
          </div>

          <div
            className={`a2-layer${state === "platform-capabilities" ? " is-on" : ""}`}
            aria-hidden={state !== "platform-capabilities"}
          >
            <p className="a2-kicker">平台能力</p>
            <ul className="a2-abilities">
              <li>应用支撑</li>
              <li>微服务</li>
              <li>工具模型</li>
              <li>开发环境</li>
              <li>规范接口</li>
            </ul>
            <p className="a2-note">这些能力承载标识创新应用，面向企业和应用开放调用。</p>
          </div>

          <div
            className={`a2-layer${state === "platform-boundary" ? " is-on" : ""}`}
            aria-hidden={state !== "platform-boundary"}
          >
            <p className="a2-kicker">平台的分量</p>
            <p className="a2-verdict">
              平台是一组可以被企业和应用调用的公共支撑，不是一个把企业数据都集中收进来的数据库。
            </p>
            <p className="a2-verdict-sub">提供服务，不等于集中收管企业业务数据。</p>
          </div>
        </div>
      </div>
    </div>
  );
}
