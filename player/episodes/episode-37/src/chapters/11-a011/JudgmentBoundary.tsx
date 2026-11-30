import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./JudgmentBoundary.css";

const stateByStep = [
  "test-question-posed",
  "outcomes-separated",
  "boundaries-listed",
] as const;

const OUTCOMES = [
  {
    key: "yes",
    label: "能",
    verdict: "符合主动能力",
    note: "在没有外部读写设备触发时，也能主动发起通信请求。",
  },
  {
    key: "no",
    label: "不能",
    verdict: "仍属需要外部触发的被动读取",
    note: "连接动作依然依赖外部读取。",
  },
] as const;

const BOUNDARIES = [
  {
    no: "01",
    name: "UICC 的边界",
    line: "UICC 不是通信模组，也不是完整终端。",
    tone: "normal",
  },
  {
    no: "02",
    name: "注册状态",
    line: "主动能力不等于已完成标识注册。",
    tone: "warning",
  },
  {
    no: "03",
    name: "安全材料",
    line: "安全区域承载必要的安全材料，不推导密码算法、密钥长度、安全等级。",
    tone: "normal",
  },
] as const;

export default function JudgmentBoundary({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`jb-scene scene-pad is-${state}`}>
      <header className="jb-header">
        <p className="jb-kicker">判别与边界</p>
        <h1 className="jb-title">怎么判断，守住什么</h1>
      </header>

      <div className="jb-flow">
        <section className="jb-question">
          <span className="jb-question-mark" aria-hidden="true">
            ?
          </span>
          <div className="jb-question-body">
            <p className="jb-question-label">先问一个问题</p>
            <p className="jb-question-text">
              判别问题：无外部读写设备触发时，载体或其应用能否按设计主动发起通信请求？
            </p>
          </div>
        </section>

        <div className="jb-branch">
          <div className="jb-branch-rail" aria-hidden="true">
            <span className="jb-branch-stem" />
            <span className="jb-branch-arm is-left" />
            <span className="jb-branch-arm is-right" />
          </div>

          <div className="jb-outcomes">
            {OUTCOMES.map((item, index) => (
              <article
                key={item.key}
                className={`jb-outcome is-${item.key}`}
                style={{ "--jb-i": String(index) } as CSSProperties}
              >
                <span className="jb-outcome-label">{item.label}</span>
                <p className="jb-outcome-verdict">{item.verdict}</p>
                <p className="jb-outcome-note">{item.note}</p>
              </article>
            ))}
            <p className="jb-branch-note">判断只为确认场景需要哪种连接方式，不分优劣。</p>
          </div>
        </div>

        <section className="jb-boundaries">
          {BOUNDARIES.map((item, index) => (
            <article
              key={item.no}
              className={`jb-boundary is-${item.tone}`}
              style={{ "--jb-i": String(index) } as CSSProperties}
            >
              <span className="jb-boundary-no hero-num">{item.no}</span>
              <p className="jb-boundary-name">{item.name}</p>
              <p className="jb-boundary-line">{item.line}</p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
