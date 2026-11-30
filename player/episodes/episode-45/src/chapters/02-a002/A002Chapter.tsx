import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002Chapter.css";

const states = [
  "modes-side-by-side",
  "responsibility-framed",
  "three-rows-filled",
  "delegation-qualified",
] as const;

const MODES = [
  { name: "自行运营", desc: "责任主体自己组织人管" },
  { name: "委托运营", desc: "请外部机构来协助" },
] as const;

const ROWS = [
  { name: "日常运营", q: "由谁组织" },
  { name: "服务秩序", q: "由谁维护" },
  { name: "企业节点反馈", q: "由谁承接" },
] as const;

const BOUNDARIES = ["不是软件里的一个开关", "不是把权限一交就完事"] as const;

export default function A002Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const framed = state !== "modes-side-by-side";
  const qualified = state === "delegation-qualified";

  return (
    <div className={`a2-scene scene-pad a2-state-${state}`}>
      <header className="a2-head">
        <p className="a2-kicker mono">运营方式 · 责任分工</p>
        <h1 className="a2-title">自行运营，还是委托运营？</h1>
      </header>

      <div className="a2-main">
        <div className="a2-left">
          <div className="a2-modes">
            <span className="a2-modes-label" aria-hidden>
              <span className="a2-modes-label-a mono">两种运营方式</span>
              <span className="a2-modes-label-b mono">共同条件</span>
            </span>
            <div className="a2-mode-row">
              {MODES.map((mode, i) => (
                <article
                  key={mode.name}
                  className={`a2-mode-card card${i === 1 ? " is-delegated" : ""}`}
                  style={{ "--a2-i": String(i) } as CSSProperties}
                >
                  <span className="a2-mode-no hero-num">{`0${i + 1}`}</span>
                  <div>
                    <p className="a2-mode-name">{mode.name}</p>
                    <p className="a2-mode-desc">{mode.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="a2-ledger">
            <div className="a2-ledger-head" aria-hidden>
              <span>责任落点</span>
              <span>由谁负责</span>
            </div>
            <ol className="a2-rows">
              {ROWS.map((row, i) => (
                <li
                  key={row.name}
                  className="a2-row"
                  style={{ "--a2-i": String(i) } as CSSProperties}
                >
                  <span className="a2-row-no hero-num">{`0${i + 1}`}</span>
                  <span className="a2-row-name">{row.name}</span>
                  <span className="a2-row-q mono">{row.q}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="a2-qualify" aria-hidden={!qualified}>
            <span className="a2-qualify-kicker mono">前置条件</span>
            <span className="a2-qualify-main">三项责任先落到具体主体</span>
            <span className="a2-qualify-arrow" aria-hidden>
              →
            </span>
            <span className="a2-qualify-tail">才谈得上委托运营</span>
          </div>
        </div>

        <aside className="a2-boundary" aria-hidden={!framed}>
          <p className="a2-boundary-kicker mono">边界 / LIMITS</p>
          <div className="a2-boundary-list">
            {BOUNDARIES.map((text, i) => (
              <div
                key={text}
                className="a2-boundary-item"
                style={{ "--a2-i": String(i) } as CSSProperties}
              >
                <span className="a2-boundary-no hero-num">{`0${i + 1}`}</span>
                <p className="a2-boundary-text">{text}</p>
              </div>
            ))}
          </div>
          <p className="a2-boundary-foot mono">两种方式，先分清责任</p>
        </aside>
      </div>
    </div>
  );
}
