import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A016.css";

interface RuleCard {
  tag: string;
  title: string;
  text: string;
}

const RULES: RuleCard[] = [
  {
    tag: "规律一",
    title: "不靠碰，不靠看",
    text: "识别不靠机械接触，不靠光学接触，靠的是无线电讯号",
  },
  {
    tag: "规律二",
    title: "可连续识别多个标签",
    text: "支持多标签处理的系统，可以在同一区域内连续识别多个标签",
  },
];

const ACCENT_LINES = [
  "非接触识别成立；",
  "批量读取与实际效果，取决于协议、设备、标签、环境和安全条件",
];

function AccentFrame() {
  return (
    <div className="cc-accent scene-pad">
      <span className="cc-accent-kicker">核心判断</span>
      <div className="cc-accent-body">
        {ACCENT_LINES.map((line) => (
          <p key={line} className="cc-accent-line">
            {line}
          </p>
        ))}
      </div>
      <span className="cc-accent-rule" aria-hidden />
    </div>
  );
}

export default function A016({ step }: ChapterStepProps) {
  if (step >= 2) return <AccentFrame />;

  const secondOn = step >= 1;

  return (
    <div className={`cc-scene scene-pad cc-phase-${step}`}>
      <header className="cc-head">
        <h1 className="cc-title">共同规律与核心判断</h1>
      </header>

      <div className="cc-cards">
        <article className="cc-card">
          <span className="cc-card-tag">{RULES[0]!.tag}</span>
          <p className="cc-card-title">{RULES[0]!.title}</p>
          <p className="cc-card-text">{RULES[0]!.text}</p>
        </article>

        <article
          className={`cc-card cc-card--second${secondOn ? " is-on" : ""}`}
          aria-hidden={!secondOn}
        >
          <span className="cc-card-tag">{RULES[1]!.tag}</span>
          <p className="cc-card-title">{RULES[1]!.title}</p>
          <p className="cc-card-text">{RULES[1]!.text}</p>
        </article>
      </div>

      <div className="cc-verdict-slot" aria-hidden />
    </div>
  );
}
