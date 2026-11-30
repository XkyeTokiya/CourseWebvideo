import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004Chapter.css";

const states = ["elements-established", "path-ordered"] as const;

const ELEMENTS = [
  { id: "identity", scene: "标识编码", role: "身份", question: "是谁" },
  { id: "resolution", scene: "解析记录", role: "寻址", question: "到哪里找" },
  { id: "object", scene: "对象数据", role: "描述", question: "是什么" },
] as const;

const ORDER = ["先有身份", "才谈得上寻址", "才可能取得描述对象的信息"] as const;

export default function A004Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const ordered = state === "path-ordered";

  return (
    <div className="a4-scene scene-pad" data-state={state}>
      <header className="a4-head">
        <h1 className="a4-title">
          可识别数字对象的<em>三个要素</em>
        </h1>
      </header>

      <p className="a4-statement">
        <span className="a4-statement-no">不是把字段堆在一起：</span>
        <span>由三个相互配合的要素构成——</span>
        <strong>标识编码、解析记录、对象数据</strong>
      </p>

      <div className="a4-main">
        <div className="a4-bands">
          {ELEMENTS.map((el, index) => (
            <section
              key={el.id}
              className="a4-band"
              style={{ "--a4-i": index } as CSSProperties}
            >
              <span className="a4-band-no" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="a4-band-main">
                <p className="a4-band-scene">{el.scene}</p>
                <p className="a4-band-role">{el.role}</p>
              </div>
              <p className="a4-band-q">{el.question}</p>
            </section>
          ))}
        </div>

        <aside className={`a4-note${ordered ? " is-on" : ""}`}>
          <p className="a4-note-tag">理解路径</p>
          <div className="a4-note-flow">
            {ORDER.map((phrase, index) => (
              <p
                key={phrase}
                className="a4-note-phrase"
                style={{ "--a4-i": index } as CSSProperties}
              >
                {phrase}
              </p>
            ))}
          </div>
          <p className="a4-note-foot">三者相互配合，构成一个可识别数字对象</p>
        </aside>
      </div>
    </div>
  );
}
