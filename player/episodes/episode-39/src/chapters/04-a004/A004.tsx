import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const STATE_BY_STEP = [
  "roles-separated",
  "registration-applied",
  "identifier-written-back",
  "identity-anchor-completed",
] as const;
type A004State = (typeof STATE_BY_STEP)[number];

const STAGES = [
  {
    idx: "01",
    kicker: "起点",
    title: "预置身份",
    note: "序列号 · 前缀预写号 · 认证证书",
    glyph: "chip",
  },
  {
    idx: "02",
    kicker: "申请",
    title: "注册申请",
    note: "企业节点 → 二级节点",
    glyph: "nodes",
  },
  {
    idx: "03",
    kicker: "回写",
    title: "补全前缀",
    note: "标识回传并写入载体",
    glyph: "return",
  },
  {
    idx: "04",
    kicker: "完成",
    title: "完整身份锚点",
    note: "载体获得唯一的工业互联网设备标识",
    glyph: "id",
  },
] as const;

function AuthGlyph() {
  return (
    <svg viewBox="0 0 96 54" className="a4-glyph" aria-hidden>
      <line x1="8" y1="46" x2="88" y2="46" className="a4-glyph-rule" />
      <rect x="14" y="10" width="12" height="36" className="a4-glyph-frame" />
      <rect x="70" y="10" width="12" height="36" className="a4-glyph-frame" />
      <rect x="14" y="10" width="68" height="8" className="a4-glyph-frame" />
      <path d="M36 28 H60" className="a4-glyph-dash" />
      <path d="M54 22 L62 28 L54 34" className="a4-glyph-arrow" />
    </svg>
  );
}

function RegisterGlyph() {
  return (
    <svg viewBox="0 0 96 54" className="a4-glyph" aria-hidden>
      <rect x="8" y="7" width="80" height="40" rx="4" className="a4-glyph-frame" />
      <rect x="16" y="15" width="20" height="24" rx="3" className="a4-glyph-sub" />
      <line x1="44" y1="19" x2="80" y2="19" className="a4-glyph-line" />
      <line x1="44" y1="27" x2="72" y2="27" className="a4-glyph-line" />
      <line x1="44" y1="35" x2="64" y2="35" className="a4-glyph-line" />
    </svg>
  );
}

