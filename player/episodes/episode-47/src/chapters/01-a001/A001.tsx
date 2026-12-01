import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A001.css";
import m001 from "./assets/m001.png";

const states = ["code-first-assumption", "questions-outweigh-code"] as const;

const QUESTIONS = [
  { key: "数据", text: "设备的相关数据存在哪儿，怎么查？", at: 2600 },
  { key: "业务", text: "业务系统用不用得上这个编码？", at: 5600 },
  { key: "记录", text: "注册、解析产生的记录，谁来管？", at: 8800 },
  { key: "运行", text: "节点今天是不是正常，出了问题有谁知道？", at: 12200 },
] as const;

const BATCH_TAGS = Array.from({ length: 12 }, (_, i) => i);

export default function A001Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const questioning = state === "questions-outweigh-code";

  return (
    <div className={`a1-scene scene-pad${questioning ? " is-questions" : ""}`}>
      <header className="a1-top">
        <h1 className="a1-title">
          有编码，<em>不等于</em>有可工作的节点
        </h1>
        <div className="a1-anchor">
          <span className="a1-anchor-badge">起点</span>
          <span className="a1-anchor-body">
            <span className="a1-anchor-main">企业接入</span>
            <span className="a1-anchor-sub">生产设备与产品</span>
          </span>
        </div>
      </header>

      <div className="a1-body">
        <figure className="a1-media">
          <div className="a1-photo">
            <img src={m001} alt="车间里成排设备与码放整齐的产品，远处是厂房高窗" />
          </div>
          <figcaption className="a1-media-cap">
            <span>M001 · 企业车间</span>
            <span>产线与厂房纵深</span>
          </figcaption>
        </figure>

        <section className="a1-panel" aria-label="从申请编码到四个未解问题">
          <div className="a1-premise">
            <span className="a1-premise-label">最先想到</span>
            <p className="a1-premise-text">申请一批标识编码</p>
          </div>

          <div className="a1-stage">
            <div className={`a1-batch${questioning ? " is-off" : ""}`} aria-hidden={questioning}>
              {BATCH_TAGS.map((i) => (
                <span
                  key={i}
                  className="a1-tag"
                  style={{ "--a1-i": String(i) } as CSSProperties}
                >
                  <i className="a1-tag-line" />
                  <i className="a1-tag-mark" />
                </span>
              ))}
            </div>

            <p className={`a1-assumption${questioning ? " is-off" : ""}`} aria-hidden={questioning}>
              好像编码到手，产品就算进了体系
            </p>

            <div className="a1-questions" aria-hidden={!questioning}>
              {QUESTIONS.map((item, i) => (
                <div
                  key={item.key}
                  className="a1-qrow"
                  style={{ "--a1-at": `${item.at}ms` } as CSSProperties}
                >
                  <span className="a1-qidx hero-num">Q{i + 1}</span>
                  <span className="a1-qbody">
                    <span className="a1-qkey">{item.key}</span>
                    <span className="a1-qtext">{item.text}</span>
                  </span>
                  <span className="a1-qmark" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className={`a1-verdict${questioning ? " is-on" : ""}`} aria-hidden={!questioning}>
        <span className="a1-verdict-mark">→</span>
        <p className="a1-verdict-text">
          一个编码，<em>回答不了</em>这些问题
        </p>
      </div>
    </div>
  );
}
