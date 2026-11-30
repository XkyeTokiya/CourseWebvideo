import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A009.css";

const states = [
  "object-carrier-attached",
  "actions-listed",
  "emphasis-shifted",
] as const;

const ACTIONS = [
  { name: "设备数据远程采集", note: "" },
  { name: "在线监控", note: "" },
  { name: "作业状态、地理位置查询", note: "向业主" },
] as const;

export default function A009({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const actions = step >= 1;
  const shifted = step >= 2;

  return (
    <div className="as-scene scene-pad" data-state={state}>
      <header className="as-head">
        <h1 className="as-title">装备制造：对象—通信模组—动作</h1>
        <div className="as-head-rule" aria-hidden />
      </header>

      <div className="as-main">
        <figure className="as-media">
          <div className="as-media-frame">
            <img
              src={m003}
              alt="占位图：匿名大型装备与通信模组的现场语境；教材原图待提供"
            />
            <span className="as-media-tag">占位图 · 原图待提供</span>
          </div>
          <figcaption className="as-media-cap">
            匿名大型装备与通信模组的现场语境
          </figcaption>
        </figure>

        <section className="as-rail">
          <article className="as-node as-node-object is-on">
            <span className="as-kicker">01 对象 · 载体</span>
            <p className="as-object">大型装备</p>
            <div className="as-carrier">
              <span className="as-carrier-note">装备内</span>
              <span className="as-carrier-name">通信模组</span>
            </div>
          </article>

          <article className={`as-node as-node-actions${actions ? " is-on" : ""}`}>
            <span className="as-kicker">02 动作</span>
            <ul className="as-actions">
              {ACTIONS.map((item) => (
                <li key={item.name}>
                  <span className="as-dot" aria-hidden />
                  <span className="as-action-name">{item.name}</span>
                  {item.note ? (
                    <span className="as-action-note">{item.note}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </article>

          <article className={`as-shift${shifted ? " is-on" : ""}`}>
            <span className="as-kicker">03 重点</span>
            <p className="as-shift-line">
              <span className="as-shift-from">抄表</span>
              <span className="as-shift-arrow" aria-hidden>
                →
              </span>
              <span className="as-shift-to">设备状态和位置可查询</span>
            </p>
          </article>
        </section>
      </div>
    </div>
  );
}
