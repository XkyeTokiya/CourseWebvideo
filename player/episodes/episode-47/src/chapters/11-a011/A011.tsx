import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A011.css";
import m004 from "./assets/m004.png";

const states = ["chain-recap", "common-pattern", "boundary-judgment"] as const;

const ROLES = [
  { no: "01", name: "注册", line: "建立身份关联", handoff: "交给解析" },
  { no: "02", name: "解析", line: "引向数据位置", handoff: "交给业务" },
  { no: "03", name: "业务管理", line: "落进真实环节", handoff: "交给数据" },
  { no: "04", name: "数据管理", line: "管住一路记录", handoff: "交给监测" },
  { no: "05", name: "运行监测", line: "盯住整条链", handoff: "回看全线" },
] as const;

const BOUNDARIES = ["某一个产品界面", "一张固定功能清单"] as const;

export default function A011Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stateIndex = states.indexOf(state);
  const patternOn = stateIndex >= 1;
  const boundaryOn = stateIndex >= 2;

  return (
    <div className={`a11-scene scene-pad${patternOn ? " is-pattern" : ""}${boundaryOn ? " is-boundary" : ""}`}>
      <header className="a11-head">
        <p className="a11-kicker">总结 · 一条链与职责边界</p>
        <h1 className="a11-title">功能链，也是职责边界</h1>
      </header>

      <div className="a11-body">
        <figure className="a11-media">
          <div className="a11-photo">
            <img src={m004} alt="车间里的一台设备，机身上贴着标识铭牌，旁边是巡检人员" />
          </div>
          <figcaption className="a11-cap">
            <span>M004 · 开头的那台设备</span>
            <span>回扣开场现场</span>
          </figcaption>
        </figure>

        <section className="a11-chain" aria-label="五项职责回看">
          <div className="a11-chain-head">
            <span className="a11-chain-label">一条链，不是一个编码</span>
            <span className="a11-chain-note">按开场顺序回看</span>
          </div>

          <span className="a11-chain-sub">五项职责围绕同一个对象依次咬合</span>

          <div className="a11-links">
            {ROLES.map((role, i) => (
              <article
                key={role.no}
                className="a11-link"
                style={{ "--a11-i": String(i) } as CSSProperties}
              >
                <span className="a11-link-no hero-num">{role.no}</span>
                <span className="a11-link-name">{role.name}</span>
                <span className="a11-link-line">{role.line}</span>
                <span className="a11-link-handoff" aria-hidden>
                  <i />
                  {role.handoff}
                </span>
              </article>
            ))}
          </div>
        </section>

        <aside className="a11-notes" aria-label="共同规律与职责边界">
          <section className={`a11-note a11-note1${patternOn ? " is-on" : ""}`}>
            <span className="a11-note-tag">共同规律</span>
            <div className="a11-span">
              <span className="a11-span-end">身份建立</span>
              <span className="a11-span-line" aria-hidden>
                <i />
              </span>
              <span className="a11-span-end">运行反馈</span>
            </div>
            <p className="a11-note-text">围绕同一个对象，少一环链条就断</p>
          </section>

          <section className={`a11-note a11-note2${boundaryOn ? " is-on" : ""}`}>
            <span className="a11-note-tag is-boundary">职责边界</span>
            <div className="a11-bound">
              <p className="a11-bound-on">功能框架</p>
              <span className="a11-bound-vs" aria-hidden>
                ≠
              </span>
              <div className="a11-bound-offs">
                {BOUNDARIES.map((item) => (
                  <span key={item} className="a11-bound-off">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
