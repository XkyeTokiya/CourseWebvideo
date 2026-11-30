import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const STATE_BY_STEP = [
  "threshold-posed",
  "access-data-sent",
  "records-matched",
  "access-subject-recognized",
] as const;
type A003State = (typeof STATE_BY_STEP)[number];

const RECORDS = ["身份信息", "设备信息"] as const;
const ACCESS = ["序列号", "接入 IP", "CA 身份认证"] as const;

function CarrierGlyph() {
  return (
    <svg className="a3-carrier-svg" viewBox="0 0 260 214" role="img" aria-label="已装入主动标识载体的设备，首次上电后向外发送接入信息">
      <rect className="a3-svg-device" x="12" y="14" width="190" height="160" rx="8" />
      <rect className="a3-svg-panel" x="30" y="32" width="116" height="124" rx="3" />
      {Array.from({ length: 4 }, (_, i) => (
        <line key={`v-${i}`} className="a3-svg-vent" x1="48" y1={54 + i * 24} x2="132" y2={54 + i * 24} />
      ))}
      <circle className="a3-svg-lamp" cx="38" cy="166" r="5" />
      <rect className="a3-svg-slot" x="158" y="66" width="62" height="82" rx="4" />
      <rect className="a3-svg-chip" x="170" y="82" width="38" height="40" rx="3" />
      <text className="a3-svg-chip-label" x="189" y="107" textAnchor="middle">
        载体
      </text>
      <path className="a3-svg-signal" pathLength="100" d="M 222 92 C 236 78 240 72 248 64" />
      <path className="a3-svg-signal" pathLength="100" d="M 222 104 C 238 98 242 94 252 88" />
    </svg>
  );
}

function GateGlyph({ open }: { open: boolean }) {
  return (
    <svg className={`a3-gate-svg${open ? " is-open" : ""}`} viewBox="0 0 140 260" aria-hidden>
      <line className="a3-gate-ground" x1="4" y1="250" x2="136" y2="250" />
      <rect className="a3-gate-post a3-gate-post-left" x="8" y="18" width="16" height="232" />
      <rect className="a3-gate-post a3-gate-post-right" x="116" y="18" width="16" height="232" />
      <rect className="a3-gate-top" x="8" y="18" width="124" height="14" />
      <path className="a3-gate-scan" d="M 30 60 H 110" />
      <path className="a3-gate-scan" d="M 30 86 H 110" />
      <path className="a3-gate-scan" d="M 30 112 H 110" />
      <text className="a3-gate-label" x="70" y="164" textAnchor="middle">
        门槛
      </text>
    </svg>
  );
}

export default function A003({ step }: ChapterStepProps) {
  const state: A003State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const dataSent = state !== "threshold-posed";
  const matched = state === "records-matched" || state === "access-subject-recognized";
  const result = state === "access-subject-recognized";

  const platformStatus = !dataSent
    ? "等待接入"
    : !matched
      ? "已接收接入信息"
      : result
        ? "匹配完成"
        : "逐项匹配";

  return (
    <div
      className={`a3-scene scene-pad${dataSent ? " is-data" : ""}${matched ? " is-matched" : ""}${result ? " is-result" : ""}`}
    >
      <header className="a3-head">
        <div className="a3-title-block">
          <p className="a3-kicker">
            <span className="a3-kicker-mark" aria-hidden />
            第一次进门 · 安全接入
          </p>
          <h1 className="a3-title">首次上电的认证门槛</h1>
        </div>
        <div className="a3-auth-mark">
          <span className="a3-auth-dot" aria-hidden />
          <span>CA 身份认证</span>
          <span className="a3-auth-divider" aria-hidden />
          <span>单向通道</span>
        </div>
      </header>

      <div className="a3-main">
        <div className="a3-flow">
          <section className="a3-carrier card" aria-label="载体端首次上电">
            <div className="a3-card-head">
              <span className="a3-card-kicker">载体端</span>
              <span className="a3-card-state">首次上电</span>
            </div>
            <CarrierGlyph />
            <div className="a3-carrier-foot">
              <span className="a3-pulse-dot" aria-hidden />
              <span>主动发起身份交互</span>
            </div>
          </section>

          <div className="a3-link a3-link-one" aria-hidden>
            <span className="a3-link-line" />
            <span className="a3-packet">
              <span className="a3-packet-head">接入信息</span>
              <span className="a3-packet-chips">
                <span>序列号</span>
                <span>接入 IP</span>
                <span>CA 认证</span>
              </span>
            </span>
            <span className="a3-link-arrow" />
          </div>

          <section className="a3-platform card" aria-label="安全接入管控平台">
            <div className="a3-card-head">
              <span className="a3-card-kicker">平台端</span>
              <span className="a3-platform-status">{platformStatus}</span>
            </div>

            <div className={`a3-platform-idle${matched ? " is-gone" : ""}`} aria-hidden={matched}>
              <div className="a3-idle-ring" aria-hidden />
              <p>安全接入管控平台</p>
              <span>{dataSent ? "已接收接入信息" : "等待载体接入"}</span>
            </div>

            <div className={`a3-compare${matched ? " is-on" : ""}`} aria-hidden={!matched}>
              <div className="a3-compare-col">
                <p className="a3-compare-label">预存记录</p>
                {RECORDS.map((r) => (
                  <span key={r} className="a3-record">
                    {r}
                  </span>
                ))}
              </div>
              <div className="a3-match-axis" aria-hidden>
                <span className="a3-match-beam" />
                <span className="a3-match-text">逐项匹配</span>
              </div>
              <div className="a3-compare-col">
                <p className="a3-compare-label">本次接入</p>
                {ACCESS.map((a) => (
                  <span key={a} className="a3-record is-access">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <div className="a3-link a3-link-two" aria-hidden>
            <span className="a3-link-line" />
            <span className="a3-link-arrow" />
          </div>

          <section className="a3-gate-zone" aria-label="认证门槛与判定结果">
            <div className="a3-gate-wrap">
              <GateGlyph open={result} />
              <div className={`a3-gate-question${result ? " is-gone" : ""}`}>
                <span>有没有资格进门？</span>
              </div>
            </div>

            <div className="a3-outcomes" aria-hidden={!result}>
              <div className="a3-outcome is-pass">
                <span className="a3-outcome-kicker">匹配通过</span>
                <strong>进入标识注册</strong>
              </div>
              <div className="a3-outcome is-fail">
                <span className="a3-outcome-kicker">匹配不通过</span>
                <strong>注册链路终止</strong>
              </div>
            </div>
          </section>
        </div>

        <section
          className={`a3-result${result ? " is-final" : " is-pending"}`}
          aria-label={result ? "认证门槛结果" : "门槛结果位，等待判定"}
        >
          {result ? (
            <>
              <div className="a3-result-main">
                <span className="a3-result-label">门槛结果</span>
                <p className="a3-exact">匹配通过才允许进入标识注册；不通过，注册链路不能继续</p>
              </div>
              <div className="a3-result-side">
                <p className="a3-takeaway">认证是进入注册的门槛</p>
                <p className="a3-subject">载体成为平台可识别的接入主体</p>
              </div>
            </>
          ) : (
            <div className="a3-result-pending">
              <span className="a3-result-pending-label">门槛结果位</span>
              <span className="a3-result-pending-text">
                {state === "threshold-posed"
                  ? "等待接入信息"
                  : state === "access-data-sent"
                    ? "已接收接入信息"
                    : "逐项匹配中"}
              </span>
              <span className="a3-result-pending-dots" aria-hidden>
                ···
              </span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
