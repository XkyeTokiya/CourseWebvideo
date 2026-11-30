import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ResponsibilityCards.css";

const states = [
  "hosting-takes-over",
  "accountability-retained",
  "self-build-owns-data",
  "pointer-explained",
  "direction-only-bounded",
] as const;
type ResponseState = (typeof states)[number];

export default function ResponsibilityCards({ step }: ChapterStepProps) {
  const state: ResponseState = states[step] ?? states[states.length - 1]!;
  const split = step >= 1;
  const selfBuilt = step >= 2;
  const pointed = step >= 3;
  const bounded = step >= 4;

  return (
    <div
      className={`sh-scene scene-pad${split ? " is-split" : ""}${
        selfBuilt ? " is-selfbuilt" : ""
      }${pointed ? " is-pointer" : ""}${bounded ? " is-bounded" : ""}`}
    >
      <header className="sh-head">
        <h1 className="sh-title">托管与自建：数据谁管</h1>
        <p className="sh-lead">两条路径的共同起点是先拿到前缀，差别在于数据管理责任落在哪里</p>
      </header>

      <div className="sh-cards">
        <article className="sh-card card is-host">
          <span className="sh-kicker">托管</span>
          <h2 className="sh-card-title">二级节点承接</h2>
          <p className="sh-desc">
            用自己的托管能力，承接企业的标识注册和相关数据管理
          </p>

          <div className="sh-flow" aria-hidden="true">
            <span>企业的标识注册</span>
            <i>→</i>
            <span>二级节点托管能力</span>
          </div>

          <div className="sh-split">
            <div className="sh-split-row">
              <span className="sh-split-label">数据管理</span>
              <span className="sh-split-value">二级节点的托管能力</span>
            </div>
            <div className="sh-split-row">
              <span className="sh-split-label">责任主体</span>
              <span className="sh-split-value is-strong">仍然是企业</span>
            </div>
            <p className="sh-split-note">数据有人接手管理，责任人还是企业自己</p>
          </div>
        </article>

        <article className="sh-card card is-self">
          <span className="sh-kicker">自建</span>
          <h2 className="sh-card-title">企业自己建设节点</h2>

          <div className="sh-body">
            <p className="sh-desc">上级 SNMS 不管理企业标识数据</p>
            <div className="sh-duties">
              <span className="sh-duties-label">上级 SNMS 的职责</span>
              <span className="sh-duty">前缀分配</span>
              <span className="sh-duty">指向配置</span>
            </div>
            <p className="sh-selfnote">企业标识数据由企业自己的节点来管理</p>
          </div>
        </article>
      </div>

      <div className="sh-pointer card">
        <div className="sh-pointer-main">
          <span className="sh-pointer-kicker">指向配置</span>
          <p className="sh-pointer-text">
            告诉上级体系：下次查找这家企业的数据，该到哪里接着找
          </p>
        </div>
        <p className="sh-pointer-note">
          不等于上级系统接管企业的数据，它只是指了一个方向
        </p>
      </div>
    </div>
  );
}
