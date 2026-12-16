import { Fragment, type CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A012Chapter.css";

const states = ["dragon-clear-path", "no-dragon-path"] as const;

type SceneState = (typeof states)[number];

type PathStep = {
  no: string;
  tag: string;
  options: readonly string[];
  plain?: string;
};

const viewByState: Record<
  SceneState,
  { leftPath: boolean; rightPath: boolean; converged: boolean }
> = {
  "dragon-clear-path": { leftPath: true, rightPath: false, converged: false },
  "no-dragon-path": { leftPath: true, rightPath: true, converged: true },
};

const LEFT_STEPS: readonly PathStep[] = [
  {
    no: "01",
    tag: "第一次选择 · 建设模式",
    options: ["单企业牵头", "多企业协作共建"],
  },
  {
    no: "02",
    tag: "第二次选择 · 部署模式",
    options: ["自建", "委托"],
  },
];

const RIGHT_STEPS: readonly PathStep[] = [
  {
    no: "01",
    tag: "先处理协同与责任安排",
    options: ["联合体", "公信力第三方"],
  },
  {
    no: "02",
    tag: "第二步",
    options: [],
    plain: "再比较部署方式",
  },
];

function StepArrow() {
  return (
    <svg className="a12-step-arrow" viewBox="0 0 28 36" aria-hidden>
      <path className="a12-step-line" pathLength="100" d="M14 2 V26" />
      <path className="a12-step-head" pathLength="100" d="M5 20 L14 32 L23 20" />
    </svg>
  );
}

function PathContent({
  conditionTag,
  conditionTitle,
  steps,
}: {
  conditionTag: string;
  conditionTitle: string;
  steps: readonly PathStep[];
}) {
  return (
    <div className="a12-path-inner">
      <div className="a12-path-head">
        <span className="a12-cond-tag">{conditionTag}</span>
        <h3 className="a12-cond-title">{conditionTitle}</h3>
      </div>

      <div className="a12-steps">
        {steps.map((item, index) => (
          <Fragment key={item.no}>
            {index > 0 && <StepArrow />}
            <div
              className="a12-step"
              style={{ "--a12-i": String(index) } as CSSProperties}
            >
              <span className="a12-step-no hero-num">{item.no}</span>
              <div className="a12-step-body">
                <span className="a12-step-tag">{item.tag}</span>
                {item.plain ? (
                  <p className="a12-step-plain">{item.plain}</p>
                ) : (
                  <div className="a12-opts">
                    {item.options.map((option, optionIndex) => (
                      <Fragment key={option}>
                        {optionIndex > 0 && (
                          <span className="a12-or" aria-hidden>
                            或
                          </span>
                        )}
                        <span className="a12-opt">{option}</span>
                      </Fragment>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export default function A012Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const view = viewByState[state];

  return (
    <div className="a12-scene scene-pad" data-state={state}>
      <header className="a12-head">
        <p className="a12-kicker">四个判断问题 · 怎么组合</p>
        <h2 className="a12-title">组合顺序：先定责任主体，再谈资源部署</h2>
      </header>

      <div className="a12-arena">
        <div className="a12-branch" aria-hidden>
          <span className="a12-branch-label">实际组合</span>
          <svg className="a12-branch-svg" viewBox="0 0 1700 64">
            <path
              className={`a12-branch-line${view.leftPath ? " is-on" : ""}`}
              pathLength="100"
              d="M850 34 C 740 34 548 36 405 62"
            />
            <path
              className={`a12-branch-line${view.rightPath ? " is-on" : ""}`}
              pathLength="100"
              d="M850 34 C 960 34 1152 36 1295 62"
            />
            <rect className="a12-branch-hub" x="841" y="25" width="18" height="18" />
          </svg>
        </div>

        <section
          className={`a12-path a12-path-left${view.leftPath ? " is-on" : ""}`}
        >
          <div className="a12-path-wrap" aria-hidden={!view.leftPath}>
            <PathContent
              conditionTag="组织条件 · 路径一"
              conditionTitle="龙头明确"
              steps={LEFT_STEPS}
            />
          </div>
        </section>

        <section
          className={`a12-path a12-path-right${view.rightPath ? " is-on" : ""}`}
        >
          <div className="a12-ghost" aria-hidden={view.rightPath}>
            <span className="a12-ghost-head" />
            <span className="a12-ghost-rail">
              <i className="a12-ghost-node a12-ghost-node-a" />
              <i className="a12-ghost-node a12-ghost-node-b" />
            </span>
          </div>
          <div className="a12-path-wrap" aria-hidden={!view.rightPath}>
            <PathContent
              conditionTag="组织条件 · 路径二"
              conditionTitle="缺龙头"
              steps={RIGHT_STEPS}
            />
          </div>
        </section>
      </div>

      <div className={`a12-converge${view.converged ? " is-on" : ""}`} aria-hidden>
        <svg viewBox="0 0 1700 48">
          <path
            className="a12-conv-line"
            pathLength="100"
            d="M405 0 C 405 26 660 24 844 38"
          />
          <path
            className="a12-conv-line"
            pathLength="100"
            d="M1295 0 C 1295 26 1040 24 856 38"
          />
          <path className="a12-conv-head" pathLength="100" d="M838 28 L850 43 L862 28" />
        </svg>
      </div>

      <div className={`a12-pivot${view.converged ? " is-on" : ""}`}>
        <div className="a12-pivot-ghost" aria-hidden={view.converged}>
          <span className="a12-pivot-ghost-line" />
        </div>

        <div className="a12-pivot-body" aria-hidden={!view.converged}>
          <span className="a12-pivot-tag">统一顺序</span>
          <p className="a12-pivot-lead">先把责任主体落下来</p>
          <svg className="a12-pivot-arrow" viewBox="0 0 84 24" aria-hidden>
            <path className="a12-pivot-line" pathLength="100" d="M2 12 H64" />
            <path className="a12-pivot-head" pathLength="100" d="M50 3 L76 12 L50 21" />
          </svg>
          <p className="a12-pivot-verdict">再谈资源部署</p>
        </div>
      </div>
    </div>
  );
}
