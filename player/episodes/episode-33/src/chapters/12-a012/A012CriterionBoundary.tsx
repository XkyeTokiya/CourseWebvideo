import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A012CriterionBoundary.css";

const states = ["criterion-stated", "fit-within-boundary"] as const;
type State = (typeof states)[number];

const DENSITY_PATTERN = [
  "1111011111",
  "1011111101",
  "1111101111",
  "1101111011",
  "1111011101",
  "1011111110",
] as const;

const DENSITY_MODULES = DENSITY_PATTERN.flatMap((line, row) =>
  [...line].map((flag, col) => ({
    row,
    col,
    on: flag === "1",
    order: row * line.length + col,
  })),
);

export default function A012CriterionBoundary({ step }: ChapterStepProps) {
  const state: State = states[step] ?? states[states.length - 1];
  const fitOn = state === "fit-within-boundary";

  return (
    <div className="a12-scene scene-pad">
      <header className="a12-head">
        <div>
          <p className="a12-kicker">判断依据 · 系统边界</p>
          <h1 className="a12-title">
            判断依据：<em>不是码越复杂越好</em>
          </h1>
        </div>
        <span className="a12-head-rule" aria-hidden />
      </header>

      <div className="a12-stack">
        <section className="a12-tier a12-tier--criterion card">
          <div className="a12-tier-head">
            <span className="a12-tier-tag">判断依据</span>
            <span className="a12-tier-en">CRITERION</span>
          </div>

          <div className="a12-criterion-body">
            <p className="a12-criterion-text">
              对象身份能与现场动作<em>可靠对应</em>，就够了；
              <strong>不是码越复杂越好</strong>。
            </p>

            <div className="a12-match" aria-hidden>
              <span className="a12-match-node">对象身份</span>
              <svg viewBox="0 0 190 64" className="a12-match-svg">
                <path className="a12-match-line" pathLength={1} d="M4 32H166" />
                <path className="a12-match-head" d="M162 23l10 9-10 9" />
                <circle className="a12-match-ring" cx="95" cy="32" r="23" />
                <path className="a12-match-check" pathLength={1} d="M84 32l8 8 15-17" />
              </svg>
              <span className="a12-match-node">现场动作</span>
              <span className="a12-match-verdict">就够了</span>
            </div>
          </div>
        </section>

        <div className="a12-link" aria-hidden>
          <span className="a12-link-line" />
          <span className="a12-link-head" />
        </div>

        <section className={`a12-tier a12-tier--fit card${fitOn ? " is-on" : ""}`}>
          <div className="a12-tier-head">
            <span className="a12-tier-tag a12-tier-tag--process">信息密度适配</span>
            <span className="a12-tier-en">FIT</span>
          </div>

          <div className="a12-tier-ghost" aria-hidden>
            <span className="a12-ghost-block" />
            <span className="a12-ghost-rule" />
            <span className="a12-ghost-rule a12-ghost-rule--short" />
          </div>

          <div className="a12-tier-fill a12-fit-fill" aria-hidden={!fitOn}>
            <div className="a12-fit-copy">
              <p className="a12-fit-kicker">二维码 · 较高的信息密度</p>
              <p className="a12-fit-statement">
                二维码较高的信息密度，<em>适合这些关联任务</em>。
              </p>
            </div>

            <div className="a12-density" aria-hidden>
              <div className="a12-plane">
                {DENSITY_MODULES.map((cell) => (
                  <span
                    key={`${cell.row}-${cell.col}`}
                    className={`a12-module${cell.on ? " is-on" : ""}`}
                    style={
                      {
                        gridColumn: cell.col + 1,
                        gridRow: cell.row + 1,
                        "--a12-i": String(cell.order),
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
              <div className="a12-density-side">
                <span className="a12-density-label">较高的信息密度</span>
                <span className="a12-density-arrow" aria-hidden />
                <span className="a12-density-target">这些关联任务</span>
              </div>
            </div>
          </div>
        </section>

        <div className="a12-link" aria-hidden>
          <span className="a12-link-line" />
          <span className="a12-link-head" />
        </div>

        <section className={`a12-tier a12-tier--boundary card${fitOn ? " is-on" : ""}`}>
          <div className="a12-tier-head">
            <span className="a12-tier-tag a12-tier-tag--warn">系统边界</span>
            <span className="a12-tier-en">BOUNDARY</span>
          </div>

          <div className="a12-tier-ghost" aria-hidden>
            <span className="a12-ghost-block" />
            <span className="a12-ghost-rule" />
            <span className="a12-ghost-rule a12-ghost-rule--short" />
          </div>

          <div className="a12-tier-fill a12-boundary-fill" aria-hidden={!fitOn}>
            <div className="a12-boundary-copy">
              <p className="a12-boundary-statement">
                真正的业务记录，仍由<em>后续系统</em>管理。
              </p>
              <p className="a12-boundary-note">
                码面替代不了质量系统，也替代不了维护系统。
              </p>
            </div>

            <div className="a12-boundary-demo" aria-hidden>
              <div className="a12-bound-side">
                <span className="a12-bound-label">码面</span>
                <span className="a12-tag-tile">
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <div className="a12-bound-cut">
                <span className="a12-bound-line" />
                <span className="a12-bound-neq">≠</span>
              </div>

              <div className="a12-bound-side a12-bound-side--system">
                <span className="a12-bound-label">后续系统 · 业务记录</span>
                <div className="a12-systems">
                  <span className="a12-system-box">质量系统</span>
                  <span className="a12-system-box">维护系统</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
