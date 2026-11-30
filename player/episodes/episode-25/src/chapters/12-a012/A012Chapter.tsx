import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A012Chapter.css";
import m004 from "./assets/m004.png";

const states = [
  "duties-recapped",
  "attributes-events-recapped",
  "shared-picture-concluded",
] as const;

const DUTIES = ["标识编码 · 身份", "解析记录 · 位置", "对象数据 · 内容"] as const;

export default function A012Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);
  const faces = shown >= 1;
  const concluded = shown >= 2;

  return (
    <div className="a12-scene scene-pad" data-state={state}>
      <header className="a12-head">
        <h1 className="a12-title">
          本期总结：<em>一条链，两面画像</em>
        </h1>
        <div className="rule a12-head-rule" />
      </header>

      <div className="a12-main">
        <div className="a12-rails">
          <section className="a12-recap a12-recap-a">
            <p className="a12-recap-tag">一条链</p>
            <div className="a12-duty-row">
              {DUTIES.map((duty, index) => (
                <span
                  key={duty}
                  className="a12-duty"
                  style={{ "--a12-i": index } as CSSProperties}
                >
                  {duty}
                </span>
              ))}
            </div>
            <p className="a12-recap-note">分工各自清楚，不互相顶替</p>
          </section>

          <section className={`a12-recap a12-recap-b${faces ? " is-on" : ""}`}>
            <p className="a12-recap-tag a12-recap-tag-accent">两面画像</p>
            <div className="a12-face-row">
              <div className="a12-face">
                <p className="a12-face-name">属性</p>
                <p className="a12-face-line">刻画特征、主体和位置</p>
              </div>
              <span className="a12-face-link" aria-hidden="true" />
              <div className="a12-face">
                <p className="a12-face-name">事件</p>
                <p className="a12-face-line">记录行为与变化</p>
              </div>
            </div>
          </section>
        </div>

        <figure className="a12-media">
          <div className="a12-shot card">
            <img src={m004} alt="回到发动机情境的收束落点（占位图，原图待提供）" />
            <span className="a12-photo-tag">现场图 · 原图待提供</span>
          </div>
          <figcaption className="a12-media-cap">回到这台发动机：把描述补完整</figcaption>
        </figure>
      </div>

      <footer className={`a12-judge${concluded ? " is-on" : ""}`}>
        <span className="a12-judge-mark" aria-hidden="true" />
        身份、寻址和描述相互配合，才能组织出不同系统可以共同理解的对象画像
      </footer>
    </div>
  );
}
