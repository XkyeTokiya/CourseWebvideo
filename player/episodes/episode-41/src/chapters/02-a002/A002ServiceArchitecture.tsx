import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002ServiceArchitecture.css";

const states = ["objects-in-architecture", "duties-positioned"] as const;

const BANDS = [
  { index: "01", name: "终端设备", note: "负责感知数据" },
  { index: "02", name: "主动标识载体", note: "与终端关联，向上对接标识服务平台和业务云平台" },
] as const;

const PLATFORMS = ["标识服务平台", "业务云平台"] as const;

const DUTIES = [
  { index: "01", name: "安全认证", note: "对通信对象做认证" },
  { index: "02", name: "数据传输", note: "保护传输中的数据" },
  { index: "03", name: "应用构建", note: "后端的应用构建" },
] as const;

export default function A002ServiceArchitecture({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const dutiesOn = state === "duties-positioned";

  return (
    <div className={`sr-scene scene-pad${dutiesOn ? " is-duties" : ""}`}>
      <header className="sr-head">
        <div className="sr-head-main">
          <p className="sr-kicker">A002 · 服务架构语境</p>
          <h1 className="sr-title">把角色放回主动标识服务架构</h1>
        </div>
        <div className="sr-head-side">
          <p className="sr-head-tag">对象关系 · 三层定位</p>
          <p className="sr-head-note">先看清链路，再谈算法角色</p>
        </div>
      </header>

      <div className="sr-body">
        <section className="sr-bands">
          <p className="sr-bands-kicker">主动标识服务架构 · 对象关系</p>
          {BANDS.map((band, i) => (
            <article
              key={band.index}
              className="sr-band card"
              style={{ "--sr-i": String(i) } as CSSProperties}
            >
              <div className="sr-band-head">
                <span className="sr-band-idx hero-num">{band.index}</span>
                <span className="sr-band-name">{band.name}</span>
              </div>
              <p className="sr-band-note">{band.note}</p>
            </article>
          ))}

          <article className="sr-band sr-band--platform card" style={{ "--sr-i": "2" } as CSSProperties}>
            <div className="sr-band-head">
              <span className="sr-band-idx hero-num">03</span>
              <span className="sr-band-name">平台层</span>
            </div>
            <div className="sr-platforms">
              {PLATFORMS.map((platform) => (
                <span key={platform} className="sr-platform">
                  {platform}
                </span>
              ))}
            </div>
            <p className="sr-band-note">数据向上对接后，在这一层起作用</p>
          </article>
        </section>

        <aside className={`sr-notes${dutiesOn ? " is-on" : ""}`} aria-hidden={!dutiesOn}>
          <p className="sr-notes-kicker">平台侧 · 不同职责</p>
          <p className="sr-notes-exact">安全认证、数据传输、应用构建是服务架构中的不同职责</p>
          <div className="sr-notes-row">
            {DUTIES.map((duty, i) => (
              <article
                key={duty.index}
                className="sr-duty card"
                style={{ "--sr-i": String(i) } as CSSProperties}
              >
                <span className="sr-duty-idx hero-num">{duty.index}</span>
                <div className="sr-duty-copy">
                  <span className="sr-duty-name">{duty.name}</span>
                  <span className="sr-duty-note">{duty.note}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="sr-notes-hint">职责位置由对象关系给出，不是模块清单</p>
        </aside>
      </div>

      <footer className={`sr-boundary${dutiesOn ? " is-on" : ""}`} aria-hidden={!dutiesOn}>
        <span className="sr-boundary-label">层级关系</span>
        <p>职责依附在对象层级上：先看它落在链路哪一段，具体怎么实现留到方案里</p>
      </footer>
    </div>
  );
}
