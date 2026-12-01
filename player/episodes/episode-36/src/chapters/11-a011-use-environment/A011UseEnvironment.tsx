import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m005 from "./assets/M005.png";
import "./A011UseEnvironment.css";

const STATES = ["issues-raised", "visibility-questioned", "answer-located"] as const;

export default function A011UseEnvironment({ step }: ChapterStepProps) {
  const state = STATES[step] ?? STATES[STATES.length - 1];
  const secondIn = state !== "issues-raised";
  const answerIn = state === "answer-located";

  return (
    <div className="a11-root scene-pad">
      <header className="a11-head">
        <h1 className="a11-title">设计判断，要回到使用环境</h1>
      </header>

      <div className="a11-body">
        <div className="a11-cards">
          <article className="a11-issue card">
            <p className="a11-q">标签会不会被挡住？</p>
            <p className="a11-q">会不会和操作面打架？</p>
          </article>

          <article className={`a11-issue card${secondIn ? " is-in" : ""}`}>
            <p className="a11-q">维护的时候，还看得见吗？</p>
          </article>
        </div>

        <figure className="a11-image card">
          <img
            className="a11-photo"
            src={m005}
            alt="车间设备机柜侧面的空白标签，标签上方被一束线缆和一块护板压住将近一半；右侧是带按钮与把手的操作面板"
          />
          <figcaption className="a11-ph">使用环境中的实际附着位置</figcaption>
        </figure>
      </div>

      <aside className={`a11-answer${answerIn ? " is-in" : ""}`}>
        <p className="a11-answer-line">
          答案不在标签本身——<strong>而在具体的对象和位置上。</strong>
        </p>
      </aside>
    </div>
  );
}
