import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./Recap.css";
import m003 from "./assets/M003.png";

const states = [
  "scene-restored",
  "layers-recollected",
  "responsibility-settled",
  "judgment-settled",
] as const;

const LAYERS = [
  { key: "目标与方法", note: "决定访问哪里、想干什么" },
  { key: "请求头", note: "回答调用者是谁、数据怎么解释" },
  { key: "请求数据", note: "需要时承载业务输入" },
  { key: "响应", note: "把结果带回来" },
] as const;

export default function Recap({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="sm-scene scene-pad" data-state={state}>
      <h1 className="sm-title">本期总结：四层各司其职</h1>

      <div className="sm-main">
        <figure className="sm-photo">
          <img src={m003} alt="回到同一工位，工程师在双屏前查看内容" />
          <figcaption className="sm-photo-cap">一次请求，是开口说话的全部准备</figcaption>
        </figure>

        <div className="sm-rails">
          <section className="sm-card sm-layers" aria-label="四层回顾">
            <ul className="sm-list">
              {LAYERS.map((layer, index) => (
                <li
                  key={layer.key}
                  className="sm-row"
                  style={{ "--sm-i": index } as CSSProperties}
                >
                  <span className="sm-row-key">{layer.key}</span>
                  <span className="sm-row-note">{layer.note}</span>
                </li>
              ))}
            </ul>
          </section>

          <p className="sm-rail2">
            各部分各司其职；具体哪些必需，要看<strong>实际接口文档</strong>。
          </p>
        </div>
      </div>

      <p className="sm-judge">
        不要用方法名、认证头或内容类型去猜接口的字段和业务结果，一层一层核对，比任何直觉都可靠。
      </p>
    </div>
  );
}
