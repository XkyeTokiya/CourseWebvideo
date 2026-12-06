import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A011.css";
import m004 from "./assets/M004.png";

const ACCENT_STEP = 4;

const states = [
  "return-anchored",
  "self-build-recap",
  "custody-recap",
  "common-rule",
] as const;
type A011State = (typeof states)[number];

const RAILS = [
  {
    id: "self",
    no: "01",
    label: "自建",
    lead: "资源放在企业自己手里",
    points: ["带宽、存储、计算支撑未来一定时期业务发展", "支持弹性扩展"],
    tail: "按所用软件版本完成安装、配置与节点对接",
  },
  {
    id: "host",
    no: "02",
    label: "托管",
    lead: "数据和服务交给受托方承载",
    points: ["受托部署单位应加强数据管理、保障企业权益"],
    tail: "企业按服务提供方要求完成托管申请和审核",
  },
] as const;

const SHARED = {
  no: "03",
  label: "共同规律",
  text: "建设和运营的每一步，都落在资源安排与责任承接上，没有一步可以悬空",
} as const;

export default function A011({ step }: ChapterStepProps) {
  const state: A011State = states[step] ?? states[states.length - 1]!;
  const selfOn = step >= 1;
  const hostOn = step >= 2;
  const ruleOn = step >= 3;

  if (step === ACCENT_STEP) {
    return (
      <div className="rcr-accent scene-pad">
        <p className="rcr-accent-kicker">收束 · 最终依据</p>
        <p className="rcr-accent-statement">
          模式怎么选，依据的是
          <br />
          企业<em>自己的资源条件</em>和<em>当期的正式要求</em>。
        </p>
      </div>
    );
  }

  return (
    <div
      className={`rcr-scene scene-pad${selfOn ? " is-self" : ""}${hostOn ? " is-host" : ""}${ruleOn ? " is-rule" : ""}`}
      data-state={state}
    >
      <header className="rcr-head">
        <p className="rcr-kicker">
          <span className="rcr-kicker-mark" aria-hidden />
          回到资源与责任
        </p>
        <h1 className="rcr-title">两条路，各自落在资源与责任上</h1>
      </header>

      <div className="rcr-body">
        <figure className="rcr-media">
          <div className="rcr-media-frame card">
            <img
              src={m004}
              alt="企业会议室里，两名评估者在白板前对照议题讨论"
            />
            <span className="rcr-media-tag">回到开场</span>
          </div>
          <figcaption className="rcr-media-caption">
            <span className="rcr-media-line" aria-hidden />
            开场那家站在岔路口的企业
          </figcaption>
        </figure>

        <div className="rcr-rail">
          <span className="rcr-spine" aria-hidden />

          {RAILS.map((rail, i) => {
            const on = i === 0 ? selfOn : hostOn;
            return (
              <article
                className="rcr-band"
                data-band={rail.id}
                key={rail.id}
                aria-hidden={!on}
                style={{ "--rcr-i": String(i) } as CSSProperties}
              >
                <div className="rcr-band-body" aria-hidden={!on}>
                  <header className="rcr-band-head">
                    <span className="rcr-band-no hero-num">{rail.no}</span>
                    <span className="rcr-band-label">{rail.label}</span>
                    <span className="rcr-band-io">资源 · 责任</span>
                  </header>
                  <p className="rcr-band-lead">{rail.lead}</p>
                  <ul className="rcr-band-list">
                    {rail.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="rcr-band-tail">{rail.tail}</p>
                </div>
                <span className="rcr-band-ghost" aria-hidden>
                  <b>{rail.no}</b>
                  <em>待回扣</em>
                </span>
              </article>
            );
          })}

          <article
            className="rcr-band is-rule"
            data-band="rule"
            aria-hidden={!ruleOn}
          >
            <div className="rcr-band-body" aria-hidden={!ruleOn}>
              <header className="rcr-band-head">
                <span className="rcr-band-no hero-num">{SHARED.no}</span>
                <span className="rcr-band-label">{SHARED.label}</span>
              </header>
              <p className="rcr-rule-text">{SHARED.text}</p>
            </div>
            <span className="rcr-band-ghost" aria-hidden>
              <b>{SHARED.no}</b>
              <em>待收束</em>
            </span>
          </article>
        </div>
      </div>
    </div>
  );
}
