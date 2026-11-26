import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const states = ["identity-linked", "lifecycle-managed", "compatibility-bounded"] as const;
const ACTIONS = ["变更", "删除", "查询", "运营统计"] as const;

export default function A003Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stateIndex = states.indexOf(state);
  const lifeOn = stateIndex >= 1;
  const compatOn = stateIndex >= 2;

  return (
    <div className={`a3-scene scene-pad${lifeOn ? " is-life" : ""}${compatOn ? " is-compat" : ""}`}>
      <header className="a3-head">
        <p className="a3-kicker">注册 · 从建立到退役</p>
        <h1 className="a3-title">标识注册：建立对象与编码的关联</h1>
      </header>

      <div className="a3-grid">
        <div className="a3-row a3-row1">
          <section className="a3-band a3-band1">
            <div className="a3-band-head">
              <span className="a3-band-no hero-num">01</span>
              <div className="a3-band-name">
                <span className="a3-band-label">身份关联</span>
                <span className="a3-band-tag">登记身份</span>
              </div>
            </div>
            <div className="a3-flow">
              <div className="a3-object">
                <span className="a3-object-tag">对象信息</span>
                <div className="a3-object-chips">
                  <span>设备</span>
                  <span>产品</span>
                </div>
                <span className="a3-object-lines" aria-hidden />
              </div>
              <div className="a3-joint">
                <span className="a3-joint-line" aria-hidden />
                <span className="a3-joint-label">关联</span>
              </div>
              <div className="a3-code">
                <span className="a3-code-tag">标识编码</span>
                <span className="a3-code-field" aria-hidden />
                <span className="a3-code-foot">分配给对象</span>
              </div>
              <div className="a3-store">
                <span className="a3-store-arrow">→</span>
                <span className="a3-store-label">存进节点</span>
                <span className="a3-store-slot" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>
          </section>
          <aside className="a3-note a3-note1 is-on">
            <div className="a3-note-content">
              <span className="a3-note-kicker">登记身份</span>
              <p className="a3-note-text">
                对象信息与标识编码<em>关联</em>，存进节点
              </p>
              <span className="a3-note-foot">第一步 · 建立身份</span>
            </div>
          </aside>
        </div>

        <div className="a3-row a3-row2">
          <section className="a3-band a3-band2">
            <div className="a3-band-head">
              <span className="a3-band-no hero-num">02</span>
              <div className="a3-band-name">
                <span className="a3-band-label">注册生命周期管理</span>
                <span className="a3-band-tag">从建立管到退役</span>
              </div>
            </div>
            <div className="a3-track">
              <span className="a3-rail" aria-hidden />
              <span className="a3-end is-start"><i />建立</span>
              <div className="a3-actions">
                {ACTIONS.map((action, i) => (
                  <span
                    key={action}
                    className="a3-action"
                    style={{ "--a3-i": String(i) } as CSSProperties}
                  >
                    {action}
                  </span>
                ))}
              </div>
              <span className="a3-end is-finish">退役<i /></span>
            </div>
            <p className="a3-band-foot">注册带着一批管理动作</p>
          </section>
          <aside className={`a3-note a3-note2${lifeOn ? " is-on" : ""}`}>
            <div className="a3-note-content">
              <span className="a3-note-kicker">对象会变</span>
              <p className="a3-note-text">
                位置挪了、型号改了，还要<em>查、改、统计</em>
              </p>
              <span className="a3-note-foot">变更 · 删除 · 查询 · 运营统计</span>
            </div>
            <span className="a3-note-ghost">待展开</span>
          </aside>
        </div>

        <div className="a3-row a3-row3">
          <section className="a3-band a3-band3">
            <div className="a3-band-head">
              <span className="a3-band-no hero-num">03</span>
              <div className="a3-band-name">
                <span className="a3-band-label">兼容边界</span>
                <span className="a3-band-tag">至少一种公共标识</span>
              </div>
            </div>
            <div className="a3-compat">
              <div className="a3-id is-public">
                <span className="a3-id-tag">公共标识</span>
                <span className="a3-id-main">标识体系中的公共标识</span>
              </div>
              <div className="a3-map-arrow">
                <span className="a3-map-arrow-label">翻译 / 映射</span>
                <span className="a3-map-arrow-line" aria-hidden />
                <span className="a3-map-arrow-glyph">↔</span>
              </div>
              <div className="a3-id is-private">
                <span className="a3-id-tag">私有标识</span>
                <span className="a3-id-main">企业自用编码</span>
              </div>
            </div>
            <p className="a3-band-foot">两边的数据才能相互认得</p>
          </section>
          <aside className={`a3-note a3-note3${compatOn ? " is-on" : ""}`}>
            <div className="a3-note-content">
              <span className="a3-note-kicker">兼容边界</span>
              <p className="a3-note-text">
                私有标识与公共标识<em>可翻译、可映射</em>
              </p>
              <span className="a3-note-foot">生命周期之外的一条边界</span>
            </div>
            <span className="a3-note-ghost">待展开</span>
          </aside>
        </div>
      </div>
    </div>
  );
}
