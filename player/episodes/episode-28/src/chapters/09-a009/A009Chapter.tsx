import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/m003.png";
import "./A009Chapter.css";

const ROWS = [
  {
    label: "回到设备",
    text: "业务系统保存它的档案，企业节点把相关对象和信息接入标识体系",
    minStep: 0,
  },
  {
    label: "跨企业查询",
    text: "对方凭标识尝试查找，结果仍取决于数据和访问条件",
    minStep: 1,
  },
  {
    label: "顶级节点",
    text: "体系级统一解析 · 跨层连接 · 备案核验 · 运行感知",
    minStep: 2,
  },
  {
    label: "企业节点",
    text: "把企业对象接入体系，并与内部业务和现场采集衔接",
    minStep: 2,
  },
  {
    label: "两端分工",
    text: "两端职责不同，依靠分层协作共同提供服务",
    minStep: 3,
  },
] as const;

export default function A009Chapter({ step }: ChapterStepProps) {
  return (
    <div className="a9-scene scene-pad" data-step={step}>
      <header className="a9-head">
        <h1 className="a9-title">本期总结：两端分工</h1>
        <span className="a9-head-rule rule" aria-hidden />
      </header>

      <div className="a9-main">
        <figure className="a9-media">
          <div className="a9-frame card">
            <img
              src={m003}
              alt="回到那台设备，工人手持终端站在机器旁"
              draggable={false}
            />
            <span className="a9-fig-tag">回到那台设备</span>
          </div>
        </figure>

        <div className="a9-rows">
          <span className="a9-line" aria-hidden />
          {ROWS.map((row, i) => (
            <div
              className={`a9-row${step >= row.minStep ? " is-on" : ""}${
                i === ROWS.length - 1 ? " is-final" : ""
              }`}
              key={row.label}
            >
              <span className="a9-node" aria-hidden />
              <p className="a9-label">{row.label}</p>
              <p className="a9-text">{row.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
