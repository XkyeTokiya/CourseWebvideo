import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./TokenIdentity.css";

const states = ["token-obtained", "credential-masked", "validity-bounded"] as const;

const SCENES = ["展示", "记录", "分享"] as const;

export default function TokenIdentity({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="tk-scene scene-pad" data-state={state}>
      <header className="tk-head">
        <h1 className="tk-title">
          先处理身份：<em>Token</em>
        </h1>
        <div className="tk-rule rule" />
      </header>

      <div className="tk-cards">
        <section className="tk-card card">
          <span className="tk-index">01</span>
          <p className="tk-kicker">取回</p>
          <div className="tk-token">
            <span className="tk-token-name">Token</span>
            <span className="tk-token-dots" aria-label="值已遮挡">••••••••</span>
            <span className="tk-token-mask" aria-hidden="true" />
          </div>
          <div className="tk-route">
            <span className="tk-chip">授权身份接口</span>
            <span className="tk-arrow" aria-hidden="true">→</span>
            <span className="tk-chip tk-chip--env">当前环境</span>
          </div>
          <p className="tk-foot">取回来先确认：它属于当前这个环境</p>
        </section>

        <section className="tk-card card">
          <span className="tk-index">02</span>
          <p className="tk-kicker">使用与脱敏</p>
          <div className="tk-scenes">
            {SCENES.map((scene, index) => (
              <div
                key={scene}
                className="tk-scene-row"
                style={{ "--tk-i": index } as CSSProperties}
              >
                <span className="tk-scene-name">{scene}</span>
                <span className="tk-scene-bar" aria-hidden="true" />
                <span className="tk-scene-mask">隐藏凭据</span>
              </div>
            ))}
          </div>
          <p className="tk-foot tk-foot--accent">当前环境 · 有效 Token</p>
        </section>

        <section className="tk-card card">
          <span className="tk-index">03</span>
          <p className="tk-kicker">有效期</p>
          <div className="tk-valid">
            <div className="tk-gauge" aria-hidden="true">
              <span className="tk-gauge-on" />
              <span className="tk-gauge-open" />
            </div>
            <p className="tk-valid-label">能撑多久</p>
            <div className="tk-valid-box">以当期文档为准</div>
          </div>
          <p className="tk-foot">过期了，就重新取一次</p>
        </section>
      </div>
    </div>
  );
}
