import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006BarcodeStructures.css";

const states = ["plane-two-structures", "capacity-qualitative"] as const;

/* 统领平面：8 × 24 的模块分布图，只表达“信息铺在二维平面上”。 */
const PLANE_PATTERN = [
  "1..11.......111.........",
  ".11.1..111..1...11.11.1.",
  "1...1..1.11...11..11.111",
  "......1...1.1.11...1.1..",
  ".111111....1......1.1..1",
  "..1....11.1.111....1.11.",
  "11...11....111...11.....",
  "....11111..111...111..1.",
];

const PLANE_MODULES = PLANE_PATTERN.flatMap((line, row) =>
  [...line].flatMap((flag, col) =>
    flag === "1" ? [{ row, col, order: row * line.length + col }] : [],
  ),
);

/* 矩阵结构：模块在平面上呈点阵分布，不画任何可扫描图案。 */
const MATRIX_PATTERN = [
  ".11..1.1.",
  "1...1..11",
  ".1.1..1..",
  "11..1.1.1",
  ".1..11..1",
];

const MATRIX_CELLS = MATRIX_PATTERN.flatMap((line, row) =>
  [...line].map((flag, col) => ({ row, col, on: flag === "1" })),
);

const STACK_ROWS = 4;
const STACK_BARS = 26;
const stackBarWidth = (row: number, bar: number) => 8 + ((row * 13 + bar * 9) % 12);

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="a6-icon" aria-hidden>
      <path d="M4 12.5l4.6 4.6L20 5.6" />
    </svg>
  );
}

export default function A006BarcodeStructures({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));

  return (
    <div className={`a6-scene scene-pad a6-phase-${phase}`}>
      <header className="a6-head">
        <div>
          <p className="a6-kicker">二维码 · 二维平面</p>
          <h1 className="a6-title">
            二维码：二维平面与<em>两类结构</em>
          </h1>
        </div>
        <span className="a6-head-tag">同一平面 · 两种结构</span>
      </header>

      <div className="a6-main">
        <article className="a6-plane card">
          <div className="a6-plane-copy">
            <div className="a6-plane-labels">
              <span className="a6-plane-label">二维平面</span>
              <span className="a6-plane-en">2D PLANE</span>
            </div>
            <p className="a6-plane-statement">
              把信息<em>分布到二维平面</em>来记录
            </p>
            <div className="a6-plane-count">
              <span className="a6-plane-count-num hero-num">02</span>
              <span className="a6-plane-count-label">两类结构，同一平面</span>
            </div>
          </div>

          <div className="a6-field" aria-hidden>
            <span className="a6-field-axis a6-field-axis--x" />
            <span className="a6-field-axis a6-field-axis--y" />
            {PLANE_MODULES.map((cell) => (
              <span
                key={`${cell.row}-${cell.col}`}
                className="a6-module"
                style={
                  {
                    gridColumn: cell.col + 1,
                    gridRow: cell.row + 1,
                    "--a6-i": String(cell.order),
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </article>

        <div className="a6-bottom">
          <article className="a6-struct a6-struct--stack card">
            <span className="a6-hang" aria-hidden>
              <span className="a6-hang-node" />
            </span>
            <div className="a6-struct-head">
              <span className="a6-struct-kicker">结构一</span>
              <h2 className="a6-struct-title">堆叠式</h2>
            </div>
            <div className="a6-stack" aria-hidden>
              {Array.from({ length: STACK_ROWS }, (_, row) => (
                <span className="a6-stack-row" key={row}>
                  {Array.from({ length: STACK_BARS }, (_, bar) => (
                    <span
                      key={bar}
                      className="a6-bar"
                      style={
                        {
                          "--a6-w": `${stackBarWidth(row, bar)}px`,
                          "--a6-r": String(row),
                          "--a6-b": String(bar),
                        } as CSSProperties
                      }
                    />
                  ))}
                </span>
              ))}
            </div>
            <p className="a6-struct-note">由多行短的一维码组合而成</p>
          </article>

          <article className="a6-struct a6-struct--matrix card">
            <span className="a6-hang" aria-hidden>
              <span className="a6-hang-node" />
            </span>
            <div className="a6-struct-head">
              <span className="a6-struct-kicker">结构二</span>
              <h2 className="a6-struct-title">矩阵式</h2>
            </div>
            <div className="a6-matrix" aria-hidden>
              {MATRIX_CELLS.map((cell) => (
                <span
                  key={`${cell.row}-${cell.col}`}
                  className={`a6-mcell${cell.on ? " is-on" : ""}`}
                  style={{ "--a6-d": String(cell.row + cell.col) } as CSSProperties}
                />
              ))}
            </div>
            <p className="a6-struct-note">用黑白模块在平面上的分布来编码</p>
          </article>

          <article className="a6-cap card">
            <svg
              className="a6-cap-link"
              viewBox="0 0 70 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path d="M2 6 L52 46" pathLength={1} vectorEffect="non-scaling-stroke" style={{ "--a6-path": "0" } as CSSProperties} />
              <path d="M2 94 L52 54" pathLength={1} vectorEffect="non-scaling-stroke" style={{ "--a6-path": "1" } as CSSProperties} />
              <path d="M52 44 L64 50 L52 56" pathLength={1} vectorEffect="non-scaling-stroke" style={{ "--a6-path": "2" } as CSSProperties} />
            </svg>
            <p className="a6-cap-kicker">容量与纠错</p>
            <div className="a6-cap-body">
              <p className="a6-cap-hero">
                通常容纳<em>更多</em>
              </p>
              <p className="a6-cap-sub">相对一维码，在有限的面积内</p>
              <span className="a6-cap-rule" />
              <div className="a6-cap-point">
                <span className="a6-cap-check">
                  <CheckIcon />
                </span>
                <p>部分码制有纠错能力</p>
              </div>
              <p className="a6-cap-caveat">具体容量与纠错，看码制与设置</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
