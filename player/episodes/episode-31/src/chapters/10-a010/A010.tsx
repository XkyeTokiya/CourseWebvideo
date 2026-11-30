import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A010.css";

/* a010 · A-page A010 — image-with-summary-rail
   outline: S-A010 / ordered-progression
   steps: 1 division-stated · 2 recursive-route-completed
          3 K-A010-01 accent · 4 process-complete */
const stateByStep = [
  "division-stated",
  "recursive-route-completed",
  "accent-law",
  "process-complete",
] as const;

type A010State = (typeof stateByStep)[number];

function LawAccent() {
  return (
    <div className="ap-accent">
      <p className="ap-accent-law">
        共同规律：每一级解析节点，要么告诉递归系统下一站在哪里，要么给出本层级的数据；
        <br />
        企业应用数据不会跨级直接返回
      </p>
    </div>
  );
}

export default function A010Chapter({ step }: ChapterStepProps) {
  if (step === 2) return <LawAccent />;

  const state: A010State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const routeOn = state !== "division-stated";
  const doneOn = state === "process-complete";

  return (
    <div className="ap-scene scene-pad">
      <div className="ap-grid">
        <div className="ap-left">
          <header className="ap-head">
            <h1 className="ap-title">本期总结：谁替它跑完全程</h1>
            <div className="rule ap-rule" />
          </header>

          <ol className="ap-rail">
            <li className="ap-row">
              <span className="ap-no">01</span>
              <span className="ap-who">应用系统</span>
              <span className="ap-what">只提交一次查询，回到开场那个问题</span>
            </li>
            <li className="ap-row">
              <span className="ap-no">02</span>
              <span className="ap-who">客户端</span>
              <span className="ap-what">只管把请求交给递归入口</span>
            </li>
            <li className={`ap-row${routeOn ? " is-on" : ""}`}>
              <span className="ap-no">03</span>
              <span className="ap-who">递归节点</span>
              <span className="ap-what">递归节点先查缓存，没有结果就沿国家顶级、二级、企业解析系统逐级前进，再带着企业应用数据原路返回，并把结果存进缓存</span>
            </li>
            <li className={`ap-row${routeOn ? " is-on" : ""}`}>
              <span className="ap-no">04</span>
              <span className="ap-who">沿途各级节点</span>
              <span className="ap-what">各出各的力</span>
            </li>
            <li className={`ap-row ap-row-end${doneOn ? " is-on" : ""}`}>
              <span className="ap-no">05</span>
              <span className="ap-who">串起来看</span>
              <span className="ap-what">一次查询怎样逐级找到企业数据，是一个完整过程</span>
            </li>
          </ol>
        </div>

        <figure className="ap-media">
          <img
            src={m004}
            alt="M004 占位图：回到开场这一次设备查询的现场，原图待提供"
          />
        </figure>
      </div>
    </div>
  );
}
