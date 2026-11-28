import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m005 from "./assets/M005.png";
import "./A011.css";

const states = ["batch-question", "conditional-capability", "bounded-capability"] as const;

export default function A011({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const conditionOn = phase >= 1;
  const limitOn = phase >= 2;

  return (
    <div className={`ml-scene scene-pad ml-phase-${phase}`}>
      <header className="ml-head">
        <h1 className="ml-title">一次识读，多个标签</h1>
      </header>

      <div className="ml-body">
        <figure className="ml-media">
          <img
            className="ml-media-img"
            src={m005}
            alt="多个周转箱同时处在识读区域内的场景占位图（M005，原始素材待提供）"
          />
          <figcaption className="ml-media-caption">
            <span className="ml-media-badge">占位图 · 原图待提供</span>
            <span className="ml-media-note">多个周转箱同处一个识读区域</span>
          </figcaption>
        </figure>

        <section className="ml-cards" aria-label="多标签读取的问题、条件与边界">
          <article className="ml-card ml-card--question">
            <span className="ml-card-tag">问题</span>
            <p className="ml-card-title">
              同一识读区域里出现多个标签，怎样在一次识读中拿到一批信息？
            </p>
          </article>

          <article
            className={`ml-card ml-card--condition${conditionOn ? " is-on" : ""}`}
            aria-hidden={!conditionOn}
          >
            <span className="ml-card-tag">条件</span>
            <p className="ml-card-title">
              支持相应协议与多标签处理的系统，可以逐个识别并汇总结果
            </p>
            <p className="ml-card-note">不需要操作员一件一件对准</p>
          </article>

          <article
            className={`ml-card ml-card--limit${limitOn ? " is-on" : ""}`}
            aria-hidden={!limitOn}
          >
            <span className="ml-card-tag">边界</span>
            <p className="ml-card-title">不保证所有系统一次读全</p>
            <p className="ml-card-note">实际效果取决于标签、设备、配置和现场条件</p>
          </article>
        </section>
      </div>
    </div>
  );
}
