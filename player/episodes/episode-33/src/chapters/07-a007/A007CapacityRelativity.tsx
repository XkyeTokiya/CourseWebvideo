import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007CapacityRelativity.css";

const states = ["no-single-number", "relative-margin"] as const;

/* 三个变量：每个变量是一条带刻度的滑轨，口径位置与位移都由内容决定，
   不出现任何容量数值、单位或排名。 */
const VARIABLES = [
  { id: "symbology", label: "码制", start: "26%", shift: "44%" },
  { id: "size", label: "尺寸", start: "58%", shift: "24%" },
  { id: "ecc", label: "纠错设置", start: "74%", shift: "-30%" },
] as const;

const KEY_LINES = ["不存在", "适用于所有情况的"] as const;

export default function A007CapacityRelativity({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const relative = state === "relative-margin";

  return (
    <div className={`a7-scene scene-pad ${relative ? "a7-phase-1" : "a7-phase-0"}`}>
      <header className="a7-head">
        <h1 className="a7-title">
          容量比较<em>只能是相对的</em>
        </h1>
      </header>

      <div className="a7-track">
        {/* ── 条件区：三枚变量标记 ─────────────────────── */}
        <section className="a7-zone a7-zone--cond">
          <div className="a7-zone-head">
            <span className="a7-zone-no hero-num">01</span>
            <span className="a7-zone-name">变量条件</span>
          </div>

          <div className="a7-vars">
            {VARIABLES.map((item, i) => (
              <div
                key={item.id}
                className="a7-var"
                style={
                  {
                    "--a7-i": String(i),
                    "--a7-pos": item.start,
                    "--a7-shift": item.shift,
                  } as CSSProperties
                }
              >
                <span className="a7-var-label">{item.label}</span>
                <span className="a7-var-scale" aria-hidden>
                  <span className="a7-var-handle" />
                </span>
              </div>
            ))}
          </div>

          <p className="a7-var-note">变量一变，容量就跟着变</p>
        </section>

        {/* ── 变量汇聚到判断区 ─────────────────────────── */}
        <div className="a7-link" aria-hidden>
          <svg className="a7-link-svg" viewBox="0 0 88 778">
            <path className="a7-merge-arm" d="M0 185C26 185 30 389 54 389" />
            <path className="a7-merge-arm" d="M0 385L54 389" />
            <path className="a7-merge-arm" d="M0 585C26 585 30 389 54 389" />
            <circle className="a7-merge-hub" cx="54" cy="389" r="6" />
            <path className="a7-merge-head" d="M62 380L78 389L62 398" />
          </svg>
        </div>

        {/* ── 关键判断区：读数窗 + 判断 ─────────────────── */}
        <section className="a7-zone a7-zone--key">
          <div className="a7-zone-head">
            <span className="a7-zone-no hero-num">02</span>
            <span className="a7-zone-name">关键判断</span>
          </div>

          <div className="a7-key-body">
            <div className="a7-readout">
              <p className="a7-readout-cap">容量 =</p>
              <p className="a7-readout-glyph">？</p>
              <div className="a7-readout-rail" aria-hidden>
                <span className="a7-readout-needle" />
              </div>
            </div>

            <p className="a7-key-text">
              {KEY_LINES.map((line, i) => (
                <span
                  key={line}
                  className="a7-key-line"
                  style={{ "--a7-i": String(i) } as CSSProperties}
                >
                  {line}
                </span>
              ))}
              <span className="a7-key-line" style={{ "--a7-i": "2" } as CSSProperties}>
                <em className="a7-key-mark">统一数值</em>
              </span>
            </p>
          </div>
        </section>

        {/* ── 限定之后落到可用结论 ─────────────────────── */}
        <div className="a7-link" aria-hidden>
          <svg className="a7-link-svg" viewBox="0 0 88 778">
            <path className="a7-forward-line" d="M0 389H60" />
            <path className="a7-forward-head" d="M60 380L78 389L60 398" />
          </svg>
        </div>

        {/* ── 结论区：先空槽，第二步落限定结论 ─────────── */}
        <section className="a7-zone a7-zone--goal">
          <div className="a7-zone-head">
            <span className="a7-zone-no hero-num">03</span>
            <span className="a7-zone-name">可用结论</span>
          </div>

          <div className="a7-goal-frame">
            <div className="a7-goal-ghost" aria-hidden>
              <svg className="a7-goal-target" viewBox="0 0 120 120">
                <rect className="a7-target-frame" x="20" y="20" width="80" height="80" rx="5" />
                <path className="a7-target-cross" d="M60 2V118M2 60H118" />
                <rect className="a7-target-core" x="52" y="52" width="16" height="16" />
              </svg>
            </div>

            <div className="a7-goal-fill">
              <p className="a7-goal-kicker">可靠的说法</p>

              <p className="a7-goal-text">
                <span className="a7-goal-line" style={{ "--a7-i": "0" } as CSSProperties}>
                  当同一项任务
                </span>
                <span className="a7-goal-line" style={{ "--a7-i": "1" } as CSSProperties}>
                  需要更高的信息密度时，
                </span>
                <span className="a7-goal-line" style={{ "--a7-i": "2" } as CSSProperties}>
                  二维码通常比一维码
                </span>
                <span className="a7-goal-line" style={{ "--a7-i": "3" } as CSSProperties}>
                  留出<em>更大的余量</em>。
                </span>
              </p>

              <div className="a7-margin">
                <svg className="a7-margin-svg" viewBox="0 0 368 180">
                  <rect className="a7-margin-room" x="24" y="34" width="236" height="108" rx="10" />
                  <rect className="a7-margin-outline" x="24" y="34" width="236" height="108" rx="10" />
                  <rect className="a7-margin-task" x="60" y="62" width="124" height="52" rx="6" />
                  <text className="a7-margin-task-cap" x="122" y="97" textAnchor="middle">
                    任务
                  </text>
                  <path className="a7-margin-tie" d="M266 88H274" />
                  <text className="a7-margin-cap" x="280" y="97">
                    余量
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
