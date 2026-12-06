import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010.css";
import m003 from "./assets/M003.png";

const states = [
  "checklist-framed",
  "four-checks-listed",
  "difference-not-ranking",
  "criteria-grounded",
] as const;
type A010State = (typeof states)[number];

const CHECKS = [
  { no: "01", tag: "资源", ask: "能否提供并持续维护自有资源" },
  { no: "02", tag: "扩展", ask: "未来业务是否需要弹性扩展" },
  { no: "03", tag: "承载", ask: "谁来承载标识解析数据和服务" },
  { no: "04", tag: "承接", ask: "能否完成申请、配置或配合审核" },
] as const;

export default function A010({ step }: ChapterStepProps) {
  const state: A010State = states[step] ?? states[states.length - 1]!;
  const listed = step >= 1;
  const verdict = step >= 2;
  const grounded = step >= 3;

  return (
    <div
      className={`fch-scene scene-pad${listed ? " is-listed" : ""}${verdict ? " is-verdict" : ""}${grounded ? " is-grounded" : ""}`}
      data-state={state}
    >
      <header className="fch-head">
        <p className="fch-kicker">
          <span className="fch-kicker-mark" aria-hidden />
          四个核对问题
        </p>
        <h1 className="fch-title">四问核对，不给出唯一答案</h1>
      </header>

      <div className="fch-body">
        <div className="fch-left">
          <figure className="fch-media">
            <div className="fch-media-frame card">
              <img
                src={m003}
                alt="运维台前，一名作业者对照清单核对资源与责任"
              />
              <span className="fch-media-tag">核对现场</span>
            </div>
            <figcaption className="fch-media-caption">
              <span className="fch-media-line" aria-hidden />
              先核对，再决定
            </figcaption>
          </figure>

          <div className="fch-question">
            <p className="fch-question-tag">中心问题</p>
            <p className="fch-question-text">那到底怎么选？</p>
            <p className="fch-question-note">
              模式选择不能脱离场景，自动得出唯一答案
            </p>
          </div>
        </div>

        <section className="fch-rail" aria-label="四个核对问题">
          <header className="fch-rail-head">
            <span className="fch-rail-title">读图顺序</span>
            <span className="fch-rail-arrow" aria-hidden>
              01 → 04
            </span>
            <span className="fch-rail-note">四问并列，不分先后</span>
          </header>

          <span className="fch-spine" aria-hidden />

          <ol className="fch-checks">
            {CHECKS.map((check, i) => (
              <li
                className="fch-check"
                data-check={check.no}
                key={check.no}
                style={{ "--fch-i": String(i) } as CSSProperties}
              >
                <span className="fch-check-no hero-num">{check.no}</span>
                <span className="fch-check-tag">{check.tag}</span>
                <p className="fch-check-ask">{check.ask}</p>
                <span className="fch-check-ghost" aria-hidden>
                  <b>{check.no}</b>
                  <em>待展开</em>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="fch-verdict" aria-hidden={!verdict}>
        <div className="fch-verdict-row">
          <span className="fch-verdict-tag">结论</span>
          <p className="fch-verdict-line">
            四问用来读懂差异；实质差别在
            <strong>资源、承载与管理责任</strong>，不是优劣排名
          </p>
        </div>
        <p className="fch-ground" aria-hidden={!grounded}>
          <span className="fch-ground-tag">比较起点</span>
          企业真实拿得出的资源，担得起的责任
        </p>
      </section>
    </div>
  );
}
