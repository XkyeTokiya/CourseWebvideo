import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";

const states = ["records-piling", "capabilities-mapped", "takeaway-formed"] as const;

const RECORDS = [
  { name: "注册信息", kind: "info" },
  { name: "解析日志", kind: "log" },
  { name: "解析统计量", kind: "stat" },
] as const;

const STAT_BARS = [0, 1, 2, 3, 4];

const STACK_SLIPS = [0, 1, 2].flatMap((col) =>
  Array.from({ length: 9 }, (_, n) => ({
    key: `${col}-${n}`,
    col,
    offset: n,
    rot: ((col * 9 + n * 5) % 11) - 5,
    delay: 380 + col * 100 + n * 110,
  })),
);

const LOOSE_SLIPS = [
  { key: "l0", x: 6, y: 26, rot: -8, delay: 780 },
  { key: "l1", x: 27, y: 4, rot: 6, delay: 900 },
  { key: "l2", x: 50, y: 30, rot: -3, delay: 1020 },
  { key: "l3", x: 71, y: 8, rot: 9, delay: 1140 },
  { key: "l4", x: 91, y: 34, rot: -6, delay: 1260 },
] as const;

export default function A006Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stateIndex = states.indexOf(state);
  const capsOn = stateIndex >= 1;
  const doneOn = stateIndex >= 2;

  return (
    <div className={`a6-scene scene-pad${capsOn ? " is-caps" : ""}${doneOn ? " is-done" : ""}`}>
      <header className="a6-head">
        <p className="a6-kicker">数据 · 记录怎么管</p>
        <h1 className="a6-title">数据管理：让记录可查可治理</h1>
      </header>

      <div className="a6-body">
        <section className="a6-band a6-records">
          <div className="a6-band-head">
            <span className="a6-band-tag">记录</span>
            <span className="a6-band-note">注册和解析一路跑下来，不断产生</span>
          </div>
          <div className="a6-record-row">
            {RECORDS.map((record) => (
              <article className={`a6-record is-${record.kind}`} key={record.name}>
                <h2 className="a6-record-name">{record.name}</h2>
                <div className="a6-glyph" aria-hidden>
                  {record.kind === "info" && (
                    <span className="a6-g a6-g-info">
                      <span className="a6-g-plate">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="a6-g-wire" />
                      <span className="a6-g-tag" />
                    </span>
                  )}
                  {record.kind === "log" && (
                    <span className="a6-g a6-g-log">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                  {record.kind === "stat" && (
                    <span className="a6-g a6-g-stat">
                      {STAT_BARS.map((bar) => (
                        <i key={bar} />
                      ))}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="a6-govern">
          <div className="a6-pile" aria-hidden>
            {[0, 1, 2].map((col) => (
              <div className="a6-stack" key={col}>
                {STACK_SLIPS.filter((slip) => slip.col === col).map((slip) => (
                  <i
                    key={slip.key}
                    className="a6-slip"
                    style={
                      {
                        "--rot": `${slip.rot}deg`,
                        "--n": String(slip.offset),
                        "--delay": `${slip.delay}ms`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            ))}
            <span className="a6-loose">
              {LOOSE_SLIPS.map((slip) => (
                <i
                  key={slip.key}
                  className="a6-slip is-loose"
                  style={
                    {
                      "--rot": `${slip.rot}deg`,
                      "--x": String(slip.x),
                      "--y": String(slip.y),
                      "--delay": `${slip.delay}ms`,
                    } as CSSProperties
                  }
                />
              ))}
            </span>
          </div>

          <section className="a6-caps">
            <div className="a6-band-head">
              <span className="a6-band-tag is-govern">治理</span>
              <span className="a6-band-note">数据管理覆盖这些记录</span>
            </div>
            <div className="a6-caps-plate">
              <div className="a6-caps-cols">
                <article className="a6-cap">
                  <span className="a6-cap-glyph is-meta" aria-hidden>
                    <i />
                    <i />
                  </span>
                  <h2 className="a6-cap-name">元数据管理</h2>
                  <p className="a6-cap-term">
                    <span>元数据</span>：描述数据本身的数据
                  </p>
                </article>
                <article className="a6-cap">
                  <span className="a6-cap-glyph is-master" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                  <h2 className="a6-cap-name">主数据上报</h2>
                  <p className="a6-cap-term">
                    <span>主数据</span>：企业里最基础、各处都会用到的那一类数据
                  </p>
                </article>
                <article className="a6-cap is-data">
                  <span className="a6-cap-glyph is-bigdata" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                  <h2 className="a6-cap-name">与企业大数据结合</h2>
                  <p className="a6-cap-words">存储 · 治理 · 分析</p>
                </article>
              </div>
            </div>
          </section>
        </div>

        <div className={`a6-takeaway${doneOn ? " is-on" : ""}`}>
          <span className="a6-takeaway-label">数据管理回答</span>
          <div className="a6-verdict">
            <span className="a6-verdict-word">可用</span>
            <span className="a6-verdict-word">可查</span>
            <span className="a6-verdict-word">可治理</span>
          </div>
        </div>
      </div>
    </div>
  );
}
