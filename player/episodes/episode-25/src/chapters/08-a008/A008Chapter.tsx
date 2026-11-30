import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008Chapter.css";

const states = [
  "event-defined",
  "object-event-placed",
  "multi-object-events-placed",
  "transaction-event-placed",
  "duties-divided",
  "picture-judged",
] as const;

const EVENTS = [
  { id: "object", tag: "对象事件", body: "对象事件：单个对象自身的状态变化", span: 1 },
  { id: "multi", tag: "聚合 / 转化事件", body: "两个或以上对象之间的变化，例如打包、装配或操作", span: 2 },
  { id: "trade", tag: "交易事件", body: "交易事件：关联流通环节和商业表单的信息", span: 1 },
] as const;

export default function A008Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);
  const division = shown >= 4;
  const judged = shown >= 5;

  return (
    <div className="a8-scene scene-pad" data-state={state}>
      <header className="a8-head">
        <h1 className="a8-title">
          对象数据之二：<em>事件数据</em>
        </h1>
        <div className="rule a8-head-rule" />
      </header>

      <section className="a8-def">
        <p className="a8-def-line">
          事件数据描述对象的行为、操作，以及生产、流通和使用中的变化
        </p>
      </section>

      <div className="a8-track">
        <span className="a8-track-rail" aria-hidden="true" />
        {EVENTS.map((event, index) => (
          <article
            key={event.id}
            className={`a8-node${shown >= index + 1 ? " is-on" : ""}`}
            style={{ "--a8-i": index, "--a8-span": event.span } as CSSProperties}
          >
            <span className="a8-node-dot" aria-hidden="true" />
            <p className="a8-node-tag">{event.tag}</p>
            <p className="a8-node-body">{event.body}</p>
          </article>
        ))}
        <span className={`a8-track-tail${shown >= 3 ? " is-on" : ""}`} aria-hidden="true" />
      </div>

      <div className={`a8-division${division ? " is-on" : ""}`}>
        <div className="a8-side a8-side-attr">
          <p className="a8-side-tag">属性</p>
          <p className="a8-side-line">对象有什么特征、属于谁、在哪里</p>
        </div>
        <span className="a8-division-link" aria-hidden="true" />
        <div className="a8-side a8-side-event">
          <p className="a8-side-tag">事件</p>
          <p className="a8-side-line">对象本身或对象之间发生了什么</p>
        </div>
      </div>

      <footer className={`a8-judge${judged ? " is-on" : ""}`}>
        <span className="a8-judge-mark" aria-hidden="true" />
        两类数据合在一起构成可理解的对象画像，模型不只是一张静态属性表
      </footer>
    </div>
  );
}
