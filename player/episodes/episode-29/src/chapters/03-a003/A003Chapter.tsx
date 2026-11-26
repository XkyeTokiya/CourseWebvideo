import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003Chapter.css";

const states = ["rules-first", "prefix-and-standards", "standard-boundary"] as const;
type A3State = (typeof states)[number];

const stateByStep: A3State[] = [
  "rules-first",
  "prefix-and-standards",
  "standard-boundary",
];

const SPECS = [
  { key: "code", name: "编码规范" },
  { key: "onboard", name: "企业节点对接规范" },
  { key: "api", name: "接口规范" },
  { key: "meta", name: "元数据规范" },
] as const;

export default function A003Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const routed = state !== "rules-first";
  const bounded = state === "standard-boundary";

  return (
    <div className="a3-scene scene-pad" data-state={state}>
      <header className="a3-head">
        <h1 className="a3-title">规矩先定好</h1>
        <span className="a3-head-rule rule" aria-hidden />
      </header>

      <div className={`a3-route${routed ? " is-routed" : ""}`}>
        <div className="a3-stop" data-stop="left">
          <span className="a3-stop-kicker">申请</span>
          <span className="a3-stop-name">标识前缀</span>
        </div>

        <span className="a3-wire" data-wire="left" aria-hidden />

        <div className="a3-hub">
          <span className="a3-hub-kicker">中间层</span>
          <span className="a3-hub-name">二级节点</span>
        </div>

        <span className="a3-wire" data-wire="right" aria-hidden />

        <div className="a3-stop" data-stop="right">
          <span className="a3-stop-kicker">分配下一级前缀</span>
          <span className="a3-stop-name">企业节点</span>
        </div>
      </div>

      <p className={`a3-exact${routed ? " is-on" : ""}`} aria-hidden={!routed}>
        承担标识规范管理：申请标识前缀，再把下一级前缀分配给企业节点
      </p>

      <div className="a3-body">
        <div
          className={`a3-duty${state === "rules-first" ? " is-on" : ""}`}
          aria-hidden={state !== "rules-first"}
        >
          <p className="a3-kicker">职责</p>
          <p className="a3-duty-text">承担标识规范管理</p>
        </div>

        <div className={`a3-specs${routed ? " is-on" : ""}${bounded ? " is-weak" : ""}`}>
          <p className="a3-kicker">结合自己服务的行业，制定</p>
          <ul className="a3-spec-list">
            {SPECS.map((s) => (
              <li key={s.key} className="a3-spec card">
                <span className="a3-spec-idx">规范</span>
                <span className="a3-spec-name">{s.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="a3-boundary" aria-hidden={!bounded}>
        <p className="a3-kicker">规范的边界</p>
        <p className="a3-boundary-text">
          规范定的是接入和交换的规则，不替企业决定业务数据里具体放什么内容。
        </p>
      </div>
    </div>
  );
}