function StageGlyph({ kind }: { kind: (typeof STAGES)[number]["glyph"] }) {
  if (kind === "chip") {
    return (
      <svg viewBox="0 0 96 54" className="a4-glyph" aria-hidden>
        <rect x="30" y="12" width="36" height="30" rx="4" className="a4-glyph-frame" />
        {Array.from({ length: 4 }, (_, i) => (
          <line key={`t-${i}`} x1={36 + i * 8} y1="12" x2={36 + i * 8} y2="5" className="a4-glyph-line" />
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <line key={`b-${i}`} x1={36 + i * 8} y1="42" x2={36 + i * 8} y2="49" className="a4-glyph-line" />
        ))}
        <text x="48" y="32" textAnchor="middle" className="a4-glyph-label">
          载体
        </text>
      </svg>
    );
  }
  if (kind === "nodes") {
    return (
      <svg viewBox="0 0 96 54" className="a4-glyph" aria-hidden>
        <rect x="4" y="18" width="30" height="18" rx="3" className="a4-glyph-frame" />
        <rect x="62" y="18" width="30" height="18" rx="3" className="a4-glyph-frame" />
        <line x1="34" y1="27" x2="58" y2="27" className="a4-glyph-dash" />
        <path d="M52 21 L60 27 L52 33" className="a4-glyph-arrow" />
        <text x="19" y="31" textAnchor="middle" className="a4-glyph-label">
          企业
        </text>
        <text x="77" y="31" textAnchor="middle" className="a4-glyph-label">
          二级
        </text>
      </svg>
    );
  }
  if (kind === "return") {
    return (
      <svg viewBox="0 0 96 54" className="a4-glyph" aria-hidden>
        <path d="M76 16 H28 C18 16 12 22 12 30 C12 38 18 44 28 44 H58" className="a4-glyph-return" />
        <path d="M52 38 L60 44 L52 50" className="a4-glyph-arrow" />
        <circle cx="76" cy="16" r="5" className="a4-glyph-dot" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 54" className="a4-glyph" aria-hidden>
      <rect x="8" y="8" width="80" height="38" rx="4" className="a4-glyph-frame" />
      <circle cx="28" cy="27" r="11" className="a4-glyph-sub" />
      <path d="M22 27 L27 32 L35 21" className="a4-glyph-check" />
      <line x1="46" y1="21" x2="80" y2="21" className="a4-glyph-line" />
      <line x1="46" y1="29" x2="72" y2="29" className="a4-glyph-line" />
      <line x1="46" y1="37" x2="64" y2="37" className="a4-glyph-line" />
    </svg>
  );
}

export default function A004({ step }: ChapterStepProps) {
  const state: A004State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const activeIndex = Math.min(Math.max(step, 0), STAGES.length - 1);
  const final = state === "identity-anchor-completed";

  return (
    <div className={`a4-scene scene-pad${final ? " is-final" : ""}`}>
      <header className="a4-head">
        <div className="a4-title-block">
          <p className="a4-kicker">
            <span className="a4-kicker-mark" aria-hidden />
            认证之后 · 注册体系
          </p>
          <h1 className="a4-title">注册与回写：补全完整身份</h1>
        </div>
        <div className="a4-object-mark">
          <span className="a4-object-dot" aria-hidden />
          <span>同一载体 · 一条对象阶段带</span>
        </div>
      </header>

      <div className="a4-main">
        <section className="a4-duties" aria-label="认证与注册的职责区分">
          <p className="a4-exact a4-exact-s016">
            认证确认这个设备能不能进来；注册体系决定它应该获得什么样的工业标识
          </p>
          <div className="a4-duty-pair">
            <div className="a4-duty a4-duty-auth">
              <div className="a4-duty-copy">
                <span className="a4-duty-kicker">认证 / 第一件事</span>
                <strong>能不能进</strong>
                <span className="a4-duty-note">确认这个设备能不能进来</span>
              </div>
              <AuthGlyph />
            </div>
            <div className="a4-neq" aria-hidden>
              <span>≠</span>
              <small>不是同一件事</small>
            </div>
            <div className="a4-duty a4-duty-reg">
              <div className="a4-duty-copy">
                <span className="a4-duty-kicker">注册 / 第二件事</span>
                <strong>获得什么标识</strong>
                <span className="a4-duty-note">决定它应该获得什么样的工业标识</span>
              </div>
              <RegisterGlyph />
            </div>
          </div>
        </section>

        <section className="a4-rail" aria-label="同一载体的身份补全阶段">
          <div className="a4-stages-wrap">
            <span className="a4-rail-line" aria-hidden />
            <ol className="a4-stages">
            {STAGES.map((stage, i) => {
              const status = i < activeIndex ? "is-past" : i === activeIndex ? "is-active" : "is-upcoming";
              return (
                <li key={stage.idx} className={`a4-stage ${status}`}>
                  <span className="a4-stage-dot" aria-hidden />
                  <span className="a4-stage-idx hero-num">{stage.idx}</span>
                  <div className="a4-stage-card">
                    <span className="a4-stage-watermark" aria-hidden>
                      {stage.idx}
                    </span>
                    <span className="a4-stage-kicker">{stage.kicker}</span>
                    <strong className="a4-stage-title">{stage.title}</strong>
                    <span className="a4-stage-note">{stage.note}</span>
                    <StageGlyph kind={stage.glyph} />
                  </div>
                </li>
              );
            })}
            </ol>
          </div>
        </section>

        <section className={`a4-anchor${final ? " is-final" : " is-invariant"}`} aria-label={final ? "完整身份锚点" : "注册不变量"}>
          {final ? (
            <>
              <span className="a4-anchor-label">身份锚点</span>
              <p className="a4-anchor-line">
                预置身份 → <span>完整可用的身份锚点</span>
              </p>
              <span className="a4-anchor-note">首次接入的预置身份，成为标识体系里真正可用的完整身份</span>
            </>
          ) : (
            <>
              <span className="a4-anchor-label">不变量</span>
              <p className="a4-anchor-line">认证通过不等于标识已经注册完成</p>
              <span className="a4-anchor-note">注册回写才把预置身份补全为可用身份</span>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
