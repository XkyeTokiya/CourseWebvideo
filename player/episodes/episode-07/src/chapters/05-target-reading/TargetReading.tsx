import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./TargetReading.css";

const STATE_BY_STEP = ["numbers-displayed", "targets-bounded", "inference-bounded"] as const;
type TargetState = (typeof STATE_BY_STEP)[number];

const TARGETS = [
  { cat: "服务企业", lead: "突破", num: "50", unit: "万家", order: "label-first" },
  { cat: "行业推广应用", lead: "", num: "60", unit: "个", order: "num-first" },
  { cat: "累计注册量", lead: "突破", num: "6000", unit: "亿个", order: "label-first" },
  { cat: "日均解析量", lead: "", num: "3", unit: "亿次以上", order: "label-first" },
  { cat: "主动标识载体部署", lead: "超过", num: "5000", unit: "万枚", order: "label-first" },
] as const;

export default function TargetReading({ step }: ChapterStepProps) {
  const state: TargetState = STATE_BY_STEP[step] ?? STATE_BY_STEP.at(-1)!;

  return (
    <div className="tr-scene scene-pad" data-state={state}>
      <header className="tr-head">
        <h1 className="tr-title">目标值，不是完成值</h1>
      </header>

      <div className="tr-labelband" aria-hidden={state === "numbers-displayed"}>
        <span className="tr-label-line">总标签：到 2026 年的政策目标</span>
      </div>

      <div className="tr-cards">
        {TARGETS.map((row, index) => (
          <article
            className="tr-card card"
            key={row.cat}
            style={{ "--tr-i": String(index) } as CSSProperties}
          >
            <p className="tr-fig">
              {row.order === "num-first" ? (
                <>
                  <span className="tr-figline">
                    <b className="tr-num hero-num">{row.num}</b>{" "}
                    <span className="tr-unit">{row.unit}</span>
                  </span>
                  <span className="tr-cat">{row.cat}</span>
                </>
              ) : (
                <>
                  <span className="tr-cat">{row.cat}</span>
                  <span className="tr-figline">
                    {row.lead ? (
                      <>
                        <span className="tr-lead">{row.lead}</span>{" "}
                      </>
                    ) : (
                      <>{" "}</>
                    )}
                    <b className="tr-num hero-num">{row.num}</b>{" "}
                    <span className="tr-unit">{row.unit}</span>
                  </span>
                </>
              )}
            </p>
            <span className="tr-date">到 2026 年</span>
          </article>
        ))}
      </div>

      <div className="tr-boundary" aria-hidden={state !== "inference-bounded"}>
        <p className="tr-boundary-main">
          目标 <em>≠</em> 实绩
        </p>
        <div className="tr-boundary-meta">
          <p>历史统计都有明确时点，不能当作当前情况使用</p>
          <p className="tr-boundary-date">证据核验日：2026-07-20</p>
        </div>
      </div>
    </div>
  );
}
