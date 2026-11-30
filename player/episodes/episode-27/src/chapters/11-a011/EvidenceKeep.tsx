import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./EvidenceKeep.css";
import m003 from "./assets/M003.png";

const states = [
  "evidence-redacted",
  "archive-context-attached",
  "reproducible-basis",
] as const;

const CONTEXT = ["文档版本", "测试环境", "请求标识"] as const;

export default function EvidenceKeep({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="ev-scene scene-pad" data-state={state}>
      <header className="ev-head">
        <h1 className="ev-title">
          把<em>证据</em>留下来
        </h1>
        <div className="ev-rule rule" />
      </header>

      <div className="ev-main">
        <figure className="ev-photo">
          <img src={m003} alt="占位图：整理与归档接口调试证据的收尾场景" />
          <figcaption className="ev-photo-cap">
            <span>整理与归档</span>
            <span>示意</span>
          </figcaption>
        </figure>

        <div className="ev-rail">
          <section className="ev-card card">
            <p className="ev-kicker">存下来的是脱敏件</p>

            <div className="ev-redact">
              <div className="ev-doc" aria-hidden="true">
                <i /><i /><i /><i /><i />
                <b />
              </div>

              <p className="ev-exact">
                存的是脱敏的请求和响应：<strong>Token</strong>、<strong>账号</strong>、<strong>地址</strong>、<strong>内部标识</strong>、<strong>业务敏感值</strong>，全部去掉
              </p>
            </div>

            <p className="ev-foot">请求和响应都可以留，敏感值一个都不留</p>
          </section>

          <section className="ev-context card">
            <p className="ev-kicker">同时记下可追溯的上下文</p>
            <div className="ev-tags">
              {CONTEXT.map((tag) => (
                <span key={tag} className="ev-tag">{tag}</span>
              ))}
            </div>

            <div className="ev-basis">
              <div className="ev-shot" aria-hidden="true">
                <i className="ev-shot-bar" />
                <i className="ev-shot-bar ev-shot-bar--short" />
                <b />
              </div>
              <div className="ev-basis-text">
                <p className="ev-basis-line">
                  复核的是<strong>操作依据</strong>，不是看不出来源的成功截图
                </p>
                <p className="ev-basis-sub">可追溯的上下文，才经得起回看</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
