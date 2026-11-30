import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ActiveDefinition.css";

const stateByStep = ["carrier-defined", "connection-established"] as const;

const CARRY_ITEMS = [
  { no: "01", text: "嵌入工业设备内部", glyph: "embed" },
  { no: "02", text: "承载工业互联网标识编码", glyph: "code" },
  { no: "03", text: "承载必要的安全证书、算法和密钥", glyph: "key", exact: true },
] as const;

const CONNECT_ITEMS = [
  { no: "01", text: "通过自身或配套终端的通信能力发起连接", glyph: "signal" },
  { no: "02", text: "面向标识解析服务节点或标识数据应用平台", glyph: "target", exact: true },
  { no: "03", text: "不需要标识读写设备触发", glyph: "noreader" },
] as const;

function ItemGlyph({ kind }: { kind: string }) {
  if (kind === "embed") {
    return (
      <svg viewBox="0 0 40 40" className="ad-glyph" aria-hidden="true">
        <rect className="ad-glyph-stroke" x="7" y="7" width="26" height="26" rx="3" />
        <rect className="ad-glyph-fill" x="15" y="15" width="10" height="10" rx="1" />
      </svg>
    );
  }
  if (kind === "code") {
    return (
      <svg viewBox="0 0 40 40" className="ad-glyph" aria-hidden="true">
        <path className="ad-glyph-stroke" d="M15 12 7 20l8 8M25 12l8 8-8 8" />
      </svg>
    );
  }
  if (kind === "key") {
    return (
      <svg viewBox="0 0 40 40" className="ad-glyph" aria-hidden="true">
        <circle className="ad-glyph-stroke" cx="14" cy="20" r="7" />
        <path className="ad-glyph-stroke" d="M21 20h12M28 20v6M33 20v4" />
      </svg>
    );
  }
  if (kind === "signal") {
    return (
      <svg viewBox="0 0 40 40" className="ad-glyph" aria-hidden="true">
        <path className="ad-glyph-accent" d="M9 20a11 11 0 0 1 22 0" />
        <path className="ad-glyph-accent" d="M14 24a6 6 0 0 1 12 0" />
        <circle className="ad-glyph-fill" cx="20" cy="29" r="2.4" />
      </svg>
    );
  }
  if (kind === "target") {
    return (
      <svg viewBox="0 0 40 40" className="ad-glyph" aria-hidden="true">
        <circle className="ad-glyph-stroke" cx="20" cy="20" r="12" />
        <circle className="ad-glyph-accent" cx="20" cy="20" r="5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="ad-glyph" aria-hidden="true">
      <rect className="ad-glyph-stroke" x="9" y="14" width="22" height="13" rx="2" />
      <path className="ad-glyph-accent" d="M9 20h22M9 23h22" />
      <path className="ad-glyph-strike" d="M7 7 33 33" />
    </svg>
  );
}

export default function ActiveDefinition({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`ad-scene scene-pad is-${state}`}>
      <header className="ad-header">
        <p className="ad-kicker">定义 · 主动标识载体</p>
        <h1 className="ad-title">把“嵌入与承载”和“主动连接”放在一起看</h1>
      </header>

      <div className="ad-main">
        <section className="ad-side ad-side-carry">
          <p className="ad-side-label">载体这一侧</p>
          <ul className="ad-list">
            {CARRY_ITEMS.map((item, index) => (
              <li
                key={item.no}
                className={`ad-item${"exact" in item && item.exact ? " is-exact" : ""}`}
                style={{ "--ad-i": String(index) } as CSSProperties}
              >
                <ItemGlyph kind={item.glyph} />
                <div className="ad-item-text">
                  <span className="ad-item-no hero-num">{item.no}</span>
                  <span className="ad-item-line">{item.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="ad-axis" aria-hidden="true">
          <span className="ad-axis-line" />
          <svg viewBox="0 0 200 260" className="ad-carrier">
            <rect className="ad-carrier-body" x="16" y="42" width="112" height="150" rx="10" />
            <rect className="ad-carrier-chip" x="42" y="86" width="60" height="54" rx="4" />
            <path className="ad-carrier-lines" d="M42 103h60M42 122h60M62 86v54M82 86v54" />
            <path className="ad-carrier-wave" d="M142 102c14 14 14 34 0 48" />
            <path className="ad-carrier-wave" d="M162 78c28 27 28 71 0 98" />
          </svg>
          <span className="ad-axis-caption">同一定义</span>
        </div>

        <section className="ad-side ad-side-connect">
          <p className="ad-side-label">连接这一侧</p>
          <div className="ad-connect-slot" aria-hidden="true">
            <svg viewBox="0 0 120 60" className="ad-slot-glyph">
              <rect className="ad-slot-stroke" x="60" y="16" width="40" height="28" rx="4" />
              <circle className="ad-slot-dot" cx="72" cy="30" r="3" />
              <circle className="ad-slot-dot" cx="88" cy="30" r="3" />
              <path className="ad-slot-link" d="M58 30H22" />
              <path className="ad-slot-arrow" d="M28 22 16 30l12 8" />
            </svg>
            <span className="ad-slot-label">连接能力 · 尚待建立</span>
          </div>
          <ul className="ad-list">
            {CONNECT_ITEMS.map((item, index) => (
              <li
                key={item.no}
                className={`ad-item${"exact" in item && item.exact ? " is-exact" : ""}`}
                style={{ "--ad-i": String(index) } as CSSProperties}
              >
                <ItemGlyph kind={item.glyph} />
                <div className="ad-item-text">
                  <span className="ad-item-no hero-num">{item.no}</span>
                  <span className="ad-item-line">{item.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="ad-thesis">
        <span className="ad-thesis-rule" aria-hidden="true" />
        <p className="ad-thesis-text">
          嵌入设备、承载材料，<em>再主动发起连接</em> —— 这才是完整定义
        </p>
        <span className="ad-thesis-tag">主动标识载体</span>
      </div>
    </div>
  );
}
