import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010.css";

const states = ["framework-scoped", "duty-question-answered"] as const;

const FRAME_PARTS = [
  { no: "01", name: "注册" },
  { no: "02", name: "解析" },
  { no: "03", name: "业务管理" },
  { no: "04", name: "数据管理" },
  { no: "05", name: "运行监测" },
] as const;

const NEGATIONS = ["某个统一的产品界面", "某一版产品", "一张固定的企业功能清单"] as const;

export default function A010Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const answered = state === "duty-question-answered";

  return (
    <div className={`a10-scene scene-pad${answered ? " is-answered" : ""}`}>
      <header className="a10-head">
        <p className="a10-kicker">边界 · 框架不等于清单</p>
        <h1 className="a10-title">功能框架不等于产品清单</h1>
      </header>

      <div className="a10-body">
        <section className="a10-left" aria-label="五项功能构成的功能框架">
          <div className="a10-left-head">
            <span className="a10-left-tag">是</span>
            <h2 className="a10-left-title">五项功能构成功能框架</h2>
          </div>

          <div className="a10-frame">
            <span className="a10-frame-edge" aria-hidden />
            {FRAME_PARTS.map((part, i) => (
              <div
                key={part.no}
                className="a10-part"
                style={{ "--a10-i": String(i) } as CSSProperties}
              >
                <span className="a10-part-no hero-num">{part.no}</span>
                <span className="a10-part-name">{part.name}</span>
              </div>
            ))}
          </div>

          <p className="a10-left-foot">五段职责咬合起来，才成框架</p>
        </section>

        <div className="a10-seam" aria-hidden>
          <span className="a10-seam-line" />
          <span className="a10-seam-badge">但要划清</span>
          <span className="a10-seam-line" />
        </div>

        <section className="a10-right" aria-label="框架不等于哪些产品形态">
          <div className="a10-right-head">
            <span className="a10-right-tag">不等于</span>
            <h2 className="a10-right-title">产品形态</h2>
          </div>

          <div className="a10-negations">
            {NEGATIONS.map((item, i) => (
              <article
                key={item}
                className="a10-neg"
                style={{ "--a10-i": String(i) } as CSSProperties}
              >
                <span className="a10-neg-mark" aria-hidden>
                  <i />
                  <i />
                </span>
                <p className="a10-neg-text">{item}</p>
              </article>
            ))}
          </div>

          <p className="a10-right-foot">框架说的是职责，不是形态</p>
        </section>
      </div>

      <section className="a10-thesis" aria-label="这一集回答的问题">
        <span className="a10-thesis-kicker">这一集回答</span>
        <p className="a10-thesis-text">
          企业节点要承担<span className="a10-thesis-em">哪些职责</span>
        </p>
        <span className="a10-thesis-slot" aria-hidden />
      </section>
    </div>
  );
}
