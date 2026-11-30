import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A009AfterApproval.css";

const states = [
  "usage-stage-reached",
  "three-things-recapped",
  "responsibilities-split",
  "completion-judgment",
] as const;

const RECAP = [
  { id: "01", text: "备齐单位、法人、联系人三类信息" },
  { id: "02", text: "让自编码前缀与申请主体做一致性校验" },
  { id: "03", text: "提交给平台管理员，等审核通过" },
] as const;

const ROLES = [
  { id: "org", tone: "structural", title: "信息准备", role: "企业负责" },
  { id: "admin", tone: "process", title: "审核通过", role: "管理员负责" },
] as const;

export default function A009AfterApproval({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));

  return (
    <div className={`nt-scene scene-pad nt-phase-${phase}`}>
      <header className="nt-head">
        <div className="nt-head-main">
          <p className="nt-kicker">审核通过 · 使用资格</p>
          <h1 className="nt-title">
            审核之后<em>做什么</em>
          </h1>
        </div>
        <p className="nt-head-note">本期总结</p>
      </header>

      <div className="rule nt-head-rule" />

      <div className="nt-main">
        <figure className="nt-media card">
          <img
            className="nt-media-img"
            src={m003}
            alt="企业节点运营现场的收束语境占位图，原始素材待提供"
          />
          <figcaption className="nt-media-caption">
            <span className="nt-media-badge">占位图 · 原图待提供</span>
            <span className="nt-media-note">企业节点运营现场的语境</span>
          </figcaption>
        </figure>

        <div className="nt-right">
          <div className="nt-read">
            <span className="nt-read-rule" aria-hidden />
            <p className="nt-read-kicker">读图 · 01</p>
            <p className="nt-read-text">
              <span className="nt-read-line1">审核通过之后，</span>
              <span className="nt-read-line2">
                进入<em>前缀使用</em>与<em>企业节点运营</em>
              </span>
            </p>
          </div>

          <div className="nt-points">
            {RECAP.map((item, i) => (
              <div
                key={item.id}
                className="nt-point card"
                style={{ "--nt-i": String(i) } as CSSProperties}
              >
                <span className="nt-point-num hero-num">{item.id}</span>
                <p className="nt-point-text">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="nt-split">
            {ROLES.map((role) => (
              <div
                key={role.id}
                className={`nt-split-cell nt-split-cell--${role.tone}`}
              >
                <span className="nt-split-title">{role.title}</span>
                <span className="nt-split-role">· {role.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="nt-band">
        <span className="nt-band-fill" aria-hidden />
        <p className="nt-band-label">完成判断</p>
        <p className="nt-band-text">
          提交不等于办成，<em>审核通过</em>才算完成
        </p>
      </div>
    </div>
  );
}
