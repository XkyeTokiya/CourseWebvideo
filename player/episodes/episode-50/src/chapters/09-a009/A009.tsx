import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009.css";

const states = [
  "resource-compared",
  "service-compared",
  "management-compared",
] as const;
type A009State = (typeof states)[number];

const DIMENSIONS = [
  {
    id: "D1",
    label: "资源放在哪",
    self: "依托企业自有资源",
    host: "把相关数据和服务交给受托方承载",
  },
  {
    id: "D2",
    label: "服务由谁承载",
    self: "在企业侧完成节点部署",
    host: "由受托部署单位承载相关服务",
  },
  {
    id: "D3",
    label: "管理动作落在哪边",
    self: "面对资源扩展与系统配置",
    host: "完成申请并按服务要求配合审核",
  },
] as const;

export default function A009({ step }: ChapterStepProps) {
  const state: A009State = states[step] ?? states[states.length - 1]!;
  const service = step >= 1;
  const management = step >= 2;

  return (
    <div
      className={`dsc-scene scene-pad${service ? " is-d2" : ""}${management ? " is-d3" : ""}`}
      data-state={state}
    >
      <header className="dsc-head">
        <p className="dsc-kicker">
          <span className="dsc-kicker-mark" aria-hidden />
          四个维度并排看
        </p>
        <h1 className="dsc-title">四维比较：资源、承载、管理、边界</h1>
      </header>

      <div className="dsc-board">
        <div className="dsc-modes">
          <div className="dsc-mode is-self">
            <span className="dsc-mode-mark" aria-hidden />
            <h2>自建</h2>
          </div>
          <span className="dsc-axis">比较维度</span>
          <div className="dsc-mode is-host">
            <h2>托管</h2>
            <span className="dsc-mode-mark" aria-hidden />
          </div>
        </div>

        <div className="dsc-rows">
          <span className="dsc-spine" aria-hidden />
          {DIMENSIONS.map((dimension) => (
            <div className="dsc-row" data-row={dimension.id} key={dimension.id}>
              <div className="dsc-cell is-self">
                <span className="dsc-cell-ghost" aria-hidden>
                  待对照
                </span>
                <p>{dimension.self}</p>
              </div>
              <div className="dsc-dim">
                <span className="dsc-dim-idx">{dimension.id}</span>
                <span className="dsc-dim-label">{dimension.label}</span>
              </div>
              <div className="dsc-cell is-host">
                <span className="dsc-cell-ghost" aria-hidden>
                  待对照
                </span>
                <p>{dimension.host}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="dsc-boundary" aria-hidden={!management}>
          <div className="dsc-boundary-tag">
            <span className="dsc-boundary-idx">D4</span>
            <span className="dsc-boundary-name">边界</span>
          </div>
          <p className="dsc-boundary-text">
            下一步边界：都不能替企业决定前缀申请当期入口
          </p>
        </section>
      </div>
    </div>
  );
}
