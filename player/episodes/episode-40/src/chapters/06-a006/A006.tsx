import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";

const states = ["association-duty-set", "credential-analogy", "boundary-closed"] as const;
type A006State = (typeof states)[number];

const LINKS = ["设备对象", "标识身份", "上层服务"] as const;

export default function A006Chapter({ step }: ChapterStepProps) {
  const state: A006State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const analogyOn = stateIndex >= 1;
  const boundaryOn = stateIndex >= 2;

  return (
    <div className={`a6-scene scene-pad is-${state}`}>
      <header className="a6-head">
        <p className="a6-kicker">载体的边界 · 关联点</p>
        <h1 className="a6-title">
          载体<em>不是数据仓库</em>
        </h1>
      </header>

      <div className="a6-main">
        <section className="a6-left" aria-label="载体的关联作用">
          <header className="a6-panel-head">
            <span className="a6-panel-tag">作用</span>
            <span className="a6-panel-note">始终对得上号</span>
          </header>

          <ol className="a6-linkup">
            {LINKS.map((label, i) => (
              <li
                key={label}
                className="a6-link-item"
                style={{ "--a6-i": String(i) } as CSSProperties}
              >
                <span className="a6-link-dot" aria-hidden />
                <span className="a6-link-label">{label}</span>
              </li>
            ))}
          </ol>

          <p className="a6-left-note">让设备对象、标识身份和上层服务始终对得上号</p>
        </section>

        <section className={`a6-right${analogyOn ? " is-on" : ""}`} aria-label="身份凭证类比">
          {analogyOn ? (
            <div className="a6-passport">
              <span className="a6-passport-kicker">身份凭证</span>
              <span className="a6-passport-title">设备随身带的身份凭证</span>
              <div className="a6-passport-rows" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <p className="a6-passport-note">走到哪里，都能证明自己是谁</p>
            </div>
          ) : (
            <div className="a6-ghost">
              <span className="a6-ghost-tag">身份凭证</span>
              <span className="a6-ghost-text">类比 · 待展开</span>
            </div>
          )}
        </section>
      </div>

      <div className={`a6-thesis${boundaryOn ? " is-on" : ""}`} aria-hidden={!boundaryOn}>
        <span className="a6-thesis-tag">边界</span>
        <p className="a6-thesis-text">
          载体只是<em>身份与安全的关联点</em>
        </p>
        <span className="a6-thesis-vs">≠</span>
        <span className="a6-thesis-warehouse">业务数据仓库</span>
      </div>
    </div>
  );
}
