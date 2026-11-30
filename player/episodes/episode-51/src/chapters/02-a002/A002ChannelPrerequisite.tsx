import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002ChannelPrerequisite.css";

const states = ["channels-anchored", "account-prerequisite"] as const;

const CHANNELS = [
  {
    id: "01",
    name: "所属二级节点单位",
    action: "向所属二级节点单位提出申请",
  },
  {
    id: "02",
    name: "相关服务渠道",
    action: "也可以通过相关服务渠道提交",
  },
] as const;

export default function A002ChannelPrerequisite({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const prerequisiteOn = phase >= 1;

  return (
    <div className={`ch-scene scene-pad ch-phase-${phase}`}>
      <header className="ch-head">
        <div className="ch-head-main">
          <p className="ch-kicker">从哪里进入 · 申请方向</p>
          <h1 className="ch-title">
            渠道方向与<em>账号前置</em>
          </h1>
        </div>
        <p className="ch-head-note">两条进入方向</p>
      </header>

      <div className="rule ch-head-rule" />

      <div className="ch-board">
        <section className="ch-anchor" aria-label="申请企业前缀">
          <span className="ch-anchor-kicker">正式提出申请</span>
          <span className="ch-anchor-name">申请企业前缀</span>
        </section>

        <ul className="ch-ports">
          {CHANNELS.map((channel, i) => (
            <li
              key={channel.id}
              className="ch-port"
              style={{ "--ch-i": String(i) } as CSSProperties}
            >
              <span className="ch-port-route" aria-hidden />
              <div className="ch-port-head">
                <span className="ch-port-id hero-num">{channel.id}</span>
                <span className="ch-port-tag">进入渠道</span>
              </div>
              <p className="ch-port-name">{channel.name}</p>
              <p className="ch-port-action">{channel.action}</p>
            </li>
          ))}
        </ul>

        <section className="ch-assoc" aria-label="渠道的共同留意点">
          <p className="ch-assoc-kicker">要留意</p>
          <p className="ch-assoc-text">渠道背后的责任归属与申请方向</p>
        </section>

        <section className={`ch-base${prerequisiteOn ? " is-on" : ""}`} aria-label="正式申请的前置环节">
          <div className="ch-base-head">
            <span className="ch-base-tag">前置环节</span>
            <span className="ch-base-stamp">先注册 · 后申请</span>
          </div>
          <p className="ch-base-title">企业账号注册是正式申请的前置环节</p>
          <p className="ch-base-sub">这一步做在前面，后面的申请才有依托</p>
        </section>
      </div>
    </div>
  );
}
