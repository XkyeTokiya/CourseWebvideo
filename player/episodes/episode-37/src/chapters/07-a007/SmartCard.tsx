import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./SmartCard.css";

const stateByStep = [
  "smartcard-defined",
  "applications-enumerated",
  "acronyms-expanded",
] as const;

const CARDS = [
  {
    no: "01",
    label: "定义",
    name: "全球移动通信系统里的智能卡",
    body: ["用在移动通信系统里，", "是一张能承载应用的智能卡。"],
    glyph: "globe",
  },
  {
    no: "02",
    label: "卡信息",
    name: "用户与鉴权等卡信息",
    body: ["存储用户信息、鉴权密钥、短消息、付费方式。"],
    summary: "可概括为“用户与鉴权等卡信息”",
    glyph: "store",
  },
  {
    no: "03",
    label: "卡应用范围",
    name: "电信应用与非电信应用",
    body: ["电信应用：SIM、USIM、ISIM", "非电信逻辑应用：电子签名认证、电子钱包等。"],
    glyph: "apps",
  },
  {
    no: "04",
    label: "全称解释",
    name: "SIM · USIM · ISIM",
    body: ["SIM：用户标识模块", "USIM：通用用户标识模块", "ISIM：IP 多媒体业务标识模块"],
    footer: "都是 UICC 里承载的具体应用",
    glyph: "names",
  },
] as const;

function CardGlyph({ kind }: { kind: string }) {
  if (kind === "globe") {
    return (
      <svg viewBox="0 0 64 64" className="sc-glyph" aria-hidden="true">
        <circle className="sc-stroke" cx="32" cy="32" r="22" />
        <ellipse className="sc-accent" cx="32" cy="32" rx="10" ry="22" />
        <path className="sc-stroke" d="M10 32h44M16 20h32M16 44h32" />
      </svg>
    );
  }
  if (kind === "store") {
    return (
      <svg viewBox="0 0 64 64" className="sc-glyph" aria-hidden="true">
        <rect className="sc-stroke" x="12" y="16" width="40" height="34" rx="3" />
        <path className="sc-accent" d="M20 26h24M20 33h24M20 40h14" />
      </svg>
    );
  }
  if (kind === "apps") {
    return (
      <svg viewBox="0 0 64 64" className="sc-glyph" aria-hidden="true">
        <rect className="sc-stroke" x="10" y="10" width="18" height="18" rx="2" />
        <rect className="sc-stroke" x="36" y="10" width="18" height="18" rx="2" />
        <rect className="sc-stroke" x="10" y="36" width="18" height="18" rx="2" />
        <rect className="sc-accent" x="36" y="36" width="18" height="18" rx="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="sc-glyph" aria-hidden="true">
      <path className="sc-stroke" d="M10 14h44M10 24h34M10 34h44M10 44h28M10 54h20" />
      <path className="sc-accent" d="M38 54h14" />
    </svg>
  );
}

export default function SmartCard({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`sc-scene scene-pad is-${state}`}>
      <header className="sc-header">
        <p className="sc-kicker">UICC 本身</p>
        <h1 className="sc-title">UICC：承载卡应用的智能卡</h1>
      </header>

      <div className="sc-row">
        {CARDS.map((card, index) => {
          const on = index <= step;
          return (
            <article
              key={card.no}
              className={`sc-card${on ? " is-on" : " is-ghost"}`}
              style={{ "--sc-i": String(index) } as CSSProperties}
            >
              <header className="sc-card-head">
                <span className="sc-card-no hero-num">{card.no}</span>
                <span className="sc-card-label">{card.label}</span>
                <CardGlyph kind={card.glyph} />
              </header>
              <p className="sc-card-name">{card.name}</p>
              <ul className="sc-card-body">
                {card.body.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {"summary" in card && card.summary && (
                <p className="sc-card-summary">{card.summary}</p>
              )}
              {"footer" in card && card.footer && (
                <p className="sc-card-footer">{card.footer}</p>
              )}
              <span className="sc-card-rule" aria-hidden="true" />
            </article>
          );
        })}
      </div>
    </div>
  );
}
