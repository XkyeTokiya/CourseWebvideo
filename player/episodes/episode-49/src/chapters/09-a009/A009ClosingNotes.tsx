import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A009ClosingNotes.css";

const states = [
  "callback-judgment",
  "auth-then-operation",
  "data-support-noted",
  "takeaway-conditions",
] as const;

const CALLBACK = [
  { name: "接数据", desc: "接上企业已有数据" },
  { name: "管标识", desc: "让标识数据可治理" },
  { name: "撑应用", desc: "让业务应用找到标识数据" },
] as const;

const NOTES = [
  { id: "01", text: "应用先完成身份认证，再调用标识操作" },
  { id: "02", text: "数据模板、数据权限和文件处理等接口为相关数据管理提供支持" },
] as const;

export default function A009ClosingNotes({ step }: ChapterStepProps) {
  const stage = Math.min(Math.max(step, 0), states.length - 1);
  const note1 = stage >= 1;
  const note2 = stage >= 2;
  const takeaway = stage >= 3;

  const sceneClass = [
    "rn-scene",
    "scene-pad",
    takeaway ? "is-takeaway" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={sceneClass}>
      <header className="rn-head">
        <p className="rn-kicker">收束与核对</p>
        <h1 className="rn-title">接数据、管标识、撑应用</h1>
      </header>

      <div className="rn-main">
        <figure className="rn-media">
          <p className="rn-media-head">现场语境 · 企业节点</p>
          <img src={m003} alt="企业节点现场收束语境占位图，真实图片待提供" />
          <figcaption>图片占位，真实素材待提供</figcaption>
        </figure>

        <div className="rn-notes">
          <section className="rn-callback">
            <p className="rn-label">回扣判断</p>
            <ul className="rn-chips">
              {CALLBACK.map((item, index) => (
                <li
                  className="rn-chip card"
                  key={item.name}
                  style={{ "--rn-i": String(index) } as CSSProperties}
                >
                  <span className="rn-chip-name">{item.name}</span>
                  <span className="rn-chip-desc">{item.desc}</span>
                </li>
              ))}
            </ul>
          </section>

          <ol className="rn-reading">
            {NOTES.map((note, index) => {
              const visible = index === 0 ? note1 : note2;
              const focused = stage === index + 1;
              return (
                <li
                  className={`rn-note${visible ? " is-visible" : ""}${
                    focused ? " is-focus" : ""
                  }`}
                  key={note.id}
                  aria-hidden={!visible}
                >
                  <span className="rn-note-idx">{note.id}</span>
                  <p className="rn-note-text">{note.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="rn-takeaway" aria-hidden={!takeaway}>
        <p className="rn-takeaway-label">接入核对</p>
        <p className="rn-takeaway-text">结合具体版本、业务需求和实际部署核对</p>
      </div>
    </div>
  );
}
