import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001Chapter.css";

const states = ["meeting-anchored", "two-decisions-named", "mixing-risk-noted"] as const;

const debates = ["系统", "设备", "数据"] as const;

const decisions = [
  {
    no: "01",
    tag: "第一件事",
    title: "谁牵头去建",
    note: "这个节点由谁牵头去建",
  },
  {
    no: "02",
    tag: "第二件事",
    title: "谁出资源建起来",
    note: "由谁出资源把它建起来、跑起来",
  },
] as const;

export default function A001Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const meeting = state === "meeting-anchored";
  const risk = state === "mixing-risk-noted";

  return (
    <div className="a1-scene scene-pad" data-state={state}>
      <header className="a1-anchor">
        <span className="a1-anchor-mark dot-accent" aria-hidden />
        <span className="a1-anchor-title">行业第一次开会</span>
        <span className="a1-anchor-rule" aria-hidden />
      </header>

      <div className="a1-main">
        <figure className="a1-media">
          <div className="a1-photo-frame">
            <img className="a1-photo" src={m001} alt="行业会议场景占位图" />
            <span className="a1-photo-flag">占位图</span>
          </div>
          <figcaption className="a1-media-cap">
            会议场景 · M001 占位图 · 原图待提供
          </figcaption>
        </figure>

        <section className="a1-right">
          <div className="a1-title">
            <div className={`a1-title-block a1-title-question${meeting ? " is-on" : ""}`}>
              <p className="a1-kicker">会上的第一反应</p>
              <h2 className="a1-hq">
                第一次开会，
                <br />
                先争什么？
              </h2>
            </div>
            <div className={`a1-title-block a1-title-judgment${meeting ? "" : " is-on"}`}>
              <p className="a1-kicker">真正该先定的是</p>
              <h2 className="a1-hj">先拍板的两件事</h2>
            </div>
          </div>

          <div className="a1-content">
            <div className={`a1-debate${meeting ? " is-on" : ""}`} aria-hidden={!meeting}>
              <ol className="a1-notes">
                {debates.map((item, index) => (
                  <li
                    key={item}
                    className="a1-note card"
                    style={{ "--a1-i": String(index) } as CSSProperties}
                  >
                    <span className="a1-note-no">{`0${index + 1}`}</span>
                    <span className="a1-note-word">{item}</span>
                  </li>
                ))}
              </ol>
              <p className="a1-debate-cap">会上最先冒出来的三个话头</p>
            </div>

            <div className={`a1-decisions${meeting ? "" : " is-on"}`} aria-hidden={meeting}>
              <p className="a1-rail">
                <span className="a1-rail-tag">会上争过</span>
                <span>系统 · 设备 · 数据</span>
              </p>
              <div className="a1-cards">
                {decisions.map((item, index) => (
                  <article
                    key={item.no}
                    className="a1-card card"
                    style={{ "--a1-i": String(index) } as CSSProperties}
                  >
                    <div className="a1-card-top">
                      <span className="a1-card-no hero-num">{item.no}</span>
                      <span className="a1-card-tag">{item.tag}</span>
                    </div>
                    <h3 className="a1-card-title">{item.title}</h3>
                    <p className="a1-card-note">{item.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className={`a1-risk-slot${risk ? " is-on" : ""}`} aria-hidden={!risk}>
        <div className="a1-risk">
          <p className="a1-risk-label">不先理清楚</p>
          <p className="a1-risk-text">
            技术方案容易把<em>责任边界</em>和<em>部署方式</em>搅成一团
          </p>
          <svg className="a1-tangle" viewBox="0 0 232 78" aria-hidden>
            <path
              className="a1-strand a1-strand-a"
              d="M2 22 C 40 22, 56 58, 88 42 S 120 18, 148 40 C 166 54, 184 58, 202 44 S 222 32, 230 28"
            />
            <path
              className="a1-strand a1-strand-b"
              d="M2 56 C 40 56, 56 20, 88 36 S 120 60, 148 38 C 166 24, 184 20, 202 34 S 222 46, 230 50"
            />
          </svg>
        </div>
        <p className="a1-promise">
          <span className="a1-promise-rule" aria-hidden />
          这一期，就把这两件事讲明白。
        </p>
      </div>
    </div>
  );
}
