import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";
import m002 from "./assets/M002.png";

const STATE_BY_STEP = ["three-elements-read", "common-pattern-bounded"] as const;

type A006State = (typeof STATE_BY_STEP)[number];

const ELEMENTS = [
  {
    name: "标识编码",
    role: "负责唯一识别对象",
  },
  {
    name: "解析系统",
    role: "根据编码，查询目标对象的网络位置或相关信息",
  },
  {
    name: "标识数据",
    role: "为数据管理、产业链价值链的数据流通，以及数据增值服务，提供内容基础",
  },
] as const;

export default function A006({ step }: ChapterStepProps) {
  const state: A006State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const bounded = state === "common-pattern-bounded";

  return (
    <div className={`a6-scene scene-pad a6-${state}`}>
      <header className="a6-head">
        <p className="a6-eyebrow">三样要素</p>
        <h1 className="a6-title">支撑链条的三样要素</h1>
      </header>

      <div className="a6-body">
        <figure className="a6-figure">
          <div className="a6-photo">
            <img
              className="a6-img"
              src={m002}
              alt="教材图 3-27 的占位图，教材原图待提供"
            />
            <div className="a6-wash" aria-hidden />
            <div className="a6-figure-label">
              <span className="a6-figure-kicker">教材图 3-27</span>
              <span className="a6-figure-main">原图待提供</span>
              <span className="a6-figure-note">
                占位图仅占位，不代表教材原图
              </span>
            </div>
          </div>
          <figcaption className="a6-caption">
            教材证据 E007 · 原图位置，待提供
          </figcaption>
        </figure>

        <div className="a6-notes">
          <p className="a6-exact">
            三样东西：标识编码、解析系统，还有标识数据
          </p>

          <div className="a6-rows">
            {ELEMENTS.map((item, i) => (
              <div className="a6-row" key={item.name}>
                <span className="a6-row-num hero-num">{`0${i + 1}`}</span>
                <div className="a6-row-body">
                  <span className="a6-row-name">{item.name}</span>
                  <p className="a6-row-role">{item.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={`a6-boundary${bounded ? " is-on" : ""}`}>
            <span className="a6-boundary-stamp">通常</span>
            <p className="a6-boundary-text">
              常见的组织方式，不是所有标识创新应用都必须采用同一套产品架构
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
