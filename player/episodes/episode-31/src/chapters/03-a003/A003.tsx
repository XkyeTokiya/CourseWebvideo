import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

/* a003 · A-page A003 — parallel-cards-with-takeaway
   outline: S-A003 / branch-and-clarify
   steps: 1 roles-in-a-row · 2 cache-hit-shortcut
          3 cache-miss-branch · 4 cache-not-a-source */
const stateByStep = [
  "roles-in-a-row",
  "cache-hit-shortcut",
  "cache-miss-branch",
  "cache-not-a-source",
] as const;

type A003State = (typeof stateByStep)[number];

const ROLES = [
  { no: "01", name: "解析客户端" },
  { no: "02", name: "递归解析服务系统" },
  { no: "03", name: "国家顶级解析服务节点系统" },
  { no: "04", name: "标识二级解析服务节点" },
  { no: "05", name: "企业解析系统" },
] as const;

export default function A003Chapter({ step }: ChapterStepProps) {
  const state: A003State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const cacheOn = state !== "roles-in-a-row";
  const missOn = state === "cache-miss-branch" || state === "cache-not-a-source";
  const hitDim = missOn;
  const takeawayOn = state === "cache-not-a-source";

  return (
    <div className="ar-scene scene-pad">
      <header className="ar-head">
        <h1 className="ar-title">沿途的角色与缓存分叉</h1>
        <div className="rule ar-rule" />
      </header>

      <div className="ar-roster" aria-label="一次查询沿途的角色">
        <span className="ar-roster-label">角色：</span>
        {ROLES.map((r, i) => (
          <span className="ar-stop" key={r.no} data-no={r.no} style={{ ["--i" as string]: i }}>
            <span className="ar-stop-name">{r.name}</span>
            {i < ROLES.length - 1 && <span className="ar-sep">、</span>}
          </span>
        ))}
      </div>

      <div className="ar-fork">
        <svg className="ar-wires" viewBox="0 0 1700 400" preserveAspectRatio="none" aria-hidden>
          <path
            className={`ar-wire ar-wire-hit${cacheOn ? " is-on" : ""}`}
            d="M300 200 C352 200 352 92 402 92"
            pathLength="1"
          />
          <path
            className={`ar-wire ar-wire-hit2${cacheOn ? " is-on" : ""}`}
            d="M762 92 L804 92"
            pathLength="1"
          />
          <polygon className={`ar-arrowhead ar-arrowhead-hit${cacheOn ? " is-on" : ""}`} points="802 84 816 92 802 100" />
          <path
            className={`ar-wire ar-wire-miss${missOn ? " is-on" : ""}`}
            d="M300 200 C352 200 352 308 402 308"
            pathLength="1"
          />
          <path
            className={`ar-wire ar-wire-miss2${missOn ? " is-on" : ""}`}
            d="M762 308 L804 308"
            pathLength="1"
          />
          <polygon className={`ar-arrowhead ar-arrowhead-miss${missOn ? " is-on" : ""}`} points="802 300 816 308 802 316" />
        </svg>

        <div className={`ar-cache${cacheOn ? " is-on" : ""}${takeawayOn ? " is-copy" : ""}`}>
          <span className="ar-cache-glyph" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="ar-cache-name">本地缓存</span>
          <span className="ar-cache-stamp" aria-hidden>
            副本
          </span>
        </div>

        <div className={`ar-chip ar-chip-hit-a${cacheOn ? " is-on" : ""}${hitDim ? " is-dim" : ""}`}>
          有可用结果
        </div>
        <div className={`ar-chip ar-chip-hit-b${cacheOn ? " is-on" : ""}${hitDim ? " is-dim" : ""}`}>
          直接交给客户端
        </div>

        <div className={`ar-chip ar-chip-miss-a${missOn ? " is-on" : ""}`}>没有可用结果</div>
        <div className={`ar-chip ar-chip-miss-b${missOn ? " is-on" : ""}`}>
          沿应答路径逐级走下去
        </div>
        <span className={`ar-fadeout${missOn ? " is-on" : ""}`} aria-hidden />
      </div>

      <div className={`ar-takeaway${takeawayOn ? " is-on" : ""}`}>
        缓存只是把查过的结果保存了一份，它本身不是独立的数据来源。
      </div>
    </div>
  );
}
