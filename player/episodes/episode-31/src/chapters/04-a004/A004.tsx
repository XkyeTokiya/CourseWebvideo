import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A004.css";

/* a004 · A-page A004 — image-with-reading-notes
   outline: S-A004 / persistent-media-reading
   steps: 1 trip-started · 2 top-level-asked · 3 next-stop-only */
const stateByStep = ["trip-started", "top-level-asked", "next-stop-only"] as const;

type A004State = (typeof stateByStep)[number];

const NOTES = [
  {
    no: "01",
    title: "交给递归系统",
    body: "应用系统通过解析客户端，把请求交到递归解析服务系统手上。",
  },
  {
    no: "02",
    title: "向顶级发起解析查询",
    body: "递归系统分析请求后，向国家顶级解析服务节点系统发起解析查询。",
  },
  {
    no: "03",
    title: "返回二级节点地址",
    body: "顶级节点的答复是一串地址信息，指向二级解析服务节点。",
  },
] as const;

export default function A004Chapter({ step }: ChapterStepProps) {
  const state: A004State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const active = stateByStep.indexOf(state);
  const cautionOn = state === "next-stop-only";

  return (
    <div className="af-scene scene-pad">
      <header className="af-head">
        <h1 className="af-title">教材流程图：前三步</h1>
        <div className="rule af-rule" />
      </header>

      <div className="af-main">
        <figure className="af-figure">
          <img
            src={m002}
            alt="M002 占位图：教材图 3-25「标识递归解析流程」，教材原图待提供"
          />
          <figcaption className="af-cap">
            <span className="af-cap-name">教材图 3-25　标识递归解析流程</span>
            <span className="af-cap-status">原图待提供</span>
          </figcaption>
        </figure>

        <div className="af-notes">
          {NOTES.map((n, i) => (
            <article
              key={n.no}
              className={`af-note${i === active ? " is-active" : ""}${i < active ? " is-past" : ""}`}
            >
              <span className="af-note-no">{n.no}</span>
              <div className="af-note-text">
                <p className="af-note-title">{n.title}</p>
                <p className="af-note-body">{n.body}</p>
              </div>
            </article>
          ))}

          <p className={`af-key${cautionOn ? " is-on" : ""}`}>
            这里返回的只是下一站的地址，不是企业应用数据。
          </p>
        </div>
      </div>
    </div>
  );
}
