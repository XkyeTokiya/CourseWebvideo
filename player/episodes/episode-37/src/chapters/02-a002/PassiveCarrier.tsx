import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./PassiveCarrier.css";
import m002 from "./assets/M002.png";

const stateByStep = ["trigger-path-shown", "passivity-clarified"] as const;

function MuteGlyph() {
  return (
    <svg viewBox="0 0 48 48" className="pc-mute" aria-hidden="true">
      <path className="pc-mute-fill" d="M6 19h8l10-8v26l-10-8H6Z" />
      <path className="pc-mute-stroke" d="M31 18a9 9 0 0 1 0 12" />
      <line className="pc-mute-strike" x1="35" y1="17" x2="44" y2="31" />
      <line className="pc-mute-strike" x1="44" y1="17" x2="35" y2="31" />
    </svg>
  );
}

export default function PassiveCarrier({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`pc-scene scene-pad is-${state}`}>
      <header className="pc-header">
        <div className="pc-heading">
          <p className="pc-kicker">先看我们熟悉的那一面</p>
          <h1 className="pc-title">
            被动：<em>等读写设备来触发</em>
          </h1>
        </div>
        <p className="pc-counter">对照 · 主动标识载体</p>
      </header>

      <div className="pc-main">
        <div className="pc-rail">
          <span className="pc-spine" aria-hidden="true" />

          <section className="pc-insight pc-insight-trigger">
            <span className="pc-dot" aria-hidden="true" />
            <p className="pc-index hero-num">01</p>
            <div className="pc-insight-body">
              <p className="pc-insight-name">触发路径</p>
              <p className="pc-insight-line">
                条码、二维码、RFID 标签，通常都要等读写设备先来读。
              </p>
              <div className="pc-chain" aria-label="被动载体的触发链路">
                <span className="pc-chain-node">读写设备</span>
                <span className="pc-chain-link" aria-hidden="true" />
                <span className="pc-chain-node">标识</span>
                <span className="pc-chain-link" aria-hidden="true" />
                <span className="pc-chain-node is-system">系统继续处理</span>
              </div>
              <p className="pc-insight-foot">读到了标识，系统才继续往下走。</p>
            </div>
          </section>

          <section className="pc-insight pc-insight-correct card">
            <span className="pc-dot" aria-hidden="true" />
            <p className="pc-index hero-num">02</p>
            <div className="pc-insight-body">
              <p className="pc-insight-name">把“被动”说准</p>
              <p className="pc-quote">“被动”指连接动作依赖外部读取</p>
              <p className="pc-note">它们里面当然有信息，只是不会自己开口。</p>
            </div>
            <MuteGlyph />
          </section>
        </div>

        <figure className="pc-media card">
          <div className="pc-photo">
            <img
              src={m002}
              alt="标识载体与读写设备在现场的语境（占位图，正式素材待提供）"
            />
            <span className="pc-photo-tag">现场语境 · 占位图</span>
            <span className="pc-reader-tag">读写设备</span>
            <span className="pc-scan" aria-hidden="true" />
            <div className="pc-chips" aria-hidden="true">
              <span>条码</span>
              <span>二维码</span>
              <span>RFID 标签</span>
            </div>
          </div>
          <figcaption className="pc-caption">
            由外部设备先读到标识，系统才继续处理
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
