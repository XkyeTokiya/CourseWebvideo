import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const states = ["read-direction-shown", "write-direction-added", "shared-chain-converged"] as const;

export default function A008({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const writeOn = phase >= 1;
  const chainOn = phase >= 2;

  return (
    <div className={`rw-scene scene-pad rw-phase-${phase}`}>
      <header className="rw-head">
        <h1 className="rw-title">读写，是同一链上的两个方向</h1>
      </header>

      <div className="rw-body">
        <div className={`rw-beam${chainOn ? " is-on" : ""}`} aria-hidden={!chainOn}>
          <span className="rw-beam-label">同一条无线交互链</span>
          <span className="rw-beam-line">
            <span className="rw-beam-arrow is-left">‹</span>
            <span className="rw-beam-node is-left" />
            <span className="rw-beam-node is-right" />
            <span className="rw-beam-arrow is-right">›</span>
          </span>
        </div>

        <div className="rw-cards">
          <article className="rw-card">
            <span className="rw-card-tag">方向一 · 读取</span>
            <p className="rw-card-title">
              把已经存储的数据
              <br />
              发给读写器
            </p>
            <span className="rw-card-foot">标签响应：返回已存数据</span>
            <span className="rw-card-index" aria-hidden>
              01
            </span>
          </article>

          <article className={`rw-card rw-card--write${writeOn ? " is-on" : ""}`} aria-hidden={!writeOn}>
            <span className="rw-card-tag">方向二 · 写入</span>
            <p className="rw-card-title">
              按读写器的指令
              <br />
              改写存储的数据
            </p>
            <p className="rw-card-cond">能否写入，看标签类型和访问条件</p>
            <span className="rw-card-index" aria-hidden>
              02
            </span>
          </article>
        </div>
      </div>

      <div className={`rw-judgment${chainOn ? " is-on" : ""}`} aria-hidden={!chainOn}>
        <span className="rw-judgment-tag">判断</span>
        <p className="rw-judgment-text">
          识别和读写，是同一条无线交互链上的不同方向，不是两件各管各的事
        </p>
      </div>
    </div>
  );
}
