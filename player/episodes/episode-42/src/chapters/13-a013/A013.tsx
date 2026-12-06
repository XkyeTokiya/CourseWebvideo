import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A013.css";

const states = ["pairings-protected", "action-words-distinguished"] as const;

const PAIRINGS = [
  { carrier: "UICC", objects: ["表计", "执行部件"], mode: "温控 · 计量 · 阀门调节" },
  { carrier: "安全芯片", objects: ["入户燃气表", "数控机床"], mode: "监管链路 · 资产管理" },
  { carrier: "通信模组", objects: ["大型装备", "智能模具"], mode: "远程回传 · 作业监测" },
] as const;

const WORDS = [
  { name: "采集", example: "温度 · 计量数据" },
  { name: "监测", example: "运行状态" },
  { name: "控制", example: "阀门 · 压力开关" },
  { name: "管理", example: "设备资产台账" },
] as const;

function SwapGlyph() {
  return (
    <svg className="pw-swap-svg" viewBox="0 0 140 60" aria-hidden>
      <path d="M14 22 H96" className="pw-swap-line" pathLength={1} />
      <path d="M88 14 L104 22 L88 30 Z" className="pw-swap-head" />
      <path d="M126 44 H44" className="pw-swap-line" pathLength={1} />
      <path d="M52 36 L36 44 L52 52 Z" className="pw-swap-head" />
      <path className="pw-swap-cross" d="M20 10 L120 56" pathLength={1} />
    </svg>
  );
}

function CollectGlyph() {
  return (
    <svg className="pw-word-svg" viewBox="0 0 64 48" aria-hidden>
      <rect x="8" y="6" width="30" height="22" rx="2" className="pw-struct" />
      <path d="M23 28 V38 M23 38 L17 32 M23 38 L29 32" className="pw-accent-stroke" />
      <line x1="10" y1="44" x2="54" y2="44" className="pw-soft" />
    </svg>
  );
}

function MonitorGlyph() {
  return (
    <svg className="pw-word-svg" viewBox="0 0 64 48" aria-hidden>
      <rect x="4" y="8" width="56" height="28" rx="2" className="pw-struct" />
      <path d="M10 32 L20 22 L28 28 L38 14 L46 24 L54 18" className="pw-accent-stroke pw-draw" pathLength={1} />
      <line x1="20" y1="36" x2="20" y2="42" className="pw-soft" />
      <line x1="44" y1="36" x2="44" y2="42" className="pw-soft" />
    </svg>
  );
}

function ControlGlyph() {
  return (
    <svg className="pw-word-svg" viewBox="0 0 64 48" aria-hidden>
      <circle cx="32" cy="22" r="14" className="pw-struct" />
      <line x1="32" y1="22" x2="42" y2="12" className="pw-accent-stroke" />
      <circle cx="32" cy="22" r="3" className="pw-accent-fill" />
      <line x1="32" y1="40" x2="32" y2="46" className="pw-soft" />
      <line x1="22" y1="46" x2="42" y2="46" className="pw-soft" />
    </svg>
  );
}

function ManageGlyph() {
  return (
    <svg className="pw-word-svg" viewBox="0 0 64 48" aria-hidden>
      <rect x="10" y="4" width="44" height="40" rx="2" className="pw-struct" />
      <line x1="20" y1="14" x2="44" y2="14" className="pw-soft" />
      <line x1="20" y1="22" x2="44" y2="22" className="pw-soft" />
      <line x1="20" y1="30" x2="34" y2="30" className="pw-soft" />
      <circle cx="20" cy="14" r="2.5" className="pw-accent-fill" />
      <circle cx="20" cy="22" r="2.5" className="pw-accent-fill" />
      <circle cx="20" cy="30" r="2.5" className="pw-accent-fill" />
    </svg>
  );
}

const WORD_GLYPHS = [CollectGlyph, MonitorGlyph, ControlGlyph, ManageGlyph];

export default function A013({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const wordsOn = step >= 1;

  return (
    <div className="pw-scene scene-pad" data-state={state}>
      <header className="pw-head">
        <h1 className="pw-title">搭配和动作词，都不能混用</h1>
        <div className="pw-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className="pw-main">
        <section className="pw-panel pw-left">
          <div className="pw-panel-head">
            <span className="pw-kicker">01 载体搭配</span>
            <span className="pw-panel-note">例子里的对应关系</span>
          </div>

          <ul className="pw-pair-list">
            {PAIRINGS.map((pairing, index) => (
              <li key={pairing.carrier} style={{ animationDelay: `${160 + index * 140}ms` }}>
                <div className="pw-pair-carrier">
                  <span className="pw-pair-carrier-name">{pairing.carrier}</span>
                  <span className="pw-pair-objects">
                    {pairing.objects.map((object) => (
                      <i key={object}>{object}</i>
                    ))}
                  </span>
                </div>
                <div className="pw-pair-mode">
                  <span className="pw-pair-arrow" aria-hidden>
                    →
                  </span>
                  {pairing.mode}
                </div>
              </li>
            ))}
          </ul>

          <div className="pw-block">
            <SwapGlyph />
            <div className="pw-block-text">
              <p className="pw-block-line">不能把例子里的搭配随意互换</p>
              <p className="pw-block-sub">对象变了，载体与应用模式跟着变</p>
            </div>
          </div>
        </section>

        <div className="pw-divider" aria-hidden>
          <span>分开看</span>
        </div>

        <section className="pw-panel pw-right">
          <div className="pw-panel-head">
            <span className="pw-kicker">02 动作词</span>
            <span className={`pw-panel-note${wordsOn ? " is-on" : ""}`}>
              {wordsOn ? "四个词 · 四种动作" : "待展开"}
            </span>
          </div>

          <div className={`pw-words${wordsOn ? " is-on" : ""}`}>
            <div className="pw-word-ghost" aria-hidden>
              {WORDS.map((word) => (
                <span key={word.name}>
                  <b>{word.name}</b>
                  <em>待区分</em>
                </span>
              ))}
            </div>
            <ul className="pw-word-list">
              {WORDS.map((word, index) => {
                const Glyph = WORD_GLYPHS[index];
                return (
                  <li key={word.name} style={{ transitionDelay: `${100 + index * 130}ms` }}>
                    <span className="pw-word-index">0{index + 1}</span>
                    <Glyph />
                    <span className="pw-word-name">{word.name}</span>
                    <span className="pw-word-example">{word.example}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className={`pw-word-foot${wordsOn ? " is-on" : ""}`}>
            不是同义词，对应的是完全不同的动作
          </p>
        </section>
      </div>
    </div>
  );
}
