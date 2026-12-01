import { Fragment } from "react";
import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/m003.png";
import "./A007Chapter.css";

const states = ["roles-established", "capability-covered", "staffing-qualified"] as const;

const ROLES = [
  { no: "01", name: "工业互联网标识解析架构设计工程师" },
  { no: "02", name: "研发工程师" },
  { no: "03", name: "产品设计工程师" },
  { no: "04", name: "运维工程师" },
  { no: "05", name: "系统集成工程师" },
] as const;

const CAPABILITIES = ["方案", "实现", "产品", "运行", "集成"] as const;

function RoleGlyph({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 160 96" className="a7-glyph" aria-hidden>
        <rect className="a7-glyph-line" x="16" y="14" width="128" height="16" />
        <rect className="a7-glyph-line" x="16" y="40" width="128" height="16" />
        <rect className="a7-glyph-accent" x="16" y="66" width="128" height="16" />
        <path className="a7-glyph-line" d="M48 30 V40" />
        <path className="a7-glyph-line" d="M112 56 V66" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 160 96" className="a7-glyph" aria-hidden>
        <path className="a7-glyph-line" d="M54 20 L22 48 L54 76" />
        <path className="a7-glyph-line" d="M106 20 L138 48 L106 76" />
        <path className="a7-glyph-accent" d="M90 16 L70 80" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 160 96" className="a7-glyph" aria-hidden>
        <rect className="a7-glyph-line" x="14" y="14" width="132" height="68" />
        <path className="a7-glyph-line" d="M14 36 H146" />
        <path className="a7-glyph-line" d="M14 62 H146" />
        <rect className="a7-glyph-accent" x="24" y="44" width="36" height="10" />
        <path className="a7-glyph-line" d="M72 44 H136" />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg viewBox="0 0 160 96" className="a7-glyph" aria-hidden>
        <rect className="a7-glyph-line" x="14" y="12" width="132" height="56" />
        <path className="a7-glyph-accent" d="M24 46 H46 L56 28 L70 62 L82 40 L96 46 H136" />
        <path className="a7-glyph-line" d="M58 78 V68 M102 78 V68 M46 78 H114" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 96" className="a7-glyph" aria-hidden>
      <rect className="a7-glyph-line" x="14" y="22" width="54" height="52" />
      <rect className="a7-glyph-line" x="92" y="22" width="54" height="52" />
      <path className="a7-glyph-accent" d="M68 38 H92" />
      <path className="a7-glyph-accent" d="M68 56 H92" />
      <path className="a7-glyph-dash" d="M41 22 V10 M119 22 V10" />
    </svg>
  );
}

export default function A007Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const chainOn = state !== "roles-established";
  const staffOn = state === "staffing-qualified";

  return (
    <div className={`a7-scene scene-pad a7-state-${state}`}>
      <header className="a7-head">
        <figure className="a7-media">
          <div className="a7-media-frame card">
            <img src={m003} alt="车间旁，几名工程师围在工装台前讨论部件" />
            <span className="a7-media-tag mono">岗位语境</span>
          </div>
          <figcaption className="a7-media-cap">
            <span className="a7-media-title">工程师协作场景</span>
            <span className="a7-media-note mono">匿名语境示意</span>
          </figcaption>
        </figure>
        <div className="a7-head-copy">
          <p className="a7-kicker mono">运营人员 · 岗位能力</p>
          <h1 className="a7-title">五类工程师承接能力链</h1>
          <p className="a7-lede">持续运营，谁来干实际的活？</p>
        </div>
      </header>

      <div className="a7-main">
        <div className="a7-roles-wrap">
          <div className="a7-roles">
            {ROLES.map((role, i) => (
              <article
                key={role.no}
                className="a7-role"
                style={{ "--a7-i": String(i) } as CSSProperties}
              >
                <span className="a7-role-kicker mono">{`ROLE ${role.no}`}</span>
                <h2 className="a7-role-name">{role.name}</h2>
                <div className="a7-role-glyph" aria-hidden>
                  <RoleGlyph index={i} />
                </div>
              </article>
            ))}
          </div>

          <div className="a7-chain" aria-hidden={!chainOn}>
            <span className="a7-chain-collect" aria-hidden />
            <span className="a7-chain-drop" aria-hidden />
            <span className="a7-chain-merge" aria-hidden />
            <div className="a7-chain-ghost" aria-hidden>
              <span className="a7-chain-ghost-label mono">能力覆盖</span>
              <div className="a7-chain-ghost-slots">
                {CAPABILITIES.map((item, i) => (
                  <span
                    key={item}
                    className="a7-chain-ghost-slot"
                    style={{ "--a7-i": String(i) } as CSSProperties}
                  />
                ))}
              </div>
            </div>
            <div className="a7-chain-band">
              <span className="a7-chain-label mono">能力覆盖 / CAPABILITY</span>
              <div className="a7-chain-nodes">
                {CAPABILITIES.map((item, i) => (
                  <Fragment key={item}>
                    {i > 0 && <span className="a7-chain-sep" aria-hidden />}
                    <span
                      className="a7-chain-node"
                      style={{ "--a7-i": String(i) } as CSSProperties}
                    >
                      <span className="a7-chain-no mono">{`0${i + 1}`}</span>
                      {item}
                    </span>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="a7-staff">
          <div className="a7-staff-ghost" aria-hidden>
            <span className="a7-staff-ghost-label mono">人员建议</span>
            <span className="a7-staff-ghost-line" />
            <span className="a7-staff-ghost-line" />
            <span className="a7-staff-ghost-line" />
          </div>
          <div className="a7-staff-filled" aria-hidden={!staffOn}>
            <span className="a7-staff-kicker mono">人员建议 / STAFFING</span>
            <p className="a7-staff-source">AII2022 建议：</p>
            <p className="a7-staff-pre">每类岗位至少</p>
            <p className="a7-staff-num hero-num">2–3</p>
            <p className="a7-staff-post">名核心人员</p>
            <div className="a7-staff-rule" aria-hidden />
            <p className="a7-staff-scale">根据业务规模扩展</p>
            <svg className="a7-scale-bars" viewBox="0 0 300 96" aria-hidden>
              <path className="a7-scale-axis" d="M14 82 H286" />
              <rect className="a7-scale-bar" x="40" y="58" width="42" height="24" />
              <rect className="a7-scale-bar" x="120" y="42" width="42" height="40" />
              <rect
                className="a7-scale-bar a7-scale-bar--accent"
                x="200"
                y="20"
                width="42"
                height="62"
              />
            </svg>
            <p className="a7-staff-note">建议口径，不是统一强制编制</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
