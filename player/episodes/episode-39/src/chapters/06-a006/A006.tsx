import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";

const STATE_BY_STEP = ["prefix-scope-marked", "uniqueness-boundary-drawn"] as const;
type A006State = (typeof STATE_BY_STEP)[number];

export default function A006({ step }: ChapterStepProps) {
  const state: A006State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const boundary = state === "uniqueness-boundary-drawn";

  return (
    <div className={`a6-scene scene-pad${boundary ? " is-boundary" : ""}`}>
      <header className="a6-head">
        <div className="a6-title-block">
          <p className="a6-kicker">
            <span className="a6-kicker-mark" aria-hidden />
            数据上报 · 前缀与标识
          </p>
          <h1 className="a6-title">前缀能证明什么</h1>
        </div>
        <div className="a6-head-mark">
          <span className="a6-head-dot" aria-hidden />
          <span>前缀随数据 · 只标范围</span>
        </div>
      </header>

      <div className="a6-main">
        <section className="a6-band a6-band-data" aria-label="前缀与数据一起送出">
          <div className="a6-band-main">
            <div className="a6-band-label">
              <span className="a6-band-idx hero-num">01</span>
              <span>前缀随数据送出</span>
            </div>
            <div className="a6-pipeline">
              <div className="a6-ticket">
                <span className="a6-ticket-label">数据</span>
                <span className="a6-prefix-chip">前缀</span>
              </div>
              <span className="a6-arrow" aria-hidden>
                <span className="a6-arrow-line" />
                <span className="a6-arrow-head" />
              </span>
              <div className="a6-cloud">
                <span className="a6-cloud-dot" aria-hidden />
                业务云平台
              </div>
            </div>
          </div>
          <aside className="a6-side">
            <span className="a6-side-kicker">方案</span>
            <p>可能把主动标识号的前缀，与数据一起送出</p>
          </aside>
        </section>

        <section className="a6-band a6-band-scope" aria-label="前缀帮助识别标识范围">
          <div className="a6-band-main">
            <div className="a6-band-label">
              <span className="a6-band-idx hero-num">02</span>
              <span>作用范围</span>
            </div>
            <div className="a6-scope-visual">
              <span className="a6-prefix-chip is-solid">前缀</span>
              <span className="a6-scope-link" aria-hidden />
              <div className="a6-scope-ring">
                <span className="a6-scope-id" />
                <span className="a6-scope-id" />
                <span className="a6-scope-id" />
                <span className="a6-scope-caption">同一标识范围</span>
              </div>
            </div>
          </div>
          <aside className="a6-side">
            <span className="a6-side-kicker">作用</span>
            <p>帮助识别数据所属的标识范围</p>
          </aside>
        </section>

        <section className={`a6-boundary${boundary ? " is-on" : ""}`} aria-label="前缀的唯一性边界">
          {boundary ? (
            <>
              <div className="a6-boundary-main">
                <span className="a6-boundary-label">唯一性边界</span>
                <p className="a6-boundary-exact">
                  要区分具体设备或数据对象，还需要完整标识以及系统约定的关联关系
                </p>
                <div className="a6-boundary-needs">
                  <span>完整标识</span>
                  <span className="a6-plus">+</span>
                  <span>系统约定的关联关系</span>
                  <span className="a6-arrow-inline" aria-hidden>
                    →
                  </span>
                  <strong>具体设备 / 数据对象</strong>
                </div>
                <p className="a6-boundary-stamp">不能只凭前缀就认定数据具有唯一标识</p>
              </div>
              <aside className="a6-side a6-side-boundary">
                <span className="a6-side-kicker">边界</span>
                <p>前缀只标注范围，不是唯一性证明</p>
              </aside>
            </>
          ) : (
            <div className="a6-boundary-pending">
              <span className="a6-boundary-label is-pending">唯一性边界</span>
              <span className="a6-boundary-pending-text">前缀足够吗？待判断</span>
              <span className="a6-boundary-pending-dots" aria-hidden>
                ···
              </span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
