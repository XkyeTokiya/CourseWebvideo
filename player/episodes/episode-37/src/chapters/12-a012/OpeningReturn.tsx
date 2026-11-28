import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./OpeningReturn.css";
import m004 from "./assets/M004.png";

const stateByStep = [
  "connections-callback",
  "carrier-positioned",
  "boundaries-settled",
] as const;

const BOUNDARIES = ["不是完整终端", "不是通信模组", "不是注册平台", "主动能力 ≠ 注册完成"] as const;

export default function OpeningReturn({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`or-scene scene-pad is-${state}`}>
      <header className="or-header">
        <p className="or-kicker">回到开场</p>
        <h1 className="or-title">两种连接方式，一种卡载体</h1>
      </header>

      <figure className="or-banner card">
        <img src={m004} alt="回扣开场的工业现场语境（占位图，正式素材待提供）" />
        <span className="or-banner-tag">回扣现场 · 占位图</span>
        <div className="or-banner-copy">
          <p className="or-banner-label">开场那句疑问</p>
          <p className="or-banner-question">现场的终端，到底是谁？</p>
        </div>
        <p className="or-banner-tagline">把边界立住，主动载体这一环就站住了。</p>
      </figure>

      <div className="or-rails">
        <section className="or-rail">
          <header className="or-rail-head">
            <span className="or-rail-no hero-num">01</span>
            <p className="or-rail-name">两种连接方式</p>
          </header>
          <ul className="or-rail-list">
            <li>
              <span className="or-mode">被动</span>
              靠外部读写设备触发
            </li>
            <li>
              <span className="or-mode is-active">主动</span>
              经自身或配套终端通信能力发起连接
            </li>
          </ul>
        </section>

        <section className="or-rail">
          <header className="or-rail-head">
            <span className="or-rail-no hero-num">02</span>
            <p className="or-rail-name">共同完成的事</p>
          </header>
          <ul className="or-rail-list">
            <li>
              <span className="or-mode">身份</span>
              与安全材料一起进入设备内部
            </li>
            <li>
              <span className="or-mode">两种方式</span>
              各自成立，对应不同连接方式
            </li>
          </ul>
        </section>

        <section className="or-rail or-rail-uicc">
          <header className="or-rail-head">
            <span className="or-rail-no hero-num">03</span>
            <p className="or-rail-name">UICC 的位置</p>
          </header>
          <p className="or-uicc-line">承载工业标识应用的卡载体，在卡应用区承载应用，处在设备到平台链的载体层。</p>
          <p className="or-uicc-duty">负责承载应用和安全材料，并可通过终端主动发起通信请求。</p>
          <div className="or-boundaries">
            {BOUNDARIES.map((item, index) => (
              <span
                key={item}
                className="or-boundary"
                style={{ "--or-i": String(index) } as CSSProperties}
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
