import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

const STATE_BY_STEP = ["four-bands-listed", "order-notes-attached"] as const;

const BANDS = [
  { idx: "01", name: "标识注册管理", group: "first" },
  { idx: "02", name: "业务数据管理", group: "first" },
  { idx: "03", name: "元数据及元数据库管理", group: "middle" },
  { idx: "04", name: "数据同步", group: "last" },
] as const;

export default function A002({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "four-bands-listed";

  return (
    <div className="mb-scene scene-pad" data-state={state}>
      <header className="mb-head">
        <div>
          <p className="mb-kicker">企业节点 · 数据管理</p>
          <h1>数据管理的四块内容</h1>
        </div>
        <span className="mb-count">
          <b className="hero-num">4</b>类
        </span>
      </header>

      <div className="mb-body">
        <div className="mb-bands">
          {BANDS.map((band, index) => (
            <div
              key={band.idx}
              className={`mb-band mb-band--${band.group}`}
              style={{ "--mb-i": String(index) } as CSSProperties}
            >
              <span className="mb-idx hero-num">{band.idx}</span>
              <span className="mb-name">{band.name}</span>
              <span className="mb-mark" aria-hidden />
            </div>
          ))}
        </div>

        <aside className="mb-rail" aria-label="四块内容的先后顺序">
          <span className="mb-rail-axis" aria-hidden />
          <div className="mb-note mb-note--first">
            <span className="mb-note-k hero-num">先</span>
            <span className="mb-note-t">
              注册与业务
              <br />
              两类基础数据
            </span>
          </div>
          <div className="mb-note mb-note--last">
            <span className="mb-note-k hero-num">后</span>
            <span className="mb-note-t">
              按责任
              <br />
              向上同步
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
