import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";

const STATE_BY_STEP = ["framework-vs-object", "source-and-extension", "object-data-formed"] as const;

const DIMENSIONS = ["01", "02", "03"] as const;
const ATTRIBUTES = ["01", "02", "03"] as const;

export default function A005({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "framework-vs-object";

  return (
    <div className="fw-scene scene-pad" data-state={state}>
      <header className="fw-head">
        <p className="fw-kicker">元数据 · 主数据</p>
        <h1>元数据搭框架，主数据填内容</h1>
      </header>

      <div className="fw-compare">
        <section className="fw-panel card fw-panel--meta" aria-label="元数据">
          <div className="fw-panel-head">
            <span className="fw-panel-name">元数据</span>
            <span className="fw-panel-tag">描述框架</span>
          </div>
          <div className="fw-framework" aria-hidden>
            <span className="fw-framework-label">登记维度</span>
            <div className="fw-dims">
              {DIMENSIONS.map((dimension, index) => (
                <span
                  key={dimension}
                  className="fw-dim"
                  style={{ "--fw-i": String(index) } as CSSProperties}
                >
                  <i>维度</i>
                  <b className="hero-num">{dimension}</b>
                </span>
              ))}
            </div>
          </div>
          <p className="fw-panel-note">规定登记对象时要记录哪些维度</p>
        </section>

        <section className="fw-panel card fw-panel--master" aria-label="主数据">
          <div className="fw-panel-head">
            <span className="fw-panel-name">主数据</span>
            <span className="fw-panel-tag is-warm">对象基础信息</span>
          </div>
          <div className="fw-object" aria-hidden>
            <span className="fw-object-label">对象基础属性</span>
            <div className="fw-attrs">
              {ATTRIBUTES.map((attribute, index) => (
                <span
                  key={attribute}
                  className="fw-attr"
                  style={{ "--fw-i": String(index) } as CSSProperties}
                >
                  <i />
                </span>
              ))}
            </div>
          </div>
          <span className="fw-stamp" aria-hidden>
            已形成
          </span>
          <p className="fw-panel-note">依维度组织的对象基础信息</p>
        </section>
      </div>

      <div className="fw-bottom">
        <span className="fw-ghost" aria-hidden>
          来源与形成
        </span>

        <div className="fw-source">
          <span className="fw-bottom-label">元数据来源</span>
          <div className="fw-track">
            <div className="fw-node" style={{ "--fw-i": "0" } as CSSProperties}>
              <b>国家顶级节点</b>
              <span>发布核心 / 行业元数据</span>
            </div>
            <span className="fw-arrow" aria-hidden />
            <div className="fw-node" style={{ "--fw-i": "1" } as CSSProperties}>
              <b>二级节点</b>
              <span>同步来源</span>
            </div>
            <span className="fw-arrow" aria-hidden />
            <div className="fw-node" style={{ "--fw-i": "2" } as CSSProperties}>
              <b>企业节点</b>
              <span>从二级节点同步</span>
            </div>
          </div>
          <span className="fw-extend">行业按需扩展元数据项并申请更新</span>
        </div>

        <div className="fw-form">
          <span className="fw-bottom-label">形成路径</span>
          <p className="fw-form-text">企业依据核心元数据填写对象基础属性</p>
          <p className="fw-form-result">形成主数据</p>
        </div>
      </div>
    </div>
  );
}
