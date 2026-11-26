import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007Chapter.css";

const CHAIN = [
  { id: "root", name: "根节点" },
  { id: "top", name: "国家顶级节点" },
  { id: "second", name: "二级节点" },
  { id: "enterprise", name: "企业节点" },
] as const;

export default function A007Chapter({ step }: ChapterStepProps) {
  const linked = step >= 1;
  const objectPath = step >= 2;
  const bridge = step >= 3;

  return (
    <div className="a7-scene scene-pad" data-step={step}>
      <header className="a7-head">
        <h1 className="a7-title">两端在完整链条上的位置</h1>
        <span className="a7-head-rule rule" aria-hidden />
      </header>

      <div className="a7-main">
        <p className="a7-read">
          根节点在最上方，下面是国家顶级节点，再往下是二级节点；企业节点在企业系统这一侧，和二级节点对接
        </p>

        <div className={`a7-inside${linked ? " is-on" : ""}`}>
          <p className="a7-inside-label">企业节点内部</p>
          <div className="a7-inside-boxes">
            <div className="a7-box">业务系统</div>
            <div className="a7-box">现场设备 · 采集终端</div>
          </div>
        </div>

        <div
          className={`a7-chain${linked ? " is-linked" : ""}${
            objectPath ? " is-path" : ""
          }`}
        >
          {CHAIN.map((node, i) => (
            <div
              className={`a7-node a7-node-${node.id}`}
              key={node.id}
              style={{ "--a7-i": String(i) } as CSSProperties}
            >
              {node.name}
            </div>
          ))}
        </div>

        <span className={`a7-drop${linked ? " is-on" : ""}`} aria-hidden />

        <p
          className={`a7-path-note${objectPath ? " is-on" : ""}`}
          aria-hidden={!objectPath}
        >
          对象信息可来自业务系统或现场采集，经企业节点与标识服务体系衔接
        </p>

        <div
          className={`a7-bridge${bridge ? " is-on" : ""}`}
          aria-hidden={!bridge}
        >
          <p className="a7-bridge-label">二级节点</p>
          <p className="a7-bridge-hero">承上启下</p>
          <p className="a7-bridge-note">
            连接国家顶级节点与企业节点，是规范的边界，也为企业一侧提供衔接性的注册、解析和数据相关服务
          </p>
        </div>
      </div>
    </div>
  );
}
