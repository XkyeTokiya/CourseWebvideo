import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009.css";

const STATE_BY_STEP = ["carry-band", "trust-band", "response-and-premise-band"] as const;
type A9State = (typeof STATE_BY_STEP)[number];

export default function A009({ step }: ChapterStepProps) {
  const state: A9State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const trustVisible = state !== "carry-band";
  const responseVisible = state === "response-and-premise-band";

  return (
    <div
      className={`sp-scene scene-pad${trustVisible ? " is-trust" : ""}${
        responseVisible ? " is-response" : ""
      }`}
    >
      <header className="sp-head">
        <p className="sp-layer">
          <span className="sp-num hero-num">09</span>
          层间关系
        </p>
        <h2 className="sp-title">层间支撑关系</h2>
        <span className="sp-head-rule" aria-hidden />
        <p className="sp-head-note">承载、可信基础、处置承接</p>
      </header>

      <div className="sp-bands">
        <section className="sp-band is-carry">
          <div className="sp-band-idx">
            <span className="sp-band-num hero-num">01</span>
            <p className="sp-band-name">承载</p>
          </div>
          <div className="sp-band-body">
            <p className="sp-band-text">基础设施和网络，是应用控制的承载</p>
          </div>
          <aside className="sp-note">
            <span className="sp-note-label">承载关系</span>
            <p className="sp-note-text">承托应用运行与控制</p>
          </aside>
        </section>

        <section className="sp-band is-trust">
          <div className="sp-band-idx">
            <span className="sp-band-num hero-num">02</span>
            <p className="sp-band-name">可信基础</p>
          </div>
          <div className="sp-band-body">
            <p className="sp-band-text">身份认证和数据完整性，支撑备份的可信基础</p>
          </div>
          <aside className="sp-note">
            <span className="sp-note-label">可信基础关系</span>
            <p className="sp-note-text">支撑备份的可信</p>
          </aside>
        </section>

        <section className="sp-band is-response">
          <div className="sp-band-idx">
            <span className="sp-band-num hero-num">03</span>
            <p className="sp-band-name">处置承接</p>
          </div>
          <div className="sp-band-body">
            <p className="sp-band-text">制度、人员和应急预案，承接异常的处置</p>
            <p className="sp-condition">
              <span className="sp-condition-chip">条件注记</span>
              自建机房时，物理环境是前面这些控制共同的承载前提
            </p>
          </div>
          <aside className="sp-note">
            <span className="sp-note-label">处置承接关系</span>
            <p className="sp-note-text">接住异常处置</p>
          </aside>
        </section>

        <div className="sp-brace" aria-hidden>
          <span className="sp-brace-line" />
          <span className="sp-brace-tick is-carry" />
          <span className="sp-brace-tick is-trust" />
          <span className="sp-brace-tick is-response" />
          <span className="sp-brace-label">共同支撑</span>
        </div>
      </div>
    </div>
  );
}
