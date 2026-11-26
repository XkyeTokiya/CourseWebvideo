import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./RequestFour.css";

const states = ["requirements-named", "layers-mapped", "takeaway-settled"] as const;

const NEEDS = [
  { key: "请求目标", ask: "访问什么资源", delay: "120ms" },
  { key: "方法", ask: "用什么方法", delay: "280ms" },
  { key: "认证要求", ask: "接口是否要求认证", delay: "440ms" },
  { key: "数据格式", ask: "提交数据时的格式", delay: "600ms" },
] as const;

const LAYERS = [
  { key: "请求目标", note: "指向要访问的接口位置", delay: "240ms" },
  { key: "HTTP 方法", note: "说明这次请求想干什么", delay: "120ms" },
  { key: "请求头", note: "提供认证信息或内容类型", delay: "360ms" },
  { key: "请求数据", note: "接口要求时携带的业务输入", delay: "480ms" },
] as const;

export default function RequestFour({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="rq-scene scene-pad" data-state={state}>
      <h1 className="rq-title">一次请求的四件事</h1>

      <div className="rq-body">
        <section className="rq-card rq-needs" aria-label="一次调用要确认的信息">
          <p className="rq-card-head">一次调用要确认</p>
          <div className="rq-grid">
            {NEEDS.map((need) => (
              <div
                key={need.key}
                className="rq-cell rq-need"
                style={{ "--rq-delay": need.delay } as CSSProperties}
              >
                <span className="rq-need-key">{need.key}</span>
                <span className="rq-need-ask">{need.ask}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="rq-links" aria-hidden="true">
          {NEEDS.map((need) => (
            <span key={need.key} className="rq-link" />
          ))}
        </div>

        <section className="rq-card rq-layers" aria-label="请求的四个位置">
          <p className="rq-card-head">落在请求的不同位置</p>
          <div className="rq-grid">
            {LAYERS.map((layer) => (
              <div
                key={layer.key}
                className="rq-cell rq-layer"
                style={{ "--rq-delay": layer.delay } as CSSProperties}
              >
                <span className="rq-layer-key">{layer.key}</span>
                <span className="rq-layer-note">{layer.note}</span>
              </div>
            ))}
          </div>
        </section>

        <p className="rq-takeaway">
          哪些内容必需，要以<strong>实际接口文档</strong>为准。
        </p>
      </div>
    </div>
  );
}
