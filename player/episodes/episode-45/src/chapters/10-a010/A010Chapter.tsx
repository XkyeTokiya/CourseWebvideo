import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010Chapter.css";

const states = [
  "question-returned",
  "loop-assembled",
  "loop-circulating",
  "four-questions-set",
] as const;

const ACCENT_STEP = 4;

const CX = 850;
const CY = 396;
const RX = 640;
const RY = 240;

function ringPoint(deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + RX * Math.cos(rad), y: CY + RY * Math.sin(rad) };
}

function pctX(x: number) {
  return `${(x / 1700) * 100}%`;
}

function pctY(y: number) {
  return `${(y / 792) * 100}%`;
}

const NODES = [
  { no: "01", name: "责任分工", sub: "运营方式定下责任分工", angle: -90 },
  { no: "02", name: "制度监督", sub: "维持企业节点服务秩序", angle: -18 },
  { no: "03", name: "服务使用", sub: "注册、解析、应用的使用价值", angle: 54 },
  { no: "04", name: "人员承接", sub: "五类工程师从设计到集成", angle: 126 },
  { no: "05", name: "月度报备", sub: "运行、维护与紧急情况反馈", angle: 198 },
] as const;

const RING_ARROWS = [-54, 18, 90, 162, 234].map((deg) => {
  const rad = (deg * Math.PI) / 180;
  const p = ringPoint(deg);
  const tx = -RX * Math.sin(rad);
  const ty = RY * Math.cos(rad);
  const rot = (Math.atan2(ty, tx) * 180) / Math.PI;
  return { x: p.x, y: p.y, rot };
});

const SERVICE_USAGE = ringPoint(54);
const PEOPLE = ringPoint(126);
const REPORT = ringPoint(198);
const SUPERVISION = ringPoint(-18);

const QUESTIONS = [
  { no: "01", text: "责任是否清楚" },
  { no: "02", text: "制度监督是否运转" },
  { no: "03", text: "服务是否围绕行业场景落地" },
  { no: "04", text: "人员与报备反馈是否支撑改进" },
] as const;

function A010Statement() {
  return (
    <div className="a10-statement scene-pad">
      <div className="a10-statement-inner">
        <p className="a10-statement-kicker mono">四个问题对应四个观察面</p>
        <h2 className="a10-statement-line">
          <span>责任</span>
          <i aria-hidden>·</i>
          <span>规则</span>
          <i aria-hidden>·</i>
          <span>使用</span>
          <i aria-hidden>·</i>
          <span>反馈</span>
        </h2>
        <span className="a10-statement-rule" aria-hidden />
        <p className="a10-statement-note">以后观察运营改进，看的也是这四件事</p>
      </div>
    </div>
  );
}

export default function A010Chapter({ step }: ChapterStepProps) {
  if (step === ACCENT_STEP) {
    return <A010Statement />;
  }

  const state = states[step] ?? states[states.length - 1]!;
  const loopOn = state === "loop-assembled" || state === "loop-circulating";
  const chordsOn = state === "loop-circulating";
  const questionsOn = state === "four-questions-set";

  return (
    <div className={`a10-scene scene-pad a10-state-${state}`}>
      <header className="a10-head">
        <p className="a10-kicker mono">收束 · 运营闭环</p>
        <h1 className="a10-title">运营闭环与四问</h1>
      </header>

      <div className="a10-stage">
        <div className="a10-question" aria-hidden={state !== "question-returned"}>
          <p className="a10-question-kicker mono">回到开头那个问题</p>
          <p className="a10-question-text">
            二级节点怎么从“一次性建成”，走到“持续运营”？
          </p>
        </div>

        <div className="a10-loop" aria-hidden={!loopOn}>
          <svg
            className="a10-ring"
            viewBox="0 0 1700 792"
            preserveAspectRatio="none"
            aria-hidden
          >
            <ellipse
              className="a10-ring-line"
              cx={CX}
              cy={CY}
              rx={RX}
              ry={RY}
            />
            {RING_ARROWS.map((arrow, i) => (
              <g
                key={`arrow-${i}`}
                className="a10-ring-arrow"
                transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.rot})`}
                style={{ "--a10-i": String(i) } as CSSProperties}
              >
                <path d="M-9 -8 L5 0 L-9 8" />
              </g>
            ))}
          </svg>

          <svg
            className="a10-chords"
            viewBox="0 0 1700 792"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <marker
                id="a10-arrowhead"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path className="a10-chord-head" d="M0 1 L9 5 L0 9" />
              </marker>
            </defs>
            <path
              className="a10-chord"
              d={`M ${SERVICE_USAGE.x - 160} ${SERVICE_USAGE.y} Q 850 742 ${PEOPLE.x + 162} ${PEOPLE.y}`}
              markerEnd="url(#a10-arrowhead)"
            />
            <path
              className="a10-chord"
              d={`M ${REPORT.x + 160} ${REPORT.y} Q 850 262 ${SUPERVISION.x - 162} ${SUPERVISION.y}`}
              markerEnd="url(#a10-arrowhead)"
            />
          </svg>

          <div className="a10-chord-labels" aria-hidden={!chordsOn}>
            <span className="a10-chord-label a10-chord-label--top">
              报备信息回到治理改进
            </span>
            <span className="a10-chord-label a10-chord-label--bottom">
              服务需求推动岗位协作
            </span>
          </div>

          {NODES.map((node, i) => {
            const p = ringPoint(node.angle);
            return (
              <article
                key={node.no}
                className="a10-node"
                style={
                  {
                    left: pctX(p.x),
                    top: pctY(p.y),
                    "--a10-i": String(i),
                  } as CSSProperties
                }
              >
                <span className="a10-node-no mono">{node.no}</span>
                <h2 className="a10-node-name">{node.name}</h2>
                <p className="a10-node-sub">{node.sub}</p>
              </article>
            );
          })}
        </div>

        <div className="a10-questions" aria-hidden={!questionsOn}>
          {QUESTIONS.map((question, i) => (
            <article
              key={question.no}
              className="a10-question-card"
              style={{ "--a10-i": String(i) } as CSSProperties}
            >
              <span className="a10-question-no hero-num" aria-hidden>
                {question.no}
              </span>
              <span className="a10-question-tag mono">{`问题 ${question.no}`}</span>
              <p className="a10-question-ask">{question.text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
