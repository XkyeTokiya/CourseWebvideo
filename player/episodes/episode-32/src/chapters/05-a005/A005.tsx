import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";

const STATE_BY_STEP = [
  "lookup-underway",
  "locate-not-guess",
  "result-returned",
  "delivery-bounded",
] as const;

type A005State = (typeof STATE_BY_STEP)[number];

function FingerprintGlyph() {
  return (
    <svg className="a5-glyph" viewBox="0 0 48 48" aria-hidden>
      <path d="M15 31 C12 27 12 20 16 16 C20 11 29 11 33 16" />
      <path d="M19 33 C16 29 16 24 19 20 C23 16 29 16 32 20" />
      <path d="M23 35 C21 32 21 27 23 24 C25 21 29 22 30 25" />
      <path d="M27 37 C27 33 27 30 28 28" />
    </svg>
  );
}

export default function A005({ step }: ChapterStepProps) {
  const state: A005State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const located = state !== "lookup-underway";
  const returned = state === "result-returned" || state === "delivery-bounded";
  const bounded = state === "delivery-bounded";

  return (
    <div className={`a5-scene scene-pad a5-${state}`}>
      <header className="a5-head">
        <p className="a5-eyebrow">解析与返回</p>
        <h1 className="a5-title">定位而不猜</h1>
      </header>

      <div className="a5-cards">
        <section className="a5-card a5-resolve is-on">
          <div className="a5-kicker">
            <span className="a5-num hero-num">01</span>
            <span className="a5-kicker-label">解析</span>
          </div>

          <div className="a5-card-main">
            <div className="a5-diagram" aria-hidden>
              <span className="a5-guess-path" />
              <span className="a5-guess-word">猜</span>
              <span className="a5-guess-no">不是</span>

              <span className="a5-solid-path" />
              <div className="a5-token">
                <FingerprintGlyph />
                <span>目标标识</span>
              </div>
              <div className="a5-target">
                <span>信息</span>
                <span>网络地址</span>
              </div>
              <span className="a5-reg-tag">注册关系 · 依据</span>
            </div>

            <p className="a5-resolve-action">
              通过解析服务，寻找与编码关联的信息和网络地址
            </p>
            <p className="a5-resolve-boundary">
              不是猜对象是什么，而是沿已建立的关系定位
            </p>
          </div>
        </section>

        <section className={`a5-card a5-return${returned ? " is-on" : ""}`}>
          <div className="a5-kicker">
            <span className="a5-num hero-num">02</span>
            <span className="a5-kicker-label">返回</span>
          </div>

          <div className="a5-card-main" aria-hidden={!returned}>
            <div className="a5-return-diagram" aria-hidden>
              <div className="a5-requester">请求方</div>
              <div className="a5-packet">解析结果</div>
              <span className="a5-return-line" />
              <div className="a5-gate">实际访问条件</div>
            </div>

            <p className="a5-return-text">解析结果交还请求方，可据此尝试访问</p>
            <p className="a5-return-sub">能否访问还取决于实际条件</p>
          </div>
        </section>
      </div>

      <div className={`a5-band${bounded ? " is-on" : ""}`} aria-hidden={!bounded}>
        <span className="a5-band-tag">交付边界</span>
        <p className="a5-band-text">
          返回的是解析结果，不是把全部业务数据一次交付完；
          <br />
          一次解析解决的是“怎么找到、怎么接上”；具体能访问哪些数据、哪些服务，由实际业务系统自己的规则决定
        </p>
        <div className="a5-boundary" aria-hidden>
          <span className="a5-boundary-packet">解析结果</span>
          <span className="a5-boundary-neq">≠</span>
          <span className="a5-boundary-all">全部业务数据</span>
        </div>
      </div>
    </div>
  );
}
