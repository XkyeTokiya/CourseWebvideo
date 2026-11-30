import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006Chapter.css";

export default function A006Chapter({ step }: ChapterStepProps) {
  const flexible = step >= 1;
  const thesis = step >= 2;

  return (
    <div className="a6-scene scene-pad" data-step={step}>
      <header className="a6-head">
        <h1 className="a6-title">基础功能与可配置空间</h1>
        <span className="a6-head-rule rule" aria-hidden />
      </header>

      <div className="a6-main">
        <section className="a6-card a6-card-base card">
          <p className="a6-label">基础功能</p>
          <div className="a6-sockets">
            <p className="a6-socket">标识注册</p>
            <p className="a6-socket">标识解析</p>
          </div>
          <p className="a6-exact">标识注册、标识解析是基础功能</p>
        </section>

        <section className={`a6-card a6-card-flex card${flexible ? " is-on" : ""}`}>
          <p className="a6-label">可配置空间</p>
          <p className="a6-flex-lead">按自己的规模与需求</p>
          <ul className="a6-flex-list">
            <li>
              <span className="a6-flex-key">管理方式</span>
              <span className="a6-flex-val">企业自行建立</span>
            </li>
            <li>
              <span className="a6-flex-key">应用服务</span>
              <span className="a6-flex-val">在标识之上对接业务系统</span>
            </li>
          </ul>
        </section>
      </div>

      <div className={`a6-thesis${thesis ? " is-on" : ""}`} aria-hidden={!thesis}>
        <div className="a6-tokens">
          <span className="a6-token">ERP</span>
          <span className="a6-token">MES</span>
          <span className="a6-token">WMS</span>
        </div>
        <p className="a6-thesis-text">只是通用举例，不是所有企业的必选清单</p>
        <p className="a6-thesis-tail">企业可结合自身需要决定如何组合</p>
      </div>
    </div>
  );
}
