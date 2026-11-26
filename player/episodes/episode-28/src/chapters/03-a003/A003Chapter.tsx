import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003Chapter.css";

const stateByStep = [
  "hub-established",
  "global-linked",
  "registry-complete",
  "capabilities-added",
  "boundary-distinguished",
] as const;
type A3State = (typeof stateByStep)[number];

export default function A003Chapter({ step }: ChapterStepProps) {
  const state: A3State = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const duty = state !== "hub-established";
  const registry =
    state === "registry-complete" ||
    state === "capabilities-added" ||
    state === "boundary-distinguished";
  const capability =
    state === "capabilities-added" || state === "boundary-distinguished";
  const boundary = state === "boundary-distinguished";

  const classes = [
    "a3-scene",
    "scene-pad",
    duty ? "is-duty" : "",
    registry ? "is-registry" : "",
    capability ? "is-cap" : "",
    boundary ? "is-boundary" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-state={state}>
      <header className="a3-head">
        <h1 className="a3-title">国家顶级节点：体系核心枢纽</h1>
        <span className="a3-head-rule rule" aria-hidden />
      </header>

      <div className="a3-body">
        <span className="a3-rail" aria-hidden>
          <span className="a3-rail-fill" />
          <span className="a3-rail-node a3-rail-node-1" />
          <span className="a3-rail-node a3-rail-node-2" />
          <span className="a3-rail-node a3-rail-node-3" />
        </span>

        <section className="a3-hub card">
          <div className="a3-hub-text">
            <p className="a3-hub-label">国家顶级节点</p>
            <p className="a3-hub-body">
              处在标识解析体系的核心枢纽位置，是中国范围内最上层的标识服务节点
            </p>
          </div>
          <span className="a3-hub-glyph" aria-hidden>
            <span className="a3-ring a3-ring-outer" />
            <span className="a3-ring a3-ring-middle" />
            <span className="a3-ring a3-ring-inner" />
            <span className="a3-glyph-core" />
          </span>
        </section>

        <p className="a3-ask" aria-hidden={duty}>
          它做什么？
        </p>

        <section className="a3-duty card" aria-hidden={!duty}>
          <div className="a3-duty-row">
            <p className="a3-duty-peer">对接根节点运行机构</p>
            <p className="a3-duty-body">
              面向整个体系提供全球标识解析服务
            </p>
            <p className="a3-duty-note">
              这不意味着每次查询都能得到统一结果
            </p>
          </div>
          <div className="a3-duty-row a3-duty-row-two">
            <p className="a3-duty-peer">对接标识注册管理机构</p>
            <p className="a3-duty-body">
              为异构标识的统一解析和注册信息真实性校验提供基础
            </p>
          </div>
        </section>

        <section className="a3-cap card" aria-hidden={!capability}>
          <p className="a3-cap-label">体系层面的管理能力</p>
          <p className="a3-cap-body">
            全国性的融合性顶级标识服务
            <span className="a3-cap-dot" aria-hidden />
            标识备案、核验
          </p>
        </section>
      </div>

      <div className="a3-takeaway" aria-hidden={!boundary}>
        <p className="a3-takeaway-lead">
          这是体系层面的可信和统一管理能力
        </p>
        <p className="a3-takeaway-line">
          <span className="a3-not">不等于</span>
          企业内部系统里保存的一条设备记录
        </p>
        <p className="a3-takeaway-line">
          <span className="a3-not">不等于</span>
          某个具体的网站或软件界面
        </p>
        <p className="a3-takeaway-close">
          理解顶级节点，要在体系层的那个位置上理解，而不是在某个具体产品上去找它
        </p>
      </div>
    </div>
  );
}
