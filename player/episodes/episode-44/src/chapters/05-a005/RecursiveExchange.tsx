import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./RecursiveExchange.css";

const stateByStep = ["request-response-linked", "protocol-floor-set"] as const;
type RecursiveState = (typeof stateByStep)[number];

const PROTOCOLS = ["VAA", "GS1", "Handle", "OID", "Ecode"] as const;

export default function RecursiveExchange({ step }: ChapterStepProps) {
  const state: RecursiveState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const protocolSet = state === "protocol-floor-set";

  return (
    <div className="scene-pad a5-scene" data-state={state}>
      <header className="a5-head">
        <p className="a5-kicker">第二问 · 接口 / 递归侧</p>
        <h1 className="a5-title">递归节点：请求与响应</h1>
        <p className="a5-sub">请求要能及时响应，返回解析信息</p>
      </header>

      <div className="a5-main">
        <section className="a5-flow">
          <header className="a5-flow-head">
            <span className="a5-flow-kicker">交互方向 · 递归侧</span>
            <span className="a5-flow-tag">{protocolSet ? "请求 / 响应 + 协议要求" : "请求 / 响应"}</span>
          </header>

          <div className="a5-flow-body">
            <div className="a5-node">
              <span className="a5-node-kicker">请求方</span>
              <p className="a5-node-name">递归节点</p>
              <span className="a5-node-role">发出递归解析请求</span>
            </div>

            <div className="a5-arrows">
              <div className="a5-arrow is-request">
                <span className="a5-arrow-label">递归解析请求 · 及时响应</span>
                <svg viewBox="0 0 640 70" preserveAspectRatio="none" aria-hidden>
                  <path d="M8 35H632" pathLength="1" className="a5-arrow-line" vectorEffect="non-scaling-stroke" />
                  <path d="M616 24l16 11-16 11" className="a5-arrow-head" />
                </svg>
                <span className="a5-packet is-request" aria-hidden />
              </div>

              <div className="a5-arrow is-response">
                <span className="a5-arrow-label">返回解析信息</span>
                <svg viewBox="0 0 640 70" preserveAspectRatio="none" aria-hidden>
                  <path d="M632 35H8" pathLength="1" className="a5-arrow-line is-response-line" vectorEffect="non-scaling-stroke" />
                  <path d="M24 24L8 35l16 11" className="a5-arrow-head" />
                </svg>
                <span className="a5-packet is-response" aria-hidden />
              </div>
            </div>

            <div className="a5-node is-responder">
              <span className="a5-node-kicker">响应方</span>
              <p className="a5-node-name">二级节点</p>
              <span className="a5-node-role">支持请求，返回解析信息</span>
            </div>
          </div>

          <footer className="a5-flow-note">请求与响应是同一个通信关系的两个方向</footer>
        </section>

        <section className={`a5-protocol${protocolSet ? " is-on" : ""}`}>
          <header className="a5-protocol-head">
            <span className="a5-protocol-kicker">目标区 · 2021 年建设导则 · 通信协议要求</span>
            <span className="a5-protocol-tag">{protocolSet ? "至少一种" : "待展开"}</span>
          </header>
          {protocolSet ? (
            <div className="a5-protocol-body">
              <p className="a5-exact">
                2021 年建设导则列举 VAA、GS1、Handle、OID、Ecode 等标识体系，要求通信时支持其中至少一种
              </p>
              <div className="a5-protocol-row">
                <div className="a5-protocols" aria-label="导则列举的标识体系">
                  {PROTOCOLS.map((protocol, index) => (
                    <span
                      key={protocol}
                      className="a5-protocol-chip"
                      style={{ "--a5-i": String(index) } as CSSProperties}
                    >
                      {protocol}
                    </span>
                  ))}
                </div>
                <span className="a5-floor">至少一种</span>
              </div>
            </div>
          ) : (
            <p className="a5-pending">协议要求：待请求—响应方向建立后展开</p>
          )}
        </section>
      </div>
    </div>
  );
}
