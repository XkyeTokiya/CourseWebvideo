import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A008.css";

const STATE_BY_STEP = [
  "chain-recap-complete",
  "anchor-highlighted",
  "three-states-distinguished",
  "framework-established",
] as const;
type A008State = (typeof STATE_BY_STEP)[number];

const CHAIN = [
  { idx: "01", title: "认证门槛", note: "判断能不能进" },
  { idx: "02", title: "注册补全", note: "企业节点 / 二级节点" },
  { idx: "03", title: "上报保护", note: "认证与安全传输" },
  { idx: "04", title: "查询取数", note: "解析数据标识" },
] as const;

const STATES = [
  { key: "registered", title: "注册完成", note: "标识已建立" },
  { key: "reported", title: "数据已上报", note: "数据已送出" },
  { key: "queried", title: "客户已查到数据", note: "按标识取到数据" },
] as const;

function StageGlyph({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 64 40" className="a8-glyph" aria-hidden>
        <line x1="6" y1="34" x2="58" y2="34" className="a8-glyph-rule" />
        <rect x="10" y="8" width="8" height="26" className="a8-glyph-ink" />
        <rect x="46" y="8" width="8" height="26" className="a8-glyph-ink" />
        <rect x="10" y="8" width="44" height="6" className="a8-glyph-ink" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 64 40" className="a8-glyph" aria-hidden>
        <rect x="4" y="12" width="22" height="16" className="a8-glyph-frame" />
        <rect x="38" y="12" width="22" height="16" className="a8-glyph-frame" />
        <line x1="26" y1="20" x2="38" y2="20" className="a8-glyph-dash" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 64 40" className="a8-glyph" aria-hidden>
        <rect x="8" y="8" width="20" height="24" className="a8-glyph-frame" />
        <path d="M34 20 C42 8 50 8 56 20 C50 32 42 32 34 20" className="a8-glyph-signal" />
        <circle cx="45" cy="20" r="3.4" className="a8-glyph-dot" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 40" className="a8-glyph" aria-hidden>
      <rect x="6" y="8" width="24" height="24" rx="3" className="a8-glyph-frame" />
      <path d="M12 20 H24 M12 26 H20" className="a8-glyph-line" />
      <path d="M34 20 H50" className="a8-glyph-dash" />
      <rect x="50" y="13" width="10" height="14" className="a8-glyph-frame" />
    </svg>
  );
}

export default function A008({ step }: ChapterStepProps) {
  const state: A008State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const anchorVisible = state !== "chain-recap-complete";
  const statesVisible = state === "three-states-distinguished" || state === "framework-established";
  const footerVisible = state === "framework-established";

  return (
    <div
      className={`a8-scene scene-pad${anchorVisible ? " is-anchor" : ""}${statesVisible ? " is-states" : ""}${footerVisible ? " is-footer" : ""}`}
    >
      <header className="a8-head">
        <div className="a8-title-block">
          <p className="a8-kicker">
            <span className="a8-kicker-mark" aria-hidden />
            全链收束 · 同一个锚点
          </p>
          <h1 className="a8-title">三个状态</h1>
        </div>
        <div className="a8-head-mark">
          <span className="a8-head-dot" aria-hidden />
          <span>一条链路 · 同一个标识锚点</span>
        </div>
      </header>

      <div className="a8-main">
        <div className="a8-top">
          <figure className="a8-media">
            <div className="a8-media-card card">
              <div className="a8-media-frame">
                <img src={m003} alt="工业现场与数据查询收束的占位图" />
                <span className="a8-media-tag">M003 · 占位图</span>
                <span className="a8-media-pending">正式 AI 配图待提供</span>
              </div>
              <div className="a8-media-caption">
                <span>从首次上电的载体，到客户手中的数据</span>
                <strong>一条完整链路</strong>
              </div>
            </div>
          </figure>

          <section className="a8-summary" aria-label="整条链路的分工回顾">
            <div className="a8-chain">
              {CHAIN.map((c, i) => (
                <article
                  key={c.idx}
                  className="a8-chain-card"
                  style={{ "--a8-i": String(i) } as CSSProperties}
                >
                  <div className="a8-chain-head">
                    <span className="a8-chain-idx hero-num">{c.idx}</span>
                    <StageGlyph index={i} />
                  </div>
                  <strong>{c.title}</strong>
                  <span>{c.note}</span>
                </article>
              ))}
            </div>

            <div className={`a8-anchor${anchorVisible ? " is-on" : ""}`} aria-hidden={!anchorVisible}>
              {anchorVisible ? (
                <p>从预置身份、注册补全，到数据带身份上报、查询按身份取数，整条链路始终是同一个标识锚点</p>
              ) : (
                <span className="a8-anchor-pending">四条分工 · 待串成一条链路</span>
              )}
            </div>
          </section>
        </div>

        <section className={`a8-states${statesVisible ? " is-on" : ""}`} aria-label="三个相互衔接但不同的状态">
          {statesVisible ? (
            <>
              <div className="a8-states-head">
                <span className="a8-states-kicker">三个状态</span>
                <p>注册完成、数据已上报、客户已查到数据，是三个相互衔接却并不相同的状态</p>
              </div>
              <div className="a8-state-cards">
                {STATES.map((s, i) => (
                  <div key={s.key} className="a8-state-card" style={{ "--a8-s": String(i) } as CSSProperties}>
                    <strong>{s.title}</strong>
                    <span>{s.note}</span>
                  </div>
                ))}
              </div>
              <p className="a8-states-warning">注册完成的那一刻，数据还未必可用</p>
            </>
          ) : (
            <div className="a8-states-pending">
              <span className="a8-states-pending-label">三个状态</span>
              <span className="a8-states-pending-text">待对照</span>
              <span className="a8-states-pending-dots" aria-hidden>
                ···
              </span>
            </div>
          )}
        </section>

        <footer className={`a8-footer${footerVisible ? " is-on" : ""}`} aria-hidden={!footerVisible}>
          {footerVisible ? (
            <>
              <p className="a8-footer-scope">
                本集只解释这条机制链，不展开接口字段、密钥内容、算法实现或平台分层
              </p>
              <p className="a8-footer-closing">想明白这一层，主动标识这条流程的骨架，也就立住了。</p>
            </>
          ) : null}
        </footer>
      </div>
    </div>
  );
}
