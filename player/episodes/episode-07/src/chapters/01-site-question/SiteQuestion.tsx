import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./SiteQuestion.css";
import m001 from "./assets/M001.png";

const STATE_BY_STEP = [
  "scene-established",
  "questions-raised",
  "judgment-formed",
  "focus-shifted",
] as const;

type SiteState = (typeof STATE_BY_STEP)[number];

const QUESTION_ROWS = [
  {
    items: ["质检", "物流跟踪", "售后"],
    ask: "有没有用上同一个标识？",
  },
  {
    items: ["产业链上下游"],
    ask: "能不能围绕同一个身份协作？",
  },
] as const;

const BUILD_ITEMS = ["有没有", "通不通", "能不能提供服务"] as const;
const USE_ITEMS = ["谁在用", "用在哪个环节", "能不能形成持续价值"] as const;

function QuestionGlyph() {
  return (
    <svg viewBox="0 0 132 165" className="sq-qmark" aria-hidden>
      <path
        d="M22 50 C22 12 110 12 110 52 C110 86 66 82 66 112"
        pathLength={100}
      />
      <circle cx="66" cy="142" r="7" />
    </svg>
  );
}

function ItemList({ items }: { items: readonly string[] }) {
  return (
    <p className="sq-qlist">
      {items.map((item, index) => (
        <span className="sq-qlist-item" key={item}>
          {item}
          {index < items.length - 1 && (
            <i className="sq-dotsep" aria-hidden>
              ·
            </i>
          )}
        </span>
      ))}
    </p>
  );
}

export default function SiteQuestion({ step }: ChapterStepProps) {
  const state: SiteState = STATE_BY_STEP[step] ?? STATE_BY_STEP.at(-1)!;
  const closeOn = state === "judgment-formed" || state === "focus-shifted";
  const focusOn = state === "focus-shifted";

  return (
    <div className="sq-scene scene-pad" data-state={state}>
      <header className="sq-head">
        <h1 className="sq-title">能解析，还不等于业务在用</h1>
      </header>

      <div className="sq-main">
        <figure className="sq-media card">
          <div className="sq-photo">
            <img
              src={m001}
              alt="工业产线扫码情境占位图：汽车零部件生产线上，工程师用终端扫描零件"
            />
            <svg className="sq-scan" viewBox="0 0 848 477" aria-hidden>
              <path className="sq-bracket" d="M60 108 L60 60 L108 60" pathLength={100} />
              <path className="sq-bracket" d="M740 60 L788 60 L788 108" pathLength={100} />
              <path className="sq-bracket" d="M60 369 L60 417 L108 417" pathLength={100} />
              <path className="sq-bracket" d="M740 417 L788 417 L788 369" pathLength={100} />
            </svg>
            <span className="sq-beam" aria-hidden />
            <span className="sq-ph-tag">现场图占位 · 待提供</span>
          </div>
          <figcaption className="sq-cap">
            <p className="sq-cap-main">
              汽车零部件生产线上，工程师用终端扫码，零件身份当场可查
            </p>
            <p className="sq-cap-note">
              教学情境：场景用于建立本集问题，不对应真实企业或政策成效
            </p>
          </figcaption>
        </figure>

        <div className="sq-questions">
          {QUESTION_ROWS.map((row) => (
            <article className="sq-qcard" key={row.ask}>
              <div className="sq-qbody">
                <ItemList items={row.items} />
                <p className="sq-ask">{row.ask}</p>
              </div>
              <QuestionGlyph />
            </article>
          ))}
        </div>
      </div>

      <div className="sq-close" aria-hidden={!closeOn}>
        <div className="sq-verdict">
          <p className="sq-verdict-text">
            体系可用 <em>≠</em> 业务贯通
          </p>
        </div>

        <div className="sq-stages" aria-hidden={!focusOn}>
          <div className="sq-phases">
            <article className="card sq-phase" data-tone="build">
              <span className="sq-phase-tag">建设阶段</span>
              <p className="sq-phase-body">
                {BUILD_ITEMS.map((item, index) => (
                  <span key={item}>
                    {item}
                    {index < BUILD_ITEMS.length - 1 && (
                      <i className="sq-dotsep" aria-hidden>
                        ·
                      </i>
                    )}
                  </span>
                ))}
              </p>
            </article>
            <article className="card sq-phase" data-tone="use">
              <span className="sq-phase-tag">应用阶段</span>
              <p className="sq-phase-body">
                {USE_ITEMS.map((item, index) => (
                  <span key={item}>
                    {item}
                    {index < USE_ITEMS.length - 1 && (
                      <i className="sq-dotsep" aria-hidden>
                        ·
                      </i>
                    )}
                  </span>
                ))}
              </p>
            </article>
          </div>

          <div className="sq-shift">
            <span className="sq-shift-label">评价重心</span>
            <span className="sq-shift-from">建成能力</span>
            <span className="sq-shift-line" aria-hidden>
              <i className="sq-shift-dot" />
            </span>
            <span className="sq-shift-to">业务使用</span>
          </div>
        </div>
      </div>
    </div>
  );
}
