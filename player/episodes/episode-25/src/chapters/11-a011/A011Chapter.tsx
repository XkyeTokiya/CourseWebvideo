import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A011Chapter.css";

const states = [
  "chain-assembled",
  "examples-contrasted",
  "shared-description-concluded",
] as const;

const LINKS = [
  { id: "identity", tag: "身份", text: "指向对象" },
  { id: "address", tag: "寻址", text: "帮助找到它" },
  { id: "describe", tag: "描述", text: "用属性和事件说清它" },
] as const;

export default function A011Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);
  const examples = shown >= 1;
  const concluded = shown >= 2;

  return (
    <div className="a11-scene scene-pad" data-state={state}>
      <header className="a11-head">
        <h1 className="a11-title">
          一条链上的<em>完整描述</em>
        </h1>
        <div className="rule a11-head-rule" />
      </header>

      <div className="a11-main">
        <section className="a11-anchor">
          <p className="a11-anchor-tag">串起来看</p>
          <p className="a11-anchor-line">
            一个可识别数字对象
            <br />
            要同时回答<strong>三件事</strong>
          </p>
          <span className="a11-anchor-rule" aria-hidden="true" />
        </section>

        <div className="a11-links">
          {LINKS.map((link, index) => (
            <article
              key={link.id}
              className="a11-link"
              style={{ "--a11-i": index } as CSSProperties}
            >
              <span className="a11-link-node" aria-hidden="true" />
              <span className="a11-link-tag">{link.tag}</span>
              <span className="a11-link-text">{link.text}</span>
            </article>
          ))}
          <p className="a11-links-note">
            身份负责“是谁”，寻址负责“在哪里”，对象描述负责“是什么样、发生过什么”
          </p>
        </div>
      </div>

      <section className={`a11-examples${examples ? " is-on" : ""}`}>
        <p className="a11-ex-tag">例证</p>
        <p className="a11-ex-line">
          <span className="a11-ex-subject">编码</span>不能代替
          <span className="a11-ex-target">排量</span>这样的属性
        </p>
        <p className="a11-ex-line">
          仅凭<span className="a11-ex-subject">网络位置</span>，也不知道发动机
          <span className="a11-ex-target">经历过哪些变化</span>
        </p>
      </section>

      <footer className={`a11-conclusion${concluded ? " is-on" : ""}`}>
        <span className="a11-conclusion-mark" aria-hidden="true" />
        三者互相配合，形成可以共享的对象描述，而不是彼此孤立的字段
      </footer>
    </div>
  );
}
