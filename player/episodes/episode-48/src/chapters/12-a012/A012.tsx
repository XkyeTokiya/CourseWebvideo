import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A012.css";

const STATE_BY_STEP = [
  "chain-recap",
  "duties-split",
  "common-law",
  "judgment-fixed",
] as const;

const STEPS_OF_CHAIN = [
  {
    key: "01",
    label: "登记编码",
    note: "从一件商品开始",
    chip: "T0",
  },
  {
    key: "02",
    label: "注册 · 业务数据",
    note: "先保证正确、安全、可持续维护",
    chip: "基础",
  },
  {
    key: "03",
    label: "元数据 · 主数据",
    note: "搭描述框架，填对象基础属性",
    chip: "框架",
  },
  {
    key: "04",
    label: "六类数据",
    note: "各按方向分流到上级节点",
    chip: "分流",
  },
] as const;

const DUTIES = [
  {
    side: "企业节点",
    what: "维护两类基础数据，并向上同步",
  },
  {
    side: "二级节点",
    what: "负责接收；注册变更路径承担审核",
  },
  {
    side: "上级节点",
    what: "按方向汇总：二级节点、国家顶级节点",
  },
] as const;

const LAW_PARTS = ["先治理，后上报", "方向清楚，责任才清楚"] as const;

const SPLIT_PARTS = ["内容", "方向", "责任"] as const;

export default function A012({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "chain-recap";
  const stepIndex = STATE_BY_STEP.indexOf(state);
  const dutiesOn = stepIndex >= 1;
  const lawOn = stepIndex >= 2;
  const fixedOn = stepIndex >= 3;

  return (
    <div className={`rc2-scene scene-pad${dutiesOn ? " is-duties" : ""}${lawOn ? " is-law" : ""}${fixedOn ? " is-fixed" : ""}`} data-state={state}>
      <header className="rc2-head">
        <p className="rc2-kicker">总结 · 回到那件商品</p>
        <h1>先治理，后上报</h1>
      </header>

      <div className="rc2-body">
        <figure className="rc2-media">
          <div className="rc2-photo">
            <img src={m004} alt="运维人员并肩站在机架前，一起核对屏幕上的数据记录" />
            <span className="rc2-photo-tag">T0 那件商品</span>
          </div>
          <figcaption className="rc2-cap">
            <span>M004 · 运维协作现场</span>
            <span>回扣开场记录</span>
          </figcaption>
        </figure>

        <div className="rc2-rail">
          <section className="rc2-track rc2-track--recap" aria-label="回扣：从编码到分流">
            <div className="rc2-track-head">
              <span className="rc2-track-tag">回扣</span>
              <p className="rc2-track-title">一条链：从登记编码到分流</p>
            </div>

            <div className="rc2-chain">
              <span className="rc2-chain-spine" aria-hidden />
              {STEPS_OF_CHAIN.map((item, i) => (
                <article
                  key={item.key}
                  className="rc2-node"
                  style={{ "--rc2-i": String(i) } as CSSProperties}
                >
                  <span className="rc2-node-key hero-num">{item.key}</span>
                  <div className="rc2-node-body">
                    <p className="rc2-node-label">{item.label}</p>
                    <p className="rc2-node-note">{item.note}</p>
                  </div>
                  <span className="rc2-node-chip">{item.chip}</span>
                </article>
              ))}
            </div>
          </section>

          {dutiesOn ? (
          <section className="rc2-track rc2-track--duty" aria-label="分工">
            <div className="rc2-track-head">
              <span className="rc2-track-tag is-duty">分工</span>
              <p className="rc2-track-title">谁维护，谁接收，谁审核</p>
            </div>

            <div className="rc2-duties">
              {DUTIES.map((item, i) => (
                <article
                  key={item.side}
                  className="rc2-duty"
                  style={{ "--rc2-i": String(i) } as CSSProperties}
                >
                  <span className="rc2-duty-side">{item.side}</span>
                  <span className="rc2-duty-wire" aria-hidden>
                    <i />
                  </span>
                  <span className="rc2-duty-what">{item.what}</span>
                </article>
              ))}
            </div>
          </section>
          ) : (
            <div className="rc2-slot" aria-hidden>
              <span className="rc2-slot-label">分工 · 待展开</span>
              <span className="rc2-slot-line" />
              <span className="rc2-slot-line is-short" />
            </div>
          )}

          {lawOn ? (
          <section className="rc2-track rc2-track--law" aria-label="共同规律与核心判断">
            <div className="rc2-track-head">
              <span className="rc2-track-tag is-law">规律</span>
              <p className="rc2-track-title">共同规律</p>
            </div>

            <div className="rc2-laws">
              {LAW_PARTS.map((law, i) => (
                <span
                  key={law}
                  className="rc2-law"
                  style={{ "--rc2-i": String(i) } as CSSProperties}
                >
                  {law}
                </span>
              ))}
            </div>

            <p className="rc2-law-goal">
              <span className="rc2-law-goal-label">同一个目标</span>
              六类数据共同服务标识体系可用性
            </p>
          </section>
          ) : (
            <div className="rc2-slot" aria-hidden>
              <span className="rc2-slot-label">规律 · 待提炼</span>
              <span className="rc2-slot-line" />
            </div>
          )}
        </div>
      </div>

      <footer className="rc2-final">
        <span className="rc2-final-skeleton" aria-hidden>
          核心判断 待收束
          <i />
        </span>

        <span className="rc2-final-label">核心判断</span>

        <div className="rc2-split">
          {SPLIT_PARTS.map((part) => (
            <span key={part} className="rc2-split-part">
              {part}
            </span>
          ))}
          <span className="rc2-split-tail">是治理责任</span>
        </div>

        <span className="rc2-neq" aria-hidden>
          ≠
        </span>

        <div className="rc2-plug">
          <span className="rc2-plug-text">一套现成的接口</span>
          <svg className="rc2-plug-slash" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden>
            <line x1="1" y1="4" x2="99" y2="20" pathLength={1} />
          </svg>
        </div>

        <p className="rc2-final-tail">企业节点数据管理才算上了正轨</p>
      </footer>
    </div>
  );
}
