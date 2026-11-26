import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const STATE_BY_STEP = ["semantic-layer-bounded", "direction-affirmed"] as const;

type A008State = (typeof STATE_BY_STEP)[number];

const LAYERS = [
  "谁定身份",
  "谁让标识可解析",
  "谁发起请求",
  "谁负责寻找",
  "结果回到谁手上",
] as const;

const EXCLUSIONS = ["具体接口", "报文", "某次系统部署", "数据存储顺序"] as const;

export default function A008({ step }: ChapterStepProps) {
  const state: A008State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const affirmed = state === "direction-affirmed";

  return (
    <div className={`a8-scene scene-pad a8-${state}`}>
      <header className="a8-head">
        <p className="a8-eyebrow">边界</p>
        <h1 className="a8-title">讲语义，不讲协议</h1>
        <p className="a8-exact">
          端到端业务机制是语义层面的事：谁定身份、谁让标识可解析、谁发起请求、谁负责寻找、结果回到谁手上；不等于某套具体的接口、报文，也不是哪一次系统部署，或者数据存储的先后顺序
        </p>
      </header>

      <div className="a8-body">
        <div className="a8-stack">
          {LAYERS.map((label, i) => (
            <div className="a8-layer" key={label}>
              <span className="a8-num hero-num">{`0${i + 1}`}</span>
              <span className="a8-label">{label}</span>
              <span className="a8-tag">语义</span>
            </div>
          ))}
        </div>

        <div className="a8-side">
          <div className="a8-neq">
            <span className="a8-side-title">不等于</span>
            <div className="a8-tags">
              {EXCLUSIONS.map((item) => (
                <span className="a8-exclude" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className={`a8-caveat${affirmed ? " is-on" : ""}`}>
            <span className="a8-side-title">缺一环</span>
            <p className="a8-caveat-text">
              同样是语义层面的判断，不对应某个统一的异常码或处理协议
            </p>
          </div>
        </div>
      </div>

      <div className={`a8-direction${affirmed ? " is-on" : ""}`}>
        <span className="a8-direction-tag">首尾走向</span>
        <div className="a8-direction-flow">
          <span className="a8-dir-node">请求方</span>
          <span className="a8-dir-arrow">→</span>
          <span className="a8-dir-node">解析系统</span>
          <span className="a8-dir-arrow">→</span>
          <span className="a8-dir-node">请求方</span>
          <span className="a8-dir-note">发起 · 处理 · 返回</span>
        </div>
      </div>
    </div>
  );
}
