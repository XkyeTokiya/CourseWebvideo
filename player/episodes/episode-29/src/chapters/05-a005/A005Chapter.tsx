import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/m002.png";
import "./A005Chapter.css";

const states = ["four-systems-diagram", "responsibility-layering"] as const;
type A5State = (typeof states)[number];

const stateByStep: A5State[] = [
  "four-systems-diagram",
  "responsibility-layering",
];

const SYSTEMS = [
  { key: "mgmt", name: "管理体系", duty: "管规则" },
  { key: "func", name: "功能体系", duty: "管基础服务" },
  { key: "app", name: "应用体系", duty: "管应用支撑" },
  { key: "safe", name: "安全保障", duty: "管安全运行" },
] as const;

export default function A005Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const layered = state === "responsibility-layering";

  return (
    <div className="a5-scene scene-pad" data-state={state}>
      <header className="a5-head">
        <h1 className="a5-title">总体架构：四个并列体系</h1>
        <span className="a5-head-rule rule" aria-hidden />
      </header>

      <div className="a5-stage">
        <figure className="a5-figure">
          <img
            src={m002}
            alt="教材图 3-19 二级节点总体架构（占位图，教材原图待提供）"
            draggable={false}
          />
          <figcaption className="a5-figure-tag">
            <span className="a5-tag-label">教材图 3-19</span>
            <span className="a5-tag-note">教材原图待提供 · 当前为占位图</span>
          </figcaption>
        </figure>

        <div className="a5-read">
          <p className="a5-exact">
            二级节点总体架构四个并列部分：管理体系、功能体系、应用体系、安全保障
          </p>

          <ol className={`a5-list${layered ? " is-layered" : ""}`}>
            {SYSTEMS.map((s, i) => (
              <li className="a5-item" key={s.key}>
                <span className="a5-idx">{`0${i + 1}`}</span>
                <span className="a5-name">{s.name}</span>
                <span className="a5-duty">{s.duty}</span>
              </li>
            ))}
          </ol>

          <div className="a5-boundary" aria-hidden={!layered}>
            <p className="a5-boundary-kicker">读图要点</p>
            <p className="a5-boundary-text">
              四者并列，是责任上的分层，不是四个独立的产品，也不是四台固定的设备。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
