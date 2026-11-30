import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A006.css";

const states = [
  "route-set",
  "object-carrier-attached",
  "actions-carried",
  "continuous-connect-judgment",
] as const;

const ROUTE = ["热力", "燃气", "装备制造", "智能模具", "数控机床"] as const;
const OBJECTS = ["温控面板", "热计量表", "电磁阀"] as const;
const ACTIONS = [
  { verb: "采集", text: "温度与供热数据" },
  { verb: "调节", text: "暖气管线压力开关" },
  { verb: "检定", text: "仪表远程计量" },
] as const;

export default function A006({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const attached = step >= 1;
  const actions = step >= 2;
  const judged = step >= 3;

  return (
    <div className="th-scene scene-pad">
      <header className="th-head">
        <h1 className="th-title">热力：对象—UICC—动作</h1>
        <div className="th-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className="th-main">
        <figure className="th-media">
          <div className="th-media-frame">
            <img src={m001} alt="占位图：匿名表计与执行部件的现场语境；教材原图待提供" />
            <span className="th-media-tag">占位图 · 原图待提供</span>
          </div>
          <figcaption className="th-media-cap">匿名表计与执行部件的现场语境</figcaption>
        </figure>

        <section className="th-rail" aria-label={`${state}`}>
          <div className="th-route">
            <span className="th-rail-label">五类场景</span>
            <ol className="th-route-list">
              {ROUTE.map((name, i) => (
                <li className={i < 2 ? "is-current" : ""} key={name}>
                  {name}
                </li>
              ))}
            </ol>
          </div>

          <div className={`th-block th-object${attached ? " is-on" : ""}`}>
            <span className="th-rail-label">对象 · 载体</span>
            <ul className="th-objects">
              {OBJECTS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <div className="th-carrier">
              <span className="th-carrier-name">终端内 UICC</span>
              <span className="th-carrier-sub">通用集成电路卡</span>
            </div>
          </div>

          <div className={`th-block th-actions${actions ? " is-on" : ""}`}>
            <span className="th-rail-label">动作</span>
            <ol className="th-action-list">
              {ACTIONS.map((item) => (
                <li key={item.verb}>
                  <span className="th-verb">{item.verb}</span>
                  <span className="th-action-text">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={`th-judgment${judged ? " is-on" : ""}`}>
            表计和执行部件
            <em>都需要持续连接、远程管理</em>
          </div>
        </section>
      </div>
    </div>
  );
}
