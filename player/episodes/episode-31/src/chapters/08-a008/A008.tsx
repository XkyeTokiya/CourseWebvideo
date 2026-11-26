import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A008.css";

/* a008 · A-page A008 — image-with-insight-rail
   outline: S-A008 / multi-entry-funnel
   steps: 1 entries-listed · 2 mainline-unchanged */
const stateByStep = ["entries-listed", "mainline-unchanged"] as const;

type A008State = (typeof stateByStep)[number];

export default function A008Chapter({ step }: ChapterStepProps) {
  const state: A008State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const mainlineOn = state === "mainline-unchanged";

  return (
    <div className="ax-scene scene-pad">
      <div className="ax-grid">
        <div className="ax-left">
          <figure className="ax-media">
            <img
              src={m003}
              alt="M003 占位图：工业现场用移动终端触发一次标识查询，原图待提供"
            />
            <figcaption className="ax-title-plate">入口各不相同，主线不变</figcaption>
          </figure>
        </div>

        <div className={`ax-right${mainlineOn ? " is-on" : ""}`}>
          <p className="ax-sentence">
            发起这类查询的可以是<span className="ax-name">企业信息系统</span>、<span className="ax-name">工业互联网平台</span>，也可以是<span className="ax-name">工业互联网 APP</span>
          </p>

          <span className="ax-drop" aria-hidden />

          <div className="ax-mainline">
            <span className="ax-mainline-kicker">主线不变</span>
            <span className="ax-mainline-text">都是递归节点代表客户端，把查询做完</span>
          </div>
        </div>
      </div>
    </div>
  );
}
