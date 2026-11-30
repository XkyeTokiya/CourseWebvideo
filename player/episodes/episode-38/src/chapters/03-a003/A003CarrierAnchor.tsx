import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003CarrierAnchor.css";

const states = ["shared-carrier-named", "scope-boundary"] as const;

export default function A003CarrierAnchor({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const scoped = active >= 1;

  return (
    <section className="ca-scene scene-pad" data-state={state} aria-label="A003 承接主动载体，不复述定义">
      <header className="ca-head">
        <h1 className="ca-title">主动标识载体：定义与四项特征不再重复</h1>
      </header>

      <div className="ca-main">
        <div className="ca-diagram">
          <div className="ca-node ca-node-module">
            <span className="ca-node-kicker">同一类载体</span>
            <span className="ca-node-name">通信模组</span>
          </div>
          <span className="ca-link ca-link-left" aria-hidden />

          <div className="ca-hub">
            <span className="ca-hub-kicker">它们都属于</span>
            <span className="ca-hub-name">主动标识载体</span>
            <span className="ca-hub-note">通信模组和通信终端，同属这一类载体</span>
          </div>

          <span className="ca-link ca-link-right" aria-hidden />
          <div className="ca-node ca-node-terminal">
            <span className="ca-node-kicker">同一类载体</span>
            <span className="ca-node-name">通信终端</span>
          </div>
        </div>

        <div className="ca-bands">
          <article className={`ca-band ca-band-last${scoped ? " is-on" : ""}`} aria-hidden={!scoped}>
            <span className="ca-band-stamp">上一集已讲清</span>
            <div className="ca-band-copy">
              <p className="ca-band-title">定义 + 四项特征</p>
              <p className="ca-band-sub">主动标识载体是什么、具备哪四项特征，这里不再展开</p>
            </div>
          </article>

          <article className={`ca-band ca-band-scope${scoped ? " is-on" : ""}`} aria-hidden={!scoped}>
            <div className="ca-band-copy">
              <p className="ca-band-title">不复述，直接进入承载用法</p>
              <p className="ca-band-sub">把镜头交给模组和终端：一个怎么装下，一个怎么用起来</p>
            </div>
            <span className="ca-band-arrow" aria-hidden>→</span>
          </article>
        </div>
      </div>
    </section>
  );
}
