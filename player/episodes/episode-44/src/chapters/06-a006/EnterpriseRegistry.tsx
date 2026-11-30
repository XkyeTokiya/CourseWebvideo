import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import placeholderM003 from "./assets/M003.png";
import "./EnterpriseRegistry.css";

const stateByStep = [
  "enterprise-access-open",
  "enterprise-runtime-managed",
  "registry-channel-added",
  "four-interfaces-closed",
] as const;
type EnterpriseState = (typeof stateByStep)[number];

const RUNTIME_ITEMS = ["数据同步", "服务状态监测", "上报企业节点信息"] as const;
const REGISTRY_ITEMS = ["责任主体基本信息", "所属行业", "联系人"] as const;
const INTERFACES = ["上级对接", "递归查询", "企业接入", "注册管理"] as const;

const CARDS = [
  {
    no: "01",
    kicker: "企业接入",
    title: "先能接进来，也要有接入管理规范",
    text: "支持企业节点接入，并制定必要的接入管理规范。",
    kind: "access",
    wait: "先确立企业节点接入",
  },
  {
    no: "02",
    kicker: "企业侧运行",
    title: "接入之后，进入运行管理",
    text: "跟企业节点做数据同步，监测服务状态，按要求向国家顶级节点上报企业节点信息。",
    kind: "runtime",
    wait: "接入之后，再展开运行管理",
  },
  {
    no: "03",
    kicker: "注册管理",
    title: "另一条向外的通道",
    text: "向标识注册管理机构提交责任主体基本信息、所属行业、联系人等必要注册信息。",
    kind: "registry",
    wait: "运行管理之外，再接注册通道",
  },
  {
    no: "04",
    kicker: "四类接口收束",
    title: "四类接口，逐项核对",
    text: "四类接口并列：上级对接、递归查询、企业接入、注册管理，建设和验收逐项核对",
    kind: "interfaces",
    wait: "三条关系接齐后，再收束四类接口",
  },
] as const;

function CardDemo({ kind }: { kind: (typeof CARDS)[number]["kind"] }) {
  if (kind === "access") {
    return (
      <div className="a6-access">
        <span className="a6-access-node is-enterprise">企业节点</span>
        <span className="a6-access-line" aria-hidden />
        <span className="a6-access-node">二级节点</span>
        <span className="a6-access-tag">接入 + 管理规范</span>
      </div>
    );
  }
  if (kind === "runtime") {
    return (
      <ul className="a6-runtime">
        {RUNTIME_ITEMS.map((item, index) => (
          <li key={item} style={{ "--a6-i": String(index) } as CSSProperties}>
            <span className="a6-tick" aria-hidden>
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5L10 17.5L19 6.5" pathLength="1" />
              </svg>
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (kind === "registry") {
    return (
      <ul className="a6-registry">
        {REGISTRY_ITEMS.map((item, index) => (
          <li key={item} style={{ "--a6-i": String(index) } as CSSProperties}>
            <span className="a6-registry-mark" aria-hidden>
              ↘
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="a6-interfaces">
      {INTERFACES.map((item, index) => (
        <span key={item} className="a6-interface" style={{ "--a6-i": String(index) } as CSSProperties}>
          <span className="a6-interface-tick" aria-hidden>
            ✓
          </span>
          {item}
        </span>
      ))}
    </div>
  );
}

export default function EnterpriseRegistry({ step }: ChapterStepProps) {
  const state: EnterpriseState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);

  return (
    <div className="scene-pad a6-scene" data-state={state}>
      <header className="a6-head">
        <p className="a6-kicker">第二问 · 接口 / 企业侧</p>
        <h1 className="a6-title">企业节点与注册管理机构</h1>
        <p className="a6-sub">接入之后进入运行管理，另一条通道是注册信息</p>
      </header>

      <div className="a6-main">
        <aside className="a6-side">
          <figure className="a6-media">
            <img src={placeholderM003} alt="企业节点侧现场，占位图" />
            <figcaption>
              <span className="a6-media-id">M003 · 企业节点侧现场</span>
              <span className="a6-media-note">占位图 · 原图待提供</span>
            </figcaption>
          </figure>
          <div className="a6-context">
            <span className="a6-context-kicker">企业节点侧</span>
            <div className="a6-context-icon" aria-hidden>
              <svg viewBox="0 0 120 120">
                <path d="M60 16l34 20v40L60 96 26 76V36z" />
                <path d="M44 56h32M44 68h22" />
                <circle cx="60" cy="44" r="8" />
              </svg>
            </div>
            <p className="a6-context-title">企业节点</p>
            <div className="a6-context-tags">
              <span>接入</span>
              <span>运行</span>
              <span>注册</span>
            </div>
          </div>
        </aside>

        <ol className="a6-grid" aria-label="企业侧与注册管理的四条总结项">
          {CARDS.map((card, index) => {
            const filled = stateIndex >= index;
            return (
              <li
                key={card.no}
                className={`a6-card${filled ? " is-filled" : ""}`}
                style={{ "--a6-i": String(index) } as CSSProperties}
              >
                <div className="a6-card-top">
                  <span className="a6-card-no hero-num">{card.no}</span>
                  <span className="a6-card-side">
                    <span className="a6-card-kicker">{filled ? card.kicker : "待承接"}</span>
                    {filled && card.kind === "interfaces" && (
                      <span className="a6-card-stamp">逐项核对</span>
                    )}
                  </span>
                </div>
                {filled ? (
                  <>
                    <h2 className="a6-card-title">{card.title}</h2>
                    <div className="a6-card-demo">
                      <CardDemo kind={card.kind} />
                    </div>
                    <p className="a6-card-text">{card.text}</p>
                  </>
                ) : (
                  <p className="a6-card-wait">{card.wait}</p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
