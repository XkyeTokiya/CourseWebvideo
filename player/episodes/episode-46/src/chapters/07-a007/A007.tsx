import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A007.css";

const STATE_BY_STEP = [
  "self-built-condition",
  "entrusted-boundary",
  "protection-items",
  "site-operations",
] as const;
type A7State = (typeof STATE_BY_STEP)[number];

const PROTECTIONS = [
  "物理访问控制",
  "防盗窃与防破坏",
  "防雷击",
  "防火",
  "防水防潮",
  "电磁防护",
] as const;

const SITE_OPS = ["访问授权", "出入登记", "视频监控", "线路与周边巡查", "登记与巡查记录"] as const;

export default function A007({ step }: ChapterStepProps) {
  const state: A7State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const entrustedVisible = state !== "self-built-condition";
  const protectionsVisible =
    state === "protection-items" || state === "site-operations";
  const siteVisible = state === "site-operations";

  return (
    <div
      className={`pe-scene scene-pad${entrustedVisible ? " is-entrusted" : ""}${
        protectionsVisible ? " is-protections" : ""
      }${siteVisible ? " is-site" : ""}`}
    >
      <header className="pe-head">
        <p className="pe-layer">
          <span className="pe-num hero-num">07</span>
          物理与环境
        </p>
        <h2 className="pe-title">自建与委托的现场条件</h2>
        <span className="pe-head-rule" aria-hidden />
        <p className="pe-head-note">机房等承载设施</p>
      </header>

      <figure className="pe-media">
        <div className="pe-frame">
          <img
            className="pe-photo"
            src={m003}
            alt="匿名机房巡查现场的占位图，正式配图待提供"
          />
          <span className="pe-frame-tag">M003 · 机房巡查现场占位图</span>
          <span className="pe-frame-flag">正式配图待提供</span>
          <span className="pe-frame-cap">机房等承载设施的现场条件</span>
        </div>
      </figure>

      <div className="pe-branches">
        <section className="pe-branch is-self">
          <div className="pe-branch-head">
            <span className="pe-branch-idx">01</span>
            <p className="pe-branch-title">自建机房</p>
          </div>
          <p className="pe-branch-text">节点方需要落实相应的物理与环境防护</p>
          <div className="pe-protections">
            {PROTECTIONS.map((item, index) => (
              <div
                className="pe-protection"
                key={item}
                style={{ "--pe-i": String(index) } as CSSProperties}
              >
                <span className="pe-protection-idx">{`0${index + 1}`}</span>
                <span className="pe-protection-name">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className={`pe-branch is-entrusted${entrustedVisible ? "" : " is-empty"}`}>
          <div className="pe-branch-body">
            <div className="pe-branch-head">
              <span className="pe-branch-idx">02</span>
              <p className="pe-branch-title">委托部署</p>
            </div>
            <p className="pe-branch-text">
              也要落实相应防护，并由相关各方明确实际执行和责任边界
            </p>
            <div className="pe-boundary">
              <span className="pe-boundary-chip">实际执行</span>
              <span className="pe-boundary-link" aria-hidden />
              <span className="pe-boundary-chip is-accent">责任边界</span>
            </div>
          </div>
        </section>
      </div>

      <div className="pe-site">
        <span className="pe-site-label">现场管理</span>
        <ul className="pe-site-items">
          {SITE_OPS.map((item) => (
            <li className="pe-site-item" key={item}>
              <i aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
