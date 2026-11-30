import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./BuildStart.css";

const STATE_BY_STEP = ["anchor-established", "priorities-paired", "boundary-drawn"] as const;
type BuildState = (typeof STATE_BY_STEP)[number];

const THREE_TWO_THREE = [
  { count: "3", name: "三大体系", sub: "网络 · 平台 · 安全" },
  { count: "2", name: "两类应用", sub: "" },
  { count: "3", name: "三大支撑", sub: "" },
] as const;

const OBSERVATIONS = ["节点接入", "服务范围", "体系稳定运行"] as const;

export default function BuildStart({ step }: ChapterStepProps) {
  const state: BuildState = STATE_BY_STEP[step] ?? STATE_BY_STEP.at(-1)!;

  return (
    <div className="bs-scene scene-pad" data-state={state}>
      <div className="bs-top">
        <header className="bs-head">
          <h1 className="bs-title">2018：先把基础搭起来</h1>
        </header>

        <section className="bs-anchor card">
          <div className="bs-year">
            <span className="bs-year-num hero-num">2018</span>
            <span className="bs-year-line" aria-hidden />
            <p className="bs-year-cap">全面实施工业互联网建设的开局之年</p>
          </div>
          <div className="bs-323">
            <p className="bs-323-quote">“323”行动（当时的推进安排概括）</p>
            <ul className="bs-323-rows">
              {THREE_TWO_THREE.map((row, index) => (
                <li
                  className="bs-323-row"
                  key={row.name}
                  style={{ "--bs-i": String(index) } as CSSProperties}
                >
                  <span className="bs-count">{row.count}</span>
                  <span className="bs-323-name">{row.name}</span>
                  {row.sub && <span className="bs-323-sub">{row.sub}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="bs-focus">
          <article className="bs-fcard card">
            <div className="bs-fbody">
              <p className="bs-kicker">
                <span className="bs-square" aria-hidden />
                首要任务
              </p>
              <p className="bs-fcard-title">搭起体系和服务能力</p>
              <p className="bs-fcard-desc">
                让跨企业、跨行业的注册与解析有共同运行基础，为后续应用打底。
              </p>
            </div>
          </article>

          <article className="bs-fcard card">
            <div className="bs-fbody">
              <p className="bs-kicker">
                <span className="bs-square" aria-hidden />
                早期观察维度
              </p>
              <ul className="bs-dims">
                {OBSERVATIONS.map((item, index) => (
                  <li
                    className="bs-dim"
                    key={item}
                    style={{ "--bs-i": String(index) } as CSSProperties}
                  >
                    <span className="bs-dim-mark" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>

      <div className="bs-takeaway" aria-hidden={state !== "boundary-drawn"}>
        <p className="bs-takeaway-text">
          建设指标 <em>≠</em> 业务效果：设施数量不回答生产经营是否改变
        </p>
      </div>
    </div>
  );
}
