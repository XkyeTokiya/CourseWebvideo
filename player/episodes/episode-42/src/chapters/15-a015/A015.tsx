import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A015.css";

const states = ["pattern-banded", "criteria-nailed", "module-closed"] as const;

const INDUSTRIES = [
  { name: "热力", object: "表计 · 执行部件", carrier: "UICC", action: "温控 · 计量 · 调节" },
  { name: "燃气", object: "入户燃气表", carrier: "安全芯片", action: "抄表 · 监管" },
  { name: "装备制造", object: "大型装备", carrier: "通信模组", action: "远程采集 · 状态查询" },
  { name: "智能模具", object: "模具装备", carrier: "通信模组", action: "作业实时监测" },
  { name: "数控机床", object: "生产设备", carrier: "安全芯片", action: "加工数据 · 资产管理" },
] as const;

const MODULES = ["载体形态", "注册与上报", "服务与安全角色", "行业选择"] as const;

export default function A015({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const criteriaOn = step >= 1;
  const closed = step >= 2;

  return (
    <div className="ml-scene scene-pad" data-state={state}>
      <header className="ml-head">
        <h1 className="ml-title">收束：依据是需求，不是行业名称</h1>
        <div className="ml-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className="ml-body">
        <section className="ml-top">
          <div className="ml-band">
            <div className="ml-band-head">
              <span className="ml-kicker">同一套主动载体机制</span>
              <span className="ml-band-note">因对象与管理动作不同，落到五类行业</span>
            </div>
            <ul className="ml-industries">
              {INDUSTRIES.map((industry, index) => (
                <li key={industry.name} style={{ animationDelay: `${140 + index * 110}ms` }}>
                  <span className="ml-industry-name">{industry.name}</span>
                  <div className="ml-industry-rows">
                    <span className="ml-industry-row">
                      <b>对象</b>
                      {industry.object}
                    </span>
                    <span className="ml-industry-row ml-industry-row-carrier">
                      <b>载体</b>
                      {industry.carrier}
                    </span>
                    <span className="ml-industry-row">
                      <b>动作</b>
                      {industry.action}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="ml-band-spine" aria-hidden />
          </div>

          <aside className={`ml-note${criteriaOn ? " is-on" : ""}`}>
            <span className="ml-note-kicker">判断依据</span>
            <div className="ml-note-ghost" aria-hidden>
              <b>?</b>
              <em>先看需求</em>
            </div>
            <ul className="ml-criteria">
              <li>
                <span className="ml-criteria-no">01</span>
                要不要主动联网
              </li>
              <li>
                <span className="ml-criteria-no">02</span>
                需要什么数据
              </li>
              <li>
                <span className="ml-criteria-no">03</span>
                要不要远程管理
              </li>
            </ul>
            <p className="ml-note-foot">
              行业名称
              <span className="ml-strike">本身</span>
              不构成依据
            </p>
          </aside>
        </section>

        <section className={`ml-module${closed ? " is-on" : ""}`}>
          <span className="ml-module-ghost" aria-hidden>
            模块四主线 · 待收束
          </span>
          <div className="ml-module-head">
            <span className="ml-module-label">模块四主线</span>
            <span className="ml-module-note">四段收拢，回到行业选择</span>
          </div>
          <ol className="ml-module-list">
            {MODULES.map((module, index) => (
              <li key={module}>
                <span className="ml-module-no">0{index + 1}</span>
                <span className="ml-module-name">{module}</span>
              </li>
            ))}
          </ol>
          <div className="ml-module-return" aria-hidden>
            <svg viewBox="0 0 520 64">
              <path
                d="M504 4 V36 C504 50 492 56 474 56 H34"
                pathLength={1}
                className="ml-return-line"
              />
              <path d="M44 48 L28 56 L44 64 Z" className="ml-return-head" />
            </svg>
            <span>回到上方的模式带</span>
          </div>
        </section>
      </div>
    </div>
  );
}
