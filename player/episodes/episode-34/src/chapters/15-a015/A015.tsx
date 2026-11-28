import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A015.css";

const states = [
  "goods-recap",
  "tag-role-placed",
  "reader-role-placed",
  "computer-role-placed",
  "chain-closed",
] as const;

const ROLES = [
  {
    index: "01",
    tag: "电子标签",
    text: "附着在对象上，携带标识或必要数据",
  },
  {
    index: "02",
    tag: "读写器",
    text: "通过无线电讯号与标签交互，按方案发起读取或接收标签信号",
  },
  {
    index: "03",
    tag: "计算机或控制系统",
    text: "接住数据，完成读取、传输和处理",
  },
] as const;

function GoodsGlyph() {
  const crates: Array<[number, number]> = [
    [8, 60],
    [70, 60],
    [132, 60],
    [39, 8],
    [101, 8],
  ];
  return (
    <svg viewBox="0 0 250 140" className="rc-goods" aria-hidden>
      <line x1="0" y1="122" x2="250" y2="122" className="rc-goods-deck" />
      <circle cx="56" cy="132" r="7" className="rc-goods-wheel" />
      <circle cx="196" cy="132" r="7" className="rc-goods-wheel" />
      {crates.map(([x, y], i) => (
        <g key={`${x}-${y}`} style={{ "--rc-i": String(i) } as CSSProperties}>
          <rect x={x} y={y} width={54} height={50} className="rc-goods-box" />
          <line x1={x} y1={y} x2={x + 54} y2={y + 50} className="rc-goods-brace" />
          <line x1={x + 54} y1={y} x2={x} y2={y + 50} className="rc-goods-brace" />
        </g>
      ))}
    </svg>
  );
}

export default function A015({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const closed = phase >= 4;

  return (
    <div className={`rc-scene scene-pad rc-phase-${phase}`}>
      <header className="rc-head">
        <h1 className="rc-title">回到那批货：三个部分各管一段</h1>
      </header>

      <div className="rc-anchor">
        <GoodsGlyph />
        <div className="rc-anchor-copy">
          <span className="rc-anchor-tag">回扣开头</span>
          <p className="rc-anchor-text">让货物经过区域就被认出来，一次认下一批</p>
          <span className="rc-anchor-rule" aria-hidden />
        </div>
      </div>

      <div className="rc-roles">
        {ROLES.map((role, i) => {
          const revealed = phase >= i + 1;
          return (
            <div key={role.index} className="rc-role-slot">
              <article className={`rc-role${revealed ? " is-on" : ""}`} aria-hidden={!revealed}>
                <span className="rc-role-index">{role.index}</span>
                <p className="rc-role-tag">{role.tag}</p>
                <p className="rc-role-text">{role.text}</p>
              </article>
              {i < ROLES.length - 1 && (
                <span className="rc-role-arrow" aria-hidden>
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className={`rc-close${closed ? " is-on" : ""}`} aria-hidden={!closed}>
        <span className="rc-close-tag">收束</span>
        <p className="rc-close-text">三个部分合起来，才是一条完整的识别链路</p>
      </div>
    </div>
  );
}
