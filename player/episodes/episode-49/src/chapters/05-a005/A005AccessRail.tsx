import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A005AccessRail.css";

const states = ["two-rails-parallel", "integration-factors-listed"] as const;
type PrState = (typeof states)[number];

const RAILS = [
  { id: "01", name: "数据权限", desc: "管理相关访问权限", icon: "lock" },
  { id: "02", name: "文件处理", desc: "承接相应文件操作", icon: "file" },
] as const;

function RailIcon({ kind }: { kind: "lock" | "file" | "link" }) {
  if (kind === "lock") {
    return (
      <svg viewBox="0 0 64 64" className="pr-glyph" aria-hidden="true">
        <rect x="15" y="28" width="34" height="26" rx="4" />
        <path d="M23 28v-7a9 9 0 0 1 18 0v7" />
        <circle cx="32" cy="41" r="3" />
      </svg>
    );
  }
  if (kind === "file") {
    return (
      <svg viewBox="0 0 64 64" className="pr-glyph" aria-hidden="true">
        <path d="M18 10h20l10 10v34H18Z" />
        <path d="M38 10v10h10" />
        <path d="M25 30h18M25 38h18M25 46h12" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="pr-glyph" aria-hidden="true">
      <circle cx="16" cy="32" r="7" />
      <circle cx="48" cy="20" r="7" />
      <circle cx="48" cy="44" r="7" />
      <path d="M23 29l18-6M23 35l18 6" />
    </svg>
  );
}

export default function A005AccessRail({ step }: ChapterStepProps) {
  const state: PrState = states[step] ?? states[states.length - 1]!;
  const listed = state === "integration-factors-listed";

  return (
    <div className={`pr-scene scene-pad${listed ? " is-listed" : ""}`}>
      <header className="pr-head">
        <p className="pr-kicker">数据权限与文件处理</p>
        <h1 className="pr-title">谁可以调用、处理什么数据</h1>
      </header>

      <div className="pr-main">
        <ol className="pr-rail">
          {RAILS.map((rail, index) => (
            <li
              className="pr-item card"
              key={rail.id}
              style={{ "--pr-i": String(index) } as CSSProperties}
            >
              <span className="pr-idx hero-num">{rail.id}</span>
              <span className="pr-icon">
                <RailIcon kind={rail.icon} />
              </span>
              <span className="pr-copy">
                <span className="pr-name">{rail.name}</span>
                <span className="pr-desc">{rail.desc}</span>
              </span>
            </li>
          ))}

          <li className="pr-item pr-integration card" aria-hidden={!listed}>
            <span className="pr-ghost-plus" aria-hidden="true">
              +
            </span>
            <span className="pr-idx hero-num">03</span>
            <span className="pr-icon">
              <RailIcon kind="link" />
            </span>
            <span className="pr-copy">
              <span className="pr-name">集成考虑</span>
              <span className="pr-desc">
                谁可以调用、处理什么数据，以及怎样与企业已有系统配合
              </span>
            </span>
          </li>
        </ol>

        <figure className="pr-media">
          <p className="pr-media-head">办公语境 · 企业信息管理岗位</p>
          <img src={m002} alt="企业信息管理岗位办公语境占位图，真实图片待提供" />
          <figcaption>图片占位，真实素材待提供</figcaption>
        </figure>
      </div>
    </div>
  );
}
