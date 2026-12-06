import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A005.css";

const states = [
  "parts-named",
  "tag-duty",
  "reader-duty",
  "computer-duty",
  "chain-completeness",
] as const;

const NOTES = [
  {
    index: "01",
    name: "电子标签",
    text: "电子标签（Tag）：附着在被识别对象上，承载标识或必要数据",
  },
  {
    index: "02",
    name: "读写器",
    text: "读写器（Reader）：与标签通信，发出讯号、接收回应",
  },
  {
    index: "03",
    name: "计算机系统",
    text: "计算机系统（Computer System）：接收数据，完成传输和处理",
  },
] as const;

export default function A005({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const judgementOn = phase >= 4;

  return (
    <div className={`cp-scene scene-pad cp-phase-${phase}`}>
      <header className="cp-head">
        <h1 className="cp-title">三个部分，各管一段</h1>
      </header>

      <div className="cp-body">
        <figure className="cp-media">
          <img
            className="cp-media-img"
            src={m002}
            alt="教材原图：图 4-2「RFID 工作原理图」"
          />
          <span className="cp-media-flag cp-media-flag-original">教材原图 · 图4-2</span>
          <figcaption className="cp-media-caption">
            <span className="cp-media-note">教材图 4-2「RFID 工作原理图」原图位</span>
            <span className="cp-media-sub cp-media-sub-original">原始教材证据</span>
          </figcaption>
        </figure>

        <section className="cp-rail" aria-label="三段读图注释">
          <span className="cp-rail-line" aria-hidden>
            <span
              className="cp-rail-fill"
              style={{ height: `${Math.min(100, (phase / 4) * 100)}%` }}
            />
          </span>
          {NOTES.map((note, i) => {
            const revealed = phase >= i + 1;
            const focused = phase === i + 1;
            const dimmed = phase >= 1 && phase <= 3 && !focused;
            return (
              <article
                key={note.index}
                className={`cp-note${revealed ? " is-revealed" : ""}${focused ? " is-focus" : ""}${dimmed ? " is-dim" : ""}`}
              >
                <span className="cp-note-index">{note.index}</span>
                <div className="cp-note-copy">
                  <p className="cp-note-name">{note.name}</p>
                  <p className="cp-note-text">{note.text}</p>
                </div>
              </article>
            );
          })}
        </section>
      </div>

      <div className={`cp-judgment${judgementOn ? " is-on" : ""}`} aria-hidden={!judgementOn}>
        <span className="cp-judgment-tag">判断</span>
        <p className="cp-judgment-text">三个部分缺一个，这条识别链路就不完整</p>
      </div>
    </div>
  );
}
