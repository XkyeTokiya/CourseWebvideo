import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const STATE_BY_STEP = ["examples-spread", "boundary-closed"] as const;

function UserIcon() {
  return (
    <svg className="bd-icon" viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="22" r="9" />
      <path d="M14 52c2-10 8-16 18-16s16 6 18 16" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="bd-icon" viewBox="0 0 64 64" aria-hidden>
      <path d="M32 8l20 7v15c0 12-8 21-20 26-12-5-20-14-20-26V15z" />
      <path d="M23 32l7 7 13-14" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg className="bd-icon" viewBox="0 0 64 64" aria-hidden>
      <circle cx="14" cy="46" r="6" />
      <circle cx="50" cy="18" r="6" />
      <path d="M20 46h12c8 0 12-6 12-14V24" />
      <path d="M38 30l6-6 6 6" />
    </svg>
  );
}

function LogIcon() {
  return (
    <svg className="bd-icon" viewBox="0 0 64 64" aria-hidden>
      <path d="M14 16h36M14 28h36M14 40h24M14 52h30" />
      <circle cx="46" cy="40" r="3" />
    </svg>
  );
}

const REQUIREMENTS = ["正确", "安全", "支持管理与分析"] as const;

const EXAMPLES = [
  { idx: "01", name: "用户信息", Icon: UserIcon },
  { idx: "02", name: "权限数据", Icon: ShieldIcon },
  { idx: "03", name: "解析服务数据", Icon: RouteIcon },
  { idx: "04", name: "日志数据", Icon: LogIcon },
] as const;

export default function A004({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "examples-spread";
  const closed = state === "boundary-closed";

  return (
    <div className="bd-scene scene-pad" data-state={state}>
      <header className="bd-head">
        <p className="bd-kicker">业务数据 · 另一类基础</p>
        <h1>业务数据的范围与边界</h1>
      </header>

      <section className="bd-req" aria-label="业务数据治理要求">
        <span className="bd-req-label">治理要求</span>
        <ul className="bd-req-items">
          {REQUIREMENTS.map((item) => (
            <li key={item}>
              <i aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="bd-cards">
        <span className="bd-boundary" aria-hidden />
        {EXAMPLES.map(({ idx, name, Icon }, index) => (
          <article
            key={idx}
            className="bd-card"
            style={{ "--bd-i": String(index) } as CSSProperties}
          >
            <span className="bd-card-idx">示例 {idx}</span>
            <span className="bd-card-icon">
              <Icon />
            </span>
            <span className="bd-card-name">{name}</span>
            <span className="bd-card-fields" aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </article>
        ))}
      </div>

      <footer className="bd-takeaway" aria-hidden={!closed}>
        <div className="bd-takeaway-main">
          <span className="bd-takeaway-mark">边界</span>
          <p className="bd-takeaway-title">示例不是固定字段清单</p>
          <span className="bd-takeaway-sub">具体内容随当期要求</span>
        </div>
        <span className="bd-next">
          接下来：元数据与主数据
          <i aria-hidden>→</i>
        </span>
      </footer>
    </div>
  );
}
