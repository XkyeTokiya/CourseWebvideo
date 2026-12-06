import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/m003.png";
import "./A009Chapter.css";

const states = ["bridge-recall", "four-systems-recap", "core-judgment"] as const;
type A9State = (typeof states)[number];

const stateByStep: A9State[] = [
  "bridge-recall",
  "four-systems-recap",
  "core-judgment",
];

export default function A009Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const idx = stateByStep.indexOf(state);

  return (
    <div className="a9-scene scene-pad" data-state={state}>
      <header className="a9-head">
        <h1 className="a9-title">本期总结：承上启下的平台</h1>
        <span className="a9-head-rule rule" aria-hidden />
      </header>

      <div className="a9-stage">
        <figure className="a9-figure">
          <img
            src={m003}
            alt="厂区通道上，两名人员在厂房立面旁交谈交接"
            draggable={false}
          />
          <figcaption className="a9-figure-tag">
            <span className="a9-tag-label">公共服务语境</span>
            <span className="a9-tag-note">M003 · 现场图</span>
          </figcaption>
        </figure>

        <ol className="a9-rail">
          <li className={`a9-seg${idx >= 0 ? " is-on" : ""}${idx > 0 ? " is-past" : ""}`}>
            <span className="a9-seg-idx">01</span>
            <div className="a9-seg-body">
              <p className="a9-seg-kicker">中间桥</p>
              <p className="a9-seg-text">
                在国家顶级节点与企业节点之间提供公共支撑。向上对接国家顶级节点；向下为企业节点分配前缀，提供注册、解析和数据服务。
              </p>
            </div>
          </li>

          <li className={`a9-seg${idx >= 1 ? " is-on" : ""}${idx > 1 ? " is-past" : ""}`}>
            <span className="a9-seg-idx">02</span>
            <div className="a9-seg-body">
              <p className="a9-seg-kicker">四个部分</p>
              <p className="a9-seg-text">
                管理体系、功能体系、应用体系和安全保障，共同组织规则、基础服务、应用支撑与安全运行。
              </p>
              <div className="a9-systems">
                <span>管理体系</span>
                <span>功能体系</span>
                <span>应用体系</span>
                <span>安全保障</span>
              </div>
            </div>
          </li>

          <li className={`a9-seg a9-seg-final${idx >= 2 ? " is-on" : ""}`}>
            <span className="a9-seg-idx">03</span>
            <div className="a9-seg-body">
              <p className="a9-seg-kicker">核心判断</p>
              <p className="a9-seg-text">
                它衔接的是服务责任和规范边界，而不是接管企业的全部业务系统，也不是集中收管所有数据。
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
