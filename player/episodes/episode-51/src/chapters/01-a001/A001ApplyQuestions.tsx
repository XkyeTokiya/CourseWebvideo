import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001ApplyQuestions.css";

const states = [
  "subject-established",
  "three-questions-posed",
  "responsibility-lens-set",
] as const;

const QUESTIONS = [
  { id: "Q1", text: "该找谁申请？" },
  { id: "Q2", text: "要准备什么信息？" },
  { id: "Q3", text: "怎么才算办成？" },
] as const;

export default function A001ApplyQuestions({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const questionsOn = phase >= 1;
  const lensOn = phase >= 2;

  return (
    <div className={`pf-scene scene-pad pf-phase-${phase}`}>
      <header className="pf-head">
        <div className="pf-head-main">
          <p className="pf-kicker">企业前缀申请 · 开场</p>
          <h1 className="pf-title">
            申请前先问<em>三件事</em>
          </h1>
        </div>
        <p className="pf-head-note">一家制造企业的申请过程</p>
      </header>

      <div className="rule pf-head-rule" />

      <div className="pf-main">
        <div className="pf-left">
          <section className="pf-subject card" aria-label="申请主体说明">
            <div className="pf-subject-head">
              <span className="pf-subject-kicker">申请主体</span>
              <span className="pf-subject-serial">PREFIX</span>
            </div>
            <div className="pf-subject-row">
              <span className="pf-prefix">企业前缀</span>
              <svg className="pf-subject-arrow" viewBox="0 0 96 24" aria-hidden>
                <line className="pf-arrow-line" x1="2" y1="12" x2="72" y2="12" pathLength={100} />
                <path className="pf-arrow-head" d="M72 4 L92 12 L72 20 Z" />
              </svg>
              <span className="pf-entity">
                企业<em>申请主体</em>
              </span>
            </div>
            <p className="pf-subject-caption">企业前缀标识的，就是企业这个申请主体</p>
          </section>

          <figure className="pf-media card">
            <img
              className="pf-media-img"
              src={m001}
              alt="企业整理匿名资料的准备语境占位图，原始素材待提供"
            />
            <figcaption className="pf-media-caption">
              <span className="pf-media-badge">占位图 · 原图待提供</span>
              <span className="pf-media-note">企业整理匿名资料的准备语境</span>
            </figcaption>
          </figure>
        </div>

        <div className="pf-right">
          <div className="pf-q-head">
            <p className="pf-q-kicker">申请前要理清</p>
            <p className="pf-q-sub">三件事没理顺，后面就容易来回折腾</p>
          </div>
          <ol className={`pf-questions${questionsOn ? " is-on" : ""}`}>
            {QUESTIONS.map((question, i) => (
              <li
                key={question.id}
                className="pf-question"
                style={{ "--pf-i": String(i) } as CSSProperties}
              >
                <span className="pf-q-id hero-num">{question.id}</span>
                <span className="pf-q-text">{question.text}</span>
                <span className="pf-q-status">待理清</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <footer className={`pf-note${questionsOn ? " is-on" : ""}${lensOn ? " is-lens" : ""}`}>
        <div className="pf-note-copy">
          <p className="pf-note-kicker">{lensOn ? "整集线索" : "阅读关系"}</p>
          <div className="pf-note-slot">
            <p className="pf-note-relation">主体明确，才谈这三问</p>
            <p className="pf-note-lens">沿申请过程，看清每一步的责任</p>
          </div>
        </div>
        <svg className={`pf-route${lensOn ? " is-on" : ""}`} viewBox="0 0 520 64" aria-hidden>
          <path className="pf-route-line" d="M12 36 H470" pathLength={100} />
          <path className="pf-route-head" d="M456 24 L476 36 L456 48" pathLength={100} />
          <circle className="pf-route-stop" cx="12" cy="36" r="7" />
          <circle className="pf-route-stop" cx="174" cy="36" r="6" />
          <circle className="pf-route-stop" cx="336" cy="36" r="6" />
        </svg>
      </footer>
    </div>
  );
}
