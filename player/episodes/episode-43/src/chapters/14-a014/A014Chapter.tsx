import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m005 from "./assets/M005.png";
import "./A014Chapter.css";

const states = [
  "meeting-recap",
  "construction-answer",
  "deployment-answer",
  "responsibility-retained",
] as const;

type SceneState = (typeof states)[number];

const viewByState: Record<
  SceneState,
  {
    buildAnswer: boolean;
    deployAnswer: boolean;
    delegatePath: boolean;
    finalJudge: boolean;
  }
> = {
  "meeting-recap": {
    buildAnswer: false,
    deployAnswer: false,
    delegatePath: false,
    finalJudge: false,
  },
  "construction-answer": {
    buildAnswer: true,
    deployAnswer: false,
    delegatePath: false,
    finalJudge: false,
  },
  "deployment-answer": {
    buildAnswer: true,
    deployAnswer: true,
    delegatePath: false,
    finalJudge: false,
  },
  "responsibility-retained": {
    buildAnswer: true,
    deployAnswer: true,
    delegatePath: true,
    finalJudge: true,
  },
};

const SELF_CHECKS = [
  "资源自己组织得起来",
  "控制得住",
  "撑得下去",
] as const;

function FlowArrow() {
  return (
    <svg className="a14-arrow" viewBox="0 0 46 20" aria-hidden>
      <path className="a14-arrow-line" pathLength="100" d="M2 10 H34" />
      <path className="a14-arrow-head" pathLength="100" d="M28 2 L42 10 L28 18" />
    </svg>
  );
}

export default function A014Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const view = viewByState[state];

  return (
    <div className="a14-scene scene-pad" data-state={state}>
      <header className="a14-head">
        <p className="a14-kicker">总结 · 回到开场</p>
        <h2 className="a14-title">回到开场：两件事各有答案</h2>
      </header>

      <div className="a14-main">
        <div className="a14-left">
          <figure className="a14-media">
            <div className="a14-photo-frame">
              <img
                className="a14-photo"
                src={m005}
                alt="回扣开场会议的教学情境占位图"
              />
            </div>
            <figcaption className="a14-media-cap">
              回扣开场会议情境 · M005
            </figcaption>
          </figure>

          <section className="a14-recap">
            <p className="a14-recap-tag">开场最先拍板的两件事</p>
            <div className="a14-recap-grid">
              <div className="a14-recap-item">
                <span className="a14-recap-no hero-num">01</span>
                <p className="a14-recap-text">谁牵头建设</p>
              </div>
              <span className="a14-recap-div" aria-hidden />
              <div className="a14-recap-item">
                <span className="a14-recap-no hero-num">02</span>
                <p className="a14-recap-text">谁来支撑运行</p>
              </div>
            </div>
          </section>
        </div>

        <div className="a14-rail">
          <span className="a14-rail-spine" aria-hidden />

          <section
            className={`a14-answer a14-answer-build${view.buildAnswer ? " is-on" : ""}`}
          >
            <span className="a14-answer-node" aria-hidden />

            <div className="a14-ghost" aria-hidden={view.buildAnswer}>
              <span className="a14-ghost-line a14-ghost-line-a" />
              <span className="a14-ghost-line a14-ghost-line-b" />
            </div>

            <div className="a14-answer-body" aria-hidden={!view.buildAnswer}>
              <header className="a14-answer-head">
                <span className="a14-answer-index hero-num">01</span>
                <h3 className="a14-answer-title">建设模式</h3>
                <span className="a14-answer-tag">前一半答案</span>
              </header>

              <div className="a14-answer-rows">
                <div
                  className="a14-row a14-row-anim"
                  style={{ "--a14-i": "0" } as CSSProperties}
                >
                  <span className="a14-cond">有龙头</span>
                  <FlowArrow />
                  <p className="a14-result">单企业牵头</p>
                </div>

                <div
                  className="a14-row a14-row-anim"
                  style={{ "--a14-i": "1" } as CSSProperties}
                >
                  <span className="a14-cond">行业分散、缺龙头</span>
                  <FlowArrow />
                  <div className="a14-result-stack">
                    <p className="a14-result">多企业协作共建</p>
                    <p className="a14-result-note">
                      由行业协会这类有公信力的第三方来组织
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            className={`a14-answer a14-answer-deploy${view.deployAnswer ? " is-on" : ""}`}
          >
            <span className="a14-answer-node" aria-hidden />

            <div className="a14-ghost" aria-hidden={view.deployAnswer}>
              <span className="a14-ghost-line a14-ghost-line-a" />
              <span className="a14-ghost-line a14-ghost-line-b" />
            </div>

            <div className="a14-answer-body" aria-hidden={!view.deployAnswer}>
              <header className="a14-answer-head">
                <span className="a14-answer-index hero-num">02</span>
                <h3 className="a14-answer-title">部署模式</h3>
                <span className="a14-answer-tag">后一半答案</span>
              </header>

              <div className="a14-answer-rows">
                <div
                  className="a14-row a14-row-anim a14-self-row"
                  style={{ "--a14-i": "0" } as CSSProperties}
                >
                  <div className="a14-checks">
                    {SELF_CHECKS.map((item, index) => (
                      <span
                        key={item}
                        className="a14-check"
                        style={{ "--a14-ci": String(index) } as CSSProperties}
                      >
                        <i aria-hidden />
                        {item}
                      </span>
                    ))}
                  </div>
                  <FlowArrow />
                  <div className="a14-result-stack">
                    <p className="a14-result">自建</p>
                    <p className="a14-result-note">租云资源也算自建</p>
                  </div>
                </div>

                <div
                  className={`a14-row a14-delegate-row${view.delegatePath ? " is-on" : ""}`}
                  aria-hidden={!view.delegatePath}
                >
                  <span className="a14-cond">想交给专业机构</span>
                  <FlowArrow />
                  <p className="a14-result a14-result-long">
                    委托国家顶级节点运行机构部署
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className={`a14-final${view.finalJudge ? " is-on" : ""}`}>
        <div className="a14-final-ghost" aria-hidden={view.finalJudge}>
          <span className="a14-final-ghost-line" />
        </div>

        <div className="a14-final-body" aria-hidden={!view.finalJudge}>
          <svg className="a14-return" viewBox="0 0 70 46" aria-hidden>
            <path
              className="a14-return-path"
              pathLength="100"
              d="M54 38 V 24 C 54 12 44 6 34 6 C 24 6 16 12 16 24 V 30"
            />
            <path className="a14-return-head" pathLength="100" d="M10 26 L16 36 L22 26" />
          </svg>
          <span className="a14-final-tag">最终判断</span>
          <p className="a14-final-text">
            分工出去了，责任还在<em>责任主体</em>身上
          </p>
        </div>
      </div>
    </div>
  );
}
