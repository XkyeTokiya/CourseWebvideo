import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

const STATE_BY_STEP = [
  "objects-paired",
  "identity-assigned",
  "anchor-bounded",
] as const;

type A002State = (typeof STATE_BY_STEP)[number];

const LATER_STEPS = ["注册", "请求", "解析", "返回"] as const;

function CubeGlyph() {
  return (
    <svg className="a2-glyph" viewBox="0 0 64 64" aria-hidden>
      <path d="M32 7 L55 20 L55 44 L32 57 L9 44 L9 20 Z" />
      <path d="M9 20 L32 33 L55 20 M32 33 L32 57" />
    </svg>
  );
}

function DataGlyph() {
  return (
    <svg className="a2-glyph" viewBox="0 0 64 64" aria-hidden>
      <rect x="8" y="8" width="18" height="18" rx="3" />
      <rect x="38" y="8" width="18" height="18" rx="3" />
      <rect x="8" y="38" width="18" height="18" rx="3" />
      <rect x="38" y="38" width="18" height="18" rx="3" />
      <path d="M26 17 H38 M17 26 V38 M47 26 V38 M26 47 H38" />
    </svg>
  );
}

function FingerprintGlyph() {
  return (
    <svg className="a2-glyph a2-fingerprint" viewBox="0 0 64 64" aria-hidden>
      <path d="M20 42 C15 36 15 27 20 21 C26 14 38 14 44 21" />
      <path d="M25 45 C21 40 21 32 25 27 C30 21 38 21 42 27" />
      <path d="M30 47 C28 43 28 37 30 34 C33 30 38 31 40 35" />
      <path d="M35 49 C35 44 35 40 37 38" />
    </svg>
  );
}

export default function A002({ step }: ChapterStepProps) {
  const state: A002State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const assigned = state !== "objects-paired";
  const anchored = state === "anchor-bounded";

  return (
    <div className={`a2-scene scene-pad a2-${state}`}>
      <header className="a2-head">
        <p className="a2-eyebrow">编码</p>
        <h1 className="a2-title">先把对象认准</h1>
      </header>

      <div className="a2-cards">
        <section className="a2-card a2-objects is-on">
          <div className="a2-card-kicker">
            <span className="a2-card-num hero-num">01</span>
            <span className="a2-card-label">对象</span>
          </div>

          <div className="a2-card-main">
            <div className="a2-object-row">
              <CubeGlyph />
              <p className="a2-exact a2-clause">
                物理实体：机器、产品，
                <br />
                看得见摸得着；
              </p>
            </div>
            <div className="a2-object-row">
              <DataGlyph />
              <p className="a2-exact a2-clause">
                数字对象：数据、算法，
                <br />
                没有实体但同样是谈论的对象
              </p>
            </div>
          </div>

          <div className="a2-card-note">两类对象</div>
        </section>

        <section className={`a2-card a2-assign${assigned ? " is-on" : ""}`}>
          <div className="a2-card-kicker">
            <span className="a2-card-num hero-num">02</span>
            <span className="a2-card-label">分配</span>
          </div>

          <div className="a2-card-main" aria-hidden={!assigned}>
            <div className="a2-stamp" aria-hidden>
              <span className="a2-stamp-ring" />
              <FingerprintGlyph />
              <span className="a2-stamp-word">唯一</span>
            </div>
            <p className="a2-exact a2-exact-assign">
              给每个对象分配一个全球唯一的
              <br />
              标识编码，先把“现在说的是
              <br />
              哪一个对象”定下来
            </p>
          </div>

          <div className="a2-card-note" aria-hidden={!assigned}>
            全球唯一
          </div>
        </section>

        <section className={`a2-card a2-anchor${anchored ? " is-on" : ""}`}>
          <div className="a2-card-kicker">
            <span className="a2-card-num hero-num">03</span>
            <span className="a2-card-label">锚点</span>
          </div>

          <div className="a2-card-main" aria-hidden={!anchored}>
            <div className="a2-anchor-token">
              <FingerprintGlyph />
              <span>身份锚点</span>
            </div>

            <div className="a2-exclusions">
              <span className="a2-not">不是</span>
              <span className="a2-exclusion">业务数据容器</span>
              <span className="a2-exclusion">接口地址</span>
            </div>

            <div className="a2-four">
              <span className="a2-four-label">围绕同一身份</span>
              <div className="a2-four-chips">
                {LATER_STEPS.map((name) => (
                  <span className="a2-four-chip" key={name}>
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="a2-card-note" aria-hidden={!anchored}>
            只负责确定身份
          </div>
        </section>
      </div>
    </div>
  );
}
