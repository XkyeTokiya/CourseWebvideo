import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./FourFeatures.css";
import m003 from "./assets/M003.png";

const stateByStep = [
  "feature-embedded",
  "remote-management-shown",
  "security-zone-established",
  "field-fit-completed",
] as const;

const FEATURES = [
  {
    no: "01",
    name: "嵌入设备内部",
    desc: "不容易被盗取，也不容易被误安装。",
    glyph: "embed",
  },
  {
    no: "02",
    name: "主动解析与远程管理",
    desc: "能主动发起解析请求，也支持对承载的标识及相关信息做远程增删改查。",
    glyph: "remote",
  },
  {
    no: "03",
    name: "安全区域",
    desc: "安全区域：存放必要证书、算法和密钥，支持加密传输与接入认证",
    glyph: "secure",
    exact: true,
  },
  {
    no: "04",
    name: "工业环境适应",
    desc: "防震动、防潮湿、防摩擦、防篡改。",
    glyph: "rugged",
  },
] as const;

function FeatureGlyph({ kind }: { kind: string }) {
  if (kind === "embed") {
    return (
      <svg viewBox="0 0 64 64" className="ff-glyph" aria-hidden="true">
        <rect className="ff-glyph-stroke" x="6" y="14" width="52" height="36" rx="3" />
        <rect className="ff-glyph-accent" x="24" y="26" width="16" height="12" rx="2" />
        <path className="ff-glyph-stroke" d="M32 14v8M32 42v8" />
      </svg>
    );
  }
  if (kind === "remote") {
    return (
      <svg viewBox="0 0 64 64" className="ff-glyph" aria-hidden="true">
        <path className="ff-glyph-stroke" d="M8 36c0-7 5-12 12-12s12 5 12 12" />
        <path className="ff-glyph-stroke" d="M26 26c0-8 6-14 14-14s14 6 14 14" />
        <circle className="ff-glyph-accent-fill" cx="32" cy="46" r="4" />
        <path className="ff-glyph-accent" d="M20 48h8M36 48h8" />
      </svg>
    );
  }
  if (kind === "secure") {
    return (
      <svg viewBox="0 0 64 64" className="ff-glyph" aria-hidden="true">
        <path className="ff-glyph-stroke" d="M32 6 56 16v16c0 12-10 21-24 26C18 53 8 44 8 32V16Z" />
        <rect className="ff-glyph-accent" x="24" y="28" width="16" height="13" rx="2" />
        <path className="ff-glyph-accent" d="M27 28v-4a5 5 0 0 1 10 0v4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="ff-glyph" aria-hidden="true">
      <path className="ff-glyph-stroke" d="M10 44h44" />
      <path className="ff-glyph-stroke" d="M18 44V26h28v18" />
      <path className="ff-glyph-stroke" d="M26 26V16h12v10" />
      <path className="ff-glyph-accent" d="M10 52h44" />
      <path className="ff-glyph-accent" d="M14 52l-4-8M50 52l4-8" />
    </svg>
  );
}

export default function FourFeatures({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`ff-scene scene-pad is-${state}`}>
      <header className="ff-header">
        <p className="ff-kicker">载体特征 · 一条一条看</p>
        <h1 className="ff-title">四项特征：嵌入、远程管理、安全、环境</h1>
      </header>

      <div className="ff-main">
        <div className="ff-grid">
          {FEATURES.map((item, index) => {
            const on = index <= step;
            return (
              <article
                key={item.no}
                className={`ff-card${on ? " is-on" : " is-ghost"}`}
                style={{ "--ff-i": String(index) } as CSSProperties}
              >
                <header className="ff-card-head">
                  <span className="ff-card-no hero-num">{item.no}</span>
                  <FeatureGlyph kind={item.glyph} />
                </header>
                <p className="ff-card-name">{item.name}</p>
                <p className={`ff-card-desc${"exact" in item && item.exact ? " is-exact" : ""}`}>
                  {item.desc}
                </p>
                <span className="ff-card-slot" aria-hidden="true" />
              </article>
            );
          })}
        </div>

        <figure className="ff-media card">
          <div className="ff-photo">
            <img
              src={m003}
              alt="复杂工业环境中的设备语境（占位图，正式素材待提供）"
            />
            <span className="ff-photo-tag">现场语境 · 占位图</span>
          </div>
          <figcaption className="ff-caption">
            这些特征要面对的，是复杂的工业现场
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
