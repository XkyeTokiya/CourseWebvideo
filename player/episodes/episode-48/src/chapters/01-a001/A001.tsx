import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001.css";

const STATE_BY_STEP = ["record-anchored", "gap-exposed", "question-forward"] as const;

const RECORDS = ["注册记录", "业务记录"] as const;
const REQUIREMENTS = ["正确", "安全", "可持续维护"] as const;

function ManageIcon() {
  return (
    <svg className="aq-q-icon" viewBox="0 0 48 48" aria-hidden>
      <path d="M8 14h32M8 24h32M8 34h32" />
      <circle cx="16" cy="14" r="4" />
      <circle cx="32" cy="24" r="4" />
      <circle cx="20" cy="34" r="4" />
    </svg>
  );
}

function ReportIcon() {
  return (
    <svg className="aq-q-icon" viewBox="0 0 48 48" aria-hidden>
      <path d="M24 38V12M24 12l-9 9M24 12l9 9" />
      <path d="M10 38h28" />
      <path d="M34 30c2.5-2.5 2.5-6.5 0-9M39 26c4-4 4-10 0-14" />
    </svg>
  );
}

function QueryIcon() {
  return (
    <svg className="aq-q-icon" viewBox="0 0 48 48" aria-hidden>
      <circle cx="21" cy="21" r="12" />
      <path d="M30 30l8 8" />
      <path d="M21 15v6l4 3" />
    </svg>
  );
}

const QUESTIONS = [
  { num: "01", label: "可管理", Icon: ManageIcon },
  { num: "02", label: "可上报", Icon: ReportIcon },
  { num: "03", label: "可回查", Icon: QueryIcon },
] as const;

export default function A001({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "record-anchored";
  const inspected = state !== "record-anchored";
  const questioned = state === "question-forward";

  return (
    <div className="aq-scene scene-pad" data-state={state}>
      <header className="aq-top">
        <div className="aq-anchor">
          <span className="aq-t0 hero-num">T0</span>
          <span className="aq-anchor-label">一件商品，刚进厂</span>
        </div>
        <span className="aq-status">
          <i className="aq-status-mark" aria-hidden />
          记录已进入企业节点
        </span>
      </header>

      <div className="aq-headline" aria-hidden={!inspected}>
        <p className="aq-kicker">数据治理 · 追问</p>
        <h1>
          有数据，<em>不等于</em>可治理
        </h1>
      </div>

      <div className="aq-body">
        <div className="aq-left">
          <section className="aq-dossier card" aria-label="商品入场记录单">
            <div className="aq-dossier-head">
              <span className="aq-dossier-title">记录单 · 商品入场</span>
              <span className="aq-dossier-tag">T0</span>
            </div>

            <div className="aq-route" aria-hidden>
              <span className="aq-route-node">
                <i />
                商品
              </span>
              <span className="aq-route-track">
                <i className="aq-route-chip">记录</i>
              </span>
              <span className="aq-route-node">
                <i />
                企业节点
              </span>
            </div>

            <dl className="aq-fields">
              <div>
                <dt>对象</dt>
                <dd>一件商品</dd>
              </div>
              <div>
                <dt>动作</dt>
                <dd>登记编码</dd>
              </div>
              <div>
                <dt>去向</dt>
                <dd>企业节点系统</dd>
              </div>
            </dl>

            <span className="aq-stamp" aria-hidden>
              已进入系统
            </span>

            <div className="aq-inspect">
              <p className="aq-inspect-label">数据审查</p>
              <span className="aq-inspect-ghost" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <div className="aq-inspect-body" aria-hidden={!inspected}>
                <div className="aq-records">
                  {RECORDS.map((record, index) => (
                    <span
                      key={record}
                      className="aq-record"
                      style={{ "--aq-i": String(index) } as CSSProperties}
                    >
                      {record}
                    </span>
                  ))}
                </div>
                <ul className="aq-requirements">
                  {REQUIREMENTS.map((requirement, index) => (
                    <li
                      key={requirement}
                      className="aq-requirement"
                      style={{ "--aq-i": String(index) } as CSSProperties}
                    >
                      {requirement}
                    </li>
                  ))}
                </ul>
                <p className="aq-consequence">否则，只是躺在系统里的内容</p>
              </div>
            </div>
          </section>

          <section className="aq-question-deck card-glass" aria-hidden={!questioned}>
            <p className="aq-question-kicker">从“进了系统”到可治理，要过哪些关口？</p>
            <div className="aq-question-row">
              {QUESTIONS.map((question, index) => (
                <div
                  key={question.num}
                  className="aq-question"
                  style={{ "--aq-i": String(index) } as CSSProperties}
                >
                  <span className="aq-question-num hero-num">{question.num}</span>
                  <question.Icon />
                  <span className="aq-question-label">{question.label}</span>
                </div>
              ))}
            </div>
            <div className="aq-division">
              <span className="aq-role">企业节点</span>
              <span className="aq-connector is-left" aria-hidden />
              <span className="aq-division-q">怎么分工？</span>
              <span className="aq-connector is-right" aria-hidden />
              <span className="aq-role">上一级节点</span>
            </div>
          </section>
        </div>

        <figure className="aq-media">
          <div className="aq-media-frame card">
            <img src={m001} alt="匿名企业数据运维现场占位图，正式素材待提供" />
          </div>
          <figcaption className="aq-media-note">M001 · 现场占位图（原图待提供）</figcaption>
        </figure>
      </div>
    </div>
  );
}
