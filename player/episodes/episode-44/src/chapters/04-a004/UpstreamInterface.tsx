import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import placeholderM002 from "./assets/M002.png";
import "./UpstreamInterface.css";

const stateByStep = [
  "roles-located",
  "upstream-actions-listed",
  "responsibility-clarified",
] as const;
type UpstreamState = (typeof stateByStep)[number];

const ROLES: ReadonlyArray<{ name: string; up: boolean }> = [
  { name: "国家顶级节点", up: true },
  { name: "递归节点", up: false },
  { name: "企业节点", up: false },
  { name: "标识注册管理机构", up: false },
];

const ACTIONS: ReadonlyArray<{ no: string; label: string; note: string }> = [
  { no: "01", label: "提交对接申请", note: "先提交对接申请" },
  { no: "02", label: "同步三类数据", note: "标识注册 · 业务 · 运行数据" },
  { no: "03", label: "接受运行监测", note: "接受国家顶级节点的运行监测" },
  { no: "04", label: "业务应急接管", note: "必要的时候，由国家顶级节点实施" },
];

export default function UpstreamInterface({ step }: ChapterStepProps) {
  const state: UpstreamState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);
  const railRoles = stateIndex >= 0;
  const railActions = stateIndex >= 1;
  const railResponsibility = stateIndex >= 2;

  return (
    <div className="scene-pad a4-scene" data-state={state}>
      <header className="a4-head">
        <p className="a4-kicker">第二问 · 接口</p>
        <h1 className="a4-title">
          向上对接<em>国家顶级节点</em>
        </h1>
        <p className="a4-sub">四类角色里，先看上行这一头</p>
      </header>

      <div className="a4-main">
        <aside className="a4-side">
          <figure className="a4-media">
            <img src={placeholderM002} alt="国家顶级节点侧运行环境，占位图" />
            <figcaption>
              <span className="a4-media-id">M002 · 国家顶级节点运行现场</span>
              <span className="a4-media-note">占位图 · 原图待提供</span>
            </figcaption>
          </figure>

          <div className="a4-uplink" aria-label="二级节点向上对接国家顶级节点">
            <span className="a4-uplink-kicker">上行一侧</span>
            <span className="a4-uplink-node is-top">国家顶级节点</span>
            <svg className="a4-uplink-arrow" viewBox="0 0 60 92" aria-hidden>
              <path d="M30 86V10" pathLength="1" />
              <path d="M20 22l10-12 10 12" />
            </svg>
            <span className="a4-uplink-node">二级节点</span>
            <span className="a4-uplink-note">角色关系 · 向上对接</span>
          </div>
        </aside>

        <div className="a4-rails">
          <section className={`a4-rail a4-rail-roles${railRoles ? " is-on" : ""}`}>
            <header className="a4-rail-head">
              <span className="a4-rail-kicker">阅读项一 · 四类对接角色</span>
              <span className="a4-rail-tag">上行这一头</span>
            </header>
            <div className="a4-roles">
              {ROLES.map((role, index) => (
                <div
                  key={role.name}
                  className={`a4-role${role.up ? " is-up" : ""}`}
                  style={{ "--a4-i": String(index) } as CSSProperties}
                >
                  <span className="a4-role-name">{role.name}</span>
                  {role.up && <span className="a4-role-mark">↑ 向上</span>}
                </div>
              ))}
            </div>
          </section>

          <section className={`a4-rail a4-rail-actions${railActions ? " is-on" : ""}`}>
            <header className="a4-rail-head">
              <span className="a4-rail-kicker">阅读项二 · 对上四项动作</span>
              <span className="a4-rail-tag">{railActions ? "按关系核对" : "待展开"}</span>
            </header>
            {railActions ? (
              <ol className="a4-actions">
                {ACTIONS.map((action, index) => (
                  <li
                    key={action.no}
                    className="a4-action"
                    style={{ "--a4-i": String(index) } as CSSProperties}
                  >
                    <span className="a4-action-no hero-num">{action.no}</span>
                    <div className="a4-action-copy">
                      <p className="a4-action-label">{action.label}</p>
                      <p className="a4-action-note">{action.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="a4-pending">四类角色确认后，再展开对上动作</p>
            )}
          </section>

          <section
            className={`a4-rail a4-rail-responsibility${railResponsibility ? " is-on" : ""}`}
          >
            <header className="a4-rail-head">
              <span className="a4-rail-kicker">阅读项三 · 这一段在讲什么</span>
              <span className="a4-rail-tag">{railResponsibility ? "责任关系" : "待收束"}</span>
            </header>
            {railResponsibility ? (
              <div className="a4-responsibility">
                <p className="a4-exact">这几项描述的是责任关系和服务连续性，不是界面操作</p>
                <span className="a4-stamp">服务连续性</span>
              </div>
            ) : (
              <p className="a4-pending">四项动作落齐后，再收束这一段的判断</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
