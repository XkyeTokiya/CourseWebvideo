import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A002LabelBoundary.css";

const states = [
  "label-entry-limited",
  "three-problems",
  "mechanism-paired",
  "active-association",
] as const;

const ROWS = [
  { id: "row-1", index: "01", kicker: "入口的边界" },
  { id: "row-2", index: "02", kicker: "三类问题同时出现" },
  { id: "row-3", index: "03", kicker: "配套机制" },
  { id: "row-4", index: "04", kicker: "转入主动承载" },
] as const;

export default function A002LabelBoundary({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const rowOn = (i: number) => active >= i;

  return (
    <section className="lb-scene scene-pad" data-state={state} aria-label="A002 标签不是全部答案">
      <header className="lb-head">
        <h1 className="lb-title">标签能承载身份入口，但还不够</h1>
      </header>

      <div className="lb-main">
        <figure className="lb-media">
          <div className="lb-photo">
            <img src={m002} alt="设备与标识载体在工业环境中的观察图占位，正式图待提供" />
            <span className="lb-photo-tag">占位图 · 正式图待提供</span>
            <span className="lb-photo-label">工业环境 · 设备与标识载体</span>
          </div>
          <figcaption className="lb-cap">
            <span>观察语境</span>
            <span className="lb-cap-note">标签只是入口</span>
          </figcaption>
        </figure>

        <div className="lb-rail">
          {ROWS.map((row, i) => (
            <article
              key={row.id}
              className={`lb-row ${row.id}${rowOn(i) ? " is-on" : ""}${active === i ? " is-current" : ""}`}
            >
              <span className="lb-row-idx hero-num">{row.index}</span>

              <div className="lb-row-body" aria-hidden={!rowOn(i)}>
                <p className="lb-kicker">{row.kicker}</p>

                {i === 0 && (
                  <>
                    <p className="lb-row-hero">只把身份印在标签上、贴在设备表面</p>
                    <p className="lb-row-note">设备一多，标签就难以应付</p>
                  </>
                )}

                {i === 1 && (
                  <>
                    <p className="lb-row-note">设备型号、厂商不同，系统之间还要交换数据</p>
                    <ul className="lb-problem-chips">
                      <li>身份认证</li>
                      <li>跨系统交互</li>
                      <li>数据安全</li>
                    </ul>
                  </>
                )}

                {i === 2 && (
                  <>
                    <p className="lb-exact">
                      标签可以承载身份入口；设备身份认证、跨系统交互和数据安全还需要识读设备、应用系统及相应安全机制配合
                    </p>
                    <ul className="lb-mech-chips">
                      <li>识读设备</li>
                      <li>应用系统</li>
                      <li>安全机制</li>
                    </ul>
                  </>
                )}

                {i === 3 && (
                  <>
                    <p className="lb-row-hero">需要主动通信的设备</p>
                    <p className="lb-row-note">工业ID也可以与通信模组或工业互联网终端关联起来</p>
                    <div className="lb-next">
                      <span>通信模组</span>
                      <span>工业互联网终端</span>
                      <em aria-hidden>→</em>
                      <strong>各管什么、怎么承载</strong>
                    </div>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
