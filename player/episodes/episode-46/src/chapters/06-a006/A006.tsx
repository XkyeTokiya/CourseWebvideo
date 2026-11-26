import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";

const STATE_BY_STEP = [
  "responsibility-question",
  "governance-ledger",
  "duty-and-plan-rows",
  "report-row",
] as const;
type A6State = (typeof STATE_BY_STEP)[number];

const GOVERNANCE = ["安全制度", "安全机构与人员", "安全建设管理", "安全运维"] as const;
const DUTIES = ["网络安全部门", "专职人员管理", "应急处置预案"] as const;

export default function A006({ step }: ChapterStepProps) {
  const state: A6State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const governanceVisible = state !== "responsibility-question";
  const dutyVisible = state === "duty-and-plan-rows" || state === "report-row";
  const reportVisible = state === "report-row";

  return (
    <div
      className={`sm-scene scene-pad${governanceVisible ? " is-governance" : ""}${
        dutyVisible ? " is-duty" : ""
      }${reportVisible ? " is-report" : ""}`}
    >
      <header className="sm-head">
        <span className="sm-tab">
          <span className="sm-tab-num hero-num">06</span>
          安全管理层
        </span>
        <h2 className="sm-title">由谁持续负责</h2>
        <span className="sm-head-rule" aria-hidden />
        <p className="sm-head-note">技术控制之后</p>
      </header>

      <div className="sm-sheet">
        <aside className="sm-margin">
          <p className="sm-q-kicker">这一层回答的是</p>
          <p className="sm-q-hero">
            由谁
            <br />
            <em>持续负责？</em>
          </p>
          <p className="sm-q-note">技术上的控制到位了，还得有人长期负责。</p>
        </aside>

        <div className="sm-ledger">
          <div className="sm-condition">
            <span className="sm-condition-label">治理条件</span>
            <p className="sm-condition-text">技术控制到位之后，需要一套长期负责的机制</p>
          </div>

          <div className="sm-ledger-head">
            <span className="sm-ledger-title">责任台账</span>
            <span className="sm-ledger-rule" aria-hidden />
          </div>

          <section className="sm-section sm-governance">
            <div className="sm-sec-head">
              <span className="sm-sec-idx">A</span>
              <p className="sm-sec-title">治理维度</p>
              <span className="sm-sec-rule" aria-hidden />
            </div>
            <ul className="sm-rows">
              {GOVERNANCE.map((item, index) => (
                <li
                  className="sm-row"
                  key={item}
                  style={{ "--sm-i": String(index) } as CSSProperties}
                >
                  <span className="sm-row-idx">{`0${index + 1}`}</span>
                  <span className="sm-row-name">{item}</span>
                  <span className="sm-row-mark" aria-hidden />
                </li>
              ))}
            </ul>
          </section>

          <section className="sm-section sm-duty">
            <div className="sm-sec-head">
              <span className="sm-sec-idx">B</span>
              <p className="sm-sec-title">岗位与预案</p>
              <span className="sm-sec-rule" aria-hidden />
            </div>
            <ul className="sm-rows">
              {DUTIES.map((item, index) => (
                <li
                  className="sm-row"
                  key={item}
                  style={{ "--sm-i": String(index) } as CSSProperties}
                >
                  <span className="sm-row-idx">{`0${index + 1}`}</span>
                  <span className="sm-row-name">{item}</span>
                  <span className="sm-row-mark" aria-hidden />
                </li>
              ))}
            </ul>
          </section>

          <div className="sm-report">
            <span className="sm-report-label">事件上报</span>
            <p className="sm-report-text">异常或突发网络安全事件，及时上报相关主管部门</p>
            <span className="sm-report-arrow" aria-hidden>
              →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
