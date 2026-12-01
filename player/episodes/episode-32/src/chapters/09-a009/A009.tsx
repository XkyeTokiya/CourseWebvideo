import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009.css";
import m003 from "./assets/M003.png";

const STATE_BY_STEP = ["chain-recapped", "outcome-qualified"] as const;

type A009State = (typeof STATE_BY_STEP)[number];

const RINGS = ["编码", "注册", "请求", "解析", "返回"] as const;

export default function A009({ step }: ChapterStepProps) {
  const state: A009State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const qualified = state === "outcome-qualified";

  return (
    <div className={`a9-scene scene-pad a9-${state}`}>
      <header className="a9-head">
        <p className="a9-eyebrow">本期总结</p>
        <h1 className="a9-title">五环相接</h1>
      </header>

      <div className="a9-body">
        <figure className="a9-media">
          <div className="a9-frame">
            <img
              className="a9-img"
              src={m003}
              alt="戴劳保手套的手持扳手靠近泵体铭牌位，工具包敞开"
            />
            <div className="a9-wash" aria-hidden />
            <span className="a9-badge">M003 · 现场图</span>
            <figcaption className="a9-caption">
              <span className="a9-caption-kicker">检修现场</span>
              <span className="a9-caption-main">回到检修需求</span>
            </figcaption>
          </div>
        </figure>

        <section className="a9-sheet">
          <div className="a9-col a9-col-demand">
            <span className="a9-col-tag">01 需求</span>
            <p className="a9-quote">
              满足需求靠的不是一张标签，而是一条首尾相接的链
            </p>
            <span className="a9-demand-note">回到检修人员</span>
          </div>

          <div className="a9-col a9-col-chain">
            <span className="a9-col-tag">02 五环</span>
            <p className="a9-exact">
              编码先确定对象身份，注册让身份进入可解析的管理链条，业务系统按需发起请求，解析系统负责寻找，结果再回到请求方
            </p>
            <div className="a9-rings">
              {RINGS.map((name, i) => (
                <span className="a9-ring" key={name}>
                  <span className="a9-ring-num hero-num">{`0${i + 1}`}</span>
                  <span className="a9-ring-name">{name}</span>
                </span>
              ))}
            </div>
            <p className="a9-support">
              标识编码、解析系统、标识数据通常共同支撑这条链
            </p>
          </div>

          <div className="a9-col a9-col-judge">
            <span className="a9-col-tag">03 成立条件</span>
            <div className={`a9-judge-body${qualified ? " is-on" : ""}`}>
              <div className="a9-neq">
                <span className="a9-neq-side">识别对象</span>
                <span className="a9-neq-mark">≠</span>
                <span className="a9-neq-side">拿到数据 / 服务</span>
              </div>
              <p className="a9-judge-main">五个环节衔接是必要条件</p>
              <p className="a9-judge-sub">
                实际能否获取，还要看数据是否可用和访问条件
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
