import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./EpisodeRecap.css";
import m004 from "./assets/M004.png";

const states = ["checkchain-recap", "roles-recap", "judgment-final"] as const;

const CHAIN = [
  "环境与文档",
  "定位接口",
  "有效 Token",
  "配置请求",
  "发送",
  "核对",
  "脱敏存证",
] as const;

const ROLES = [
  ["环境", "场地"],
  ["文档", "规则"],
  ["Apifox", "承载"],
  ["认证头", "身份"],
  ["内容类型", "格式"],
  ["schema", "数据"],
  ["文档", "对错"],
] as const;

export default function EpisodeRecap({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="sm-scene scene-pad" data-state={state}>
      <header className="sm-head">
        <h1 className="sm-title">
          本期总结：<em>检查链与依据</em>
        </h1>
        <div className="sm-rule rule" />
      </header>

      <div className="sm-main">
        <div className="sm-left">
          <section className="sm-chain card">
            <p className="sm-kicker">回到新增模板的任务</p>
            <div className="sm-chain-rail" aria-hidden="true" />
            <div className="sm-chain-row">
              {CHAIN.map((label, index) => (
                <div
                  key={label}
                  className="sm-chain-step"
                  style={{ "--sm-i": index } as CSSProperties}
                >
                  <span className="sm-chain-index">0{index + 1}</span>
                  <span className="sm-chain-dot" aria-hidden="true" />
                  <span className="sm-chain-label">{label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="sm-roles">
            <p className="sm-roles-title">各司其职</p>
            <div className="sm-role-grid">
              {ROLES.map(([object, role], index) => (
                <div
                  key={`${object}-${role}`}
                  className="sm-role"
                  style={{ "--sm-i": index } as CSSProperties}
                >
                  <span className="sm-role-object">{object}</span>
                  <span className="sm-role-arrow" aria-hidden="true">→</span>
                  <span className="sm-role-duty">{role}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <figure className="sm-photo">
          <img src={m004} alt="回到调试工位，人靠椅背，桌上摊着检查清单" />
          <figcaption className="sm-photo-cap">
            <span>回到调试任务</span>
            <span>示意</span>
          </figcaption>
        </figure>
      </div>

      <div className="sm-judgment">
        <p className="sm-judgment-sub">
          每一步都以当期文档和授权环境为唯一依据，信号用来触发核对，不直接当结论
        </p>
        <p className="sm-judgment-main">
          调试的完成不是按钮点下去那一刻，而是所有依据都能说清来源的那一刻
        </p>
      </div>
    </div>
  );
}
