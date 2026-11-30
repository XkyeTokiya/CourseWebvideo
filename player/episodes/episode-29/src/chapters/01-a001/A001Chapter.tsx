import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/m001.png";
import "./A001Chapter.css";

const states = [
  "node-layers-established",
  "two-questions-posed",
  "enterprise-need-on-stage",
  "platform-position-named",
] as const;
type A1State = (typeof states)[number];

const stateByStep: A1State[] = [
  "node-layers-established",
  "two-questions-posed",
  "enterprise-need-on-stage",
  "platform-position-named",
];

export default function A001Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const weak = state === "enterprise-need-on-stage";
  const named = state === "platform-position-named";

  return (
    <div className="a1-scene scene-pad" data-state={state}>
      <header className="a1-head">
        <h1 className="a1-title">为什么说二级节点是承上启下的公共服务平台</h1>
        <span className="a1-head-rule rule" aria-hidden />
      </header>

      <div className="a1-stage">
        <div className="a1-left">
          <div className={`a1-stack${weak ? " is-weak" : ""}${named ? " is-named" : ""}`}>
            <div className="a1-node" data-tier="top">
              <span className="a1-node-level">上层</span>
              <span className="a1-node-name">国家顶级节点</span>
            </div>

            <div className="a1-link" data-link="up">
              <span className="a1-link-line" aria-hidden />
              <span className="a1-link-arrow" aria-hidden />
              <span className="a1-link-label">承接上面</span>
            </div>

            <div className="a1-node" data-tier="middle">
              <span className="a1-node-level">中间层</span>
              <span className="a1-node-name">二级节点</span>
            </div>

            <div className="a1-link" data-link="down">
              <span className="a1-link-line" aria-hidden />
              <span className="a1-link-arrow" aria-hidden />
              <span className="a1-link-label">服务下面</span>
            </div>

            <div className="a1-node" data-tier="bottom">
              <span className="a1-node-level">下层</span>
              <span className="a1-node-name">企业节点</span>
            </div>
          </div>

          <figure className="a1-media">
            <img
              src={m001}
              alt="工厂与系统协同的行业现场（占位图，原图待提供）"
              draggable={false}
            />
            <figcaption className="a1-media-tag">
              <span className="a1-tag-label">行业现场</span>
              <span className="a1-tag-note">占位图 · 原图待提供</span>
            </figcaption>
          </figure>
        </div>

        <div className="a1-track">
          <div
            className={`a1-layer${state === "node-layers-established" ? " is-on" : ""}`}
            aria-hidden={state !== "node-layers-established"}
          >
            <p className="a1-kicker">节点体系分层</p>
            <p className="a1-layers-text">
              {"上头是国家顶级节点，底下一层是企业节点，"}
              <span className="a1-strong">二级节点在中间</span>
            </p>
          </div>

          <div
            className={`a1-layer${state === "two-questions-posed" ? " is-on" : ""}`}
            aria-hidden={state !== "two-questions-posed"}
          >
            <p className="a1-kicker">本集要回答</p>
            <ol className="a1-questions">
              <li className="a1-question">
                <span className="a1-qidx">01</span>
                <p className="a1-qtext">它凭什么既承接上面、又服务下面？</p>
              </li>
              <li className="a1-question">
                <span className="a1-qidx">02</span>
                <p className="a1-qtext">它被称为公共服务平台，靠的是什么？</p>
              </li>
            </ol>
          </div>

          <div
            className={`a1-layer${state === "enterprise-need-on-stage" ? " is-on" : ""}`}
            aria-hidden={state !== "enterprise-need-on-stage"}
          >
            <p className="a1-kicker">企业这边的事</p>
            <p className="a1-layer-lead">想在行业里有自己的标识</p>
            <ul className="a1-asks">
              <li>注册</li>
              <li>解析</li>
              <li>查数据</li>
            </ul>
            <p className="a1-layer-call">这些事，找谁办？</p>
            <div className="a1-notes">
              <p className="a1-note">企业各自组织系统，需要共同的接入和服务规则。</p>
              <p className="a1-note">
                行业里的不同需求，需要有人在体系级能力与企业之间衔接。
              </p>
            </div>
          </div>

          <div
            className={`a1-layer${named ? " is-on" : ""}`}
            aria-hidden={!named}
          >
            <p className="a1-kicker">这个位置</p>
            <p className="a1-verdict">中间，必须有一个既能承接上级、又能服务企业的公共平台。</p>
            <p className="a1-verdict-strong">这个位置，就是二级节点。</p>
          </div>
        </div>
      </div>
    </div>
  );
}
