import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A013.css";

const states = ["cost-interference-band", "security-band", "verification-boundary"] as const;

export default function A013({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const securityOn = phase >= 1;
  const boundaryOn = phase >= 2;

  return (
    <div className={`cr-scene scene-pad cr-phase-${phase}`}>
      <header className="cr-head">
        <h1 className="cr-title">能力越强，约束越要一起看</h1>
      </header>

      <div className="cr-body">
        <section className="cr-bands" aria-label="成本、抗干扰、保密与验证边界">
          <article className="cr-band">
            <span className="cr-band-tag">成本</span>
            <p className="cr-band-text">RFID 的成本相对较高，大批量应用时，这笔成本尤其要算清楚</p>
            <span className="cr-band-tag cr-band-tag--second">抗干扰</span>
            <p className="cr-band-text">
              抗干扰能力一般，具体场景的环境条件会直接影响使用效果
            </p>
          </article>

          <article
            className={`cr-band cr-band--security${securityOn ? " is-on" : ""}`}
            aria-hidden={!securityOn}
          >
            <span className="cr-band-tag">保密性</span>
            <p className="cr-band-text">
              访问控制或加密能提供一定保护；信息仍存在被非法读取、恶意篡改和隐私泄露的风险
            </p>
          </article>

          <article
            className={`cr-band cr-band--boundary${boundaryOn ? " is-on" : ""}`}
            aria-hidden={!boundaryOn}
          >
            <span className="cr-band-tag">边界</span>
            <p className="cr-band-exact">不能把 RFID 当成天然安全、绝对保密</p>
            <p className="cr-band-note">访问控制和防护措施到底管不管用，要在具体方案里验证</p>
          </article>
        </section>

        <aside className={`cr-side${boundaryOn ? " is-on" : ""}`} aria-hidden={!boundaryOn}>
          <span className="cr-side-tag">方案验证</span>
          <p className="cr-side-text">防护是否管用，要在具体方案里验证</p>
          <span className="cr-side-line" aria-hidden />
        </aside>
      </div>

      <div className={`cr-judgment${boundaryOn ? " is-on" : ""}`} aria-hidden={!boundaryOn}>
        <span className="cr-judgment-tag">收束</span>
        <p className="cr-judgment-text">
          这些约束决定一个场合能不能把 RFID 用起来、用得好
        </p>
      </div>
    </div>
  );
}
