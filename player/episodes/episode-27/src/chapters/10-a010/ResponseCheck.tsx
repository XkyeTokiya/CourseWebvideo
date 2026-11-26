import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ResponseCheck.css";

const states = [
  "context-recorded",
  "doc-standard-set",
  "signal-demoted",
  "cause-layered",
  "no-shortcut",
] as const;

const CONTEXT = ["请求时间", "环境标识", "文档版本"] as const;
const CRITERIA = ["结果", "响应参数", "错误信息"] as const;
const SIGNALS = ["绿色提示", "耗时数字", "状态码"] as const;
const LAYERS = [
  "网络或环境",
  "认证失效",
  "请求体不合 schema",
  "版本对不上",
] as const;

export default function ResponseCheck({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="rs-scene scene-pad" data-state={state}>
      <header className="rs-head">
        <h1 className="rs-title">
          发送之后：<em>按文档解释响应</em>
        </h1>
        <div className="rs-rule rule" />
      </header>

      <div className="rs-main">
        <div className="rs-left">
          <section className="rs-record card">
            <p className="rs-kicker">先记下非敏感上下文</p>
            <div className="rs-tags">
              {CONTEXT.map((tag, index) => (
                <span
                  key={tag}
                  className="rs-tag"
                  style={{ "--rs-i": index } as CSSProperties}
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="rs-record-foot">复查时，这些是线索</p>
          </section>

          <section className="rs-ladder">
            <p className="rs-ladder-title">响应不对，按证据分层找原因</p>
            <div className="rs-layers">
              {LAYERS.map((layer, index) => (
                <div
                  key={layer}
                  className="rs-layer"
                  style={{ "--rs-i": index } as CSSProperties}
                >
                  <span className="rs-layer-num">L{index + 1}</span>
                  <span className="rs-layer-name">{layer}</span>
                  <span className="rs-layer-ref">日志 / 文档</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rs-panel">
          <div className="rs-panel-head">
            <span className="rs-panel-title">响应</span>
            <span className="rs-panel-sub">按当期文档核对</span>
          </div>

          <div className="rs-void" aria-hidden="true">?</div>

          <p className="rs-exact">
            响应怎么算对，只看当期文档定义的结果、响应参数和错误信息
          </p>

          <div className="rs-criteria">
            {CRITERIA.map((criterion, index) => (
              <div
                key={criterion}
                className="rs-criterion"
                style={{ "--rs-i": index } as CSSProperties}
              >
                <span className="rs-criterion-index">0{index + 1}</span>
                <span>{criterion}</span>
              </div>
            ))}
          </div>

          <div className="rs-signals">
            <span className="rs-signals-label">界面信号 · 只是线索</span>
            <div className="rs-signal-row">
              {SIGNALS.map((signal) => (
                <span key={signal} className="rs-signal">{signal}</span>
              ))}
            </div>
            <p className="rs-signals-note">是否创建成功，仍按文档定义核对</p>
          </div>
        </section>
      </div>

      <div className="rs-take">
        <span className="rs-take-glyph" aria-hidden="true">
          <i /><i /><i /><i />
          <b />
        </span>
        <span>不存在一张通用的错误码对照表，照着查就能定位</span>
      </div>
    </div>
  );
}
