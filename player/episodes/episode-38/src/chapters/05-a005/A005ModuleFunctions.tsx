import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A005ModuleFunctions.css";

const states = [
  "module-positioned",
  "units-read",
  "common-functions",
  "interface-boundary",
] as const;

const UNITS = [
  {
    index: "01",
    name: "主功能模块",
    duty: "处理核心信号与协议",
    marker: "mf-marker-1",
  },
  {
    index: "02",
    name: "天线接口单元",
    duty: "连接射频天线",
    marker: "mf-marker-2",
  },
  {
    index: "03",
    name: "功能接口单元",
    duty: "与终端主板交换信号",
    marker: "mf-marker-3",
  },
] as const;

export default function A005ModuleFunctions({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const unitsOn = active >= 1;
  const moreOn = active >= 2;
  const interfaceOn = active >= 3;

  return (
    <section className="mf-scene scene-pad" data-state={state} aria-label="A005 模组的功能单元">
      <header className="mf-head">
        <h1 className="mf-title">通信模组：把工业对象接入网络的一组功能单元</h1>
      </header>

      <div className="mf-main">
        <figure className="mf-media">
          <div className="mf-photo">
            <img src={m003} alt="模组、终端主板与天线的观察工作台图占位，正式图待提供" />
            <span className="mf-photo-tag">占位图 · 正式图待提供</span>
            {UNITS.map((unit) => (
              <span key={unit.index} className={`mf-marker ${unit.marker}`} aria-hidden>
                {unit.index}
              </span>
            ))}
          </div>
          <figcaption className="mf-cap">
            <span>观察工作台 · 模组 / 终端主板 / 天线</span>
            <span className="mf-cap-note">只作观察语境</span>
          </figcaption>
        </figure>

        <div className="mf-notes">
          <article className="mf-position">
            <span className="mf-position-index hero-num">00</span>
            <div>
              <p className="mf-kicker">先定位</p>
              <p className="mf-position-line">不是一张孤立的标签，而是一组功能单元</p>
              <p className="mf-position-sub">任务是替工业对象把网络接上</p>
            </div>
          </article>

          <div className="mf-units">
            {UNITS.map((unit, i) => (
              <article
                key={unit.index}
                className={`mf-unit mf-unit-${i + 1}${unitsOn ? " is-on" : ""}`}
              >
                <span className="mf-unit-index hero-num">{unit.index}</span>
                <div className="mf-unit-body" aria-hidden={!unitsOn}>
                  <p className="mf-unit-name">{unit.name}</p>
                  <p className="mf-unit-duty">{unit.duty}</p>
                </div>
              </article>
            ))}
          </div>

          <article className={`mf-more${moreOn ? " is-on" : ""}`} aria-hidden={!moreOn}>
            <div className="mf-more-head">
              <p className="mf-kicker">主功能模块常见功能</p>
              <p className="mf-exact">具体划分取决于模组设计</p>
            </div>
            <ul className="mf-chips">
              <li>基带处理</li>
              <li>射频通信</li>
              <li>电源管理</li>
            </ul>
          </article>

          <article className={`mf-interfaces${interfaceOn ? " is-on" : ""}`} aria-hidden={!interfaceOn}>
            <p className="mf-kicker">两类接口，各自接住</p>
            <div className="mf-interface-row">
              <div className="mf-interface-card">
                <span className="mf-interface-name">天线接口单元</span>
                <span className="mf-interface-link" aria-hidden>→</span>
                <span className="mf-interface-target">射频天线</span>
              </div>
              <div className="mf-interface-card">
                <span className="mf-interface-name">功能接口单元</span>
                <span className="mf-interface-link is-double" aria-hidden>↔</span>
                <span className="mf-interface-target">终端主板</span>
              </div>
            </div>
            <p className="mf-interface-note">信号从这儿进进出出</p>
          </article>
        </div>
      </div>
    </section>
  );
}
