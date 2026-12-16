import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A013Chapter.css";

const states = ["construction-role-set", "two-roles-set", "non-mergeable"] as const;

type SceneState = (typeof states)[number];

const viewByState: Record<
  SceneState,
  { deployGroup: boolean; anchorNote: boolean; scopeBoundary: boolean }
> = {
  "construction-role-set": {
    deployGroup: false,
    anchorNote: false,
    scopeBoundary: false,
  },
  "two-roles-set": {
    deployGroup: true,
    anchorNote: false,
    scopeBoundary: false,
  },
  "non-mergeable": {
    deployGroup: true,
    anchorNote: true,
    scopeBoundary: true,
  },
};

const BUILD_DUTIES = ["谁组织", "谁协调", "谁承担"] as const;
const DEPLOY_DUTIES = ["资源从哪来", "谁来支撑运行"] as const;

function DutyList({ duties }: { duties: readonly string[] }) {
  return (
    <div className="a13-rail">
      <span className="a13-rail-line" aria-hidden />
      <ul className="a13-duties">
        {duties.map((duty, index) => (
          <li
            key={duty}
            className="a13-duty"
            style={{ "--a13-i": String(index) } as CSSProperties}
          >
            <span className="a13-duty-node" aria-hidden />
            <p className="a13-duty-text">{duty}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GroupHead({
  no,
  mode,
  role,
}: {
  no: string;
  mode: string;
  role: string;
}) {
  return (
    <header className="a13-group-head">
      <span className="a13-group-index hero-num">{no}</span>
      <div className="a13-group-headtext">
        <p className="a13-group-tag">{mode}</p>
        <h3 className="a13-group-role">{role}</h3>
      </div>
    </header>
  );
}

export default function A013Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const view = viewByState[state];

  return (
    <div className="a13-scene scene-pad" data-state={state}>
      <header className="a13-head">
        <p className="a13-kicker">两条线 · 再理一遍</p>
        <h2 className="a13-title">两条轴线：各自成立，不能合并</h2>
      </header>

      <div className="a13-anchor">
        <span className="a13-anchor-mark" aria-hidden />
        <span className="a13-anchor-name">两条轴线</span>

        <div className="a13-anchor-slot">
          <span
            className={`a13-anchor-line${view.anchorNote ? " is-on" : ""}`}
            aria-hidden
          />
          <p
            className={`a13-anchor-note${view.anchorNote ? " is-on" : ""}`}
            aria-hidden={!view.anchorNote}
          >
            各自成立，可以分别选择再组合出方案
          </p>
        </div>
      </div>

      <div className="a13-assoc">
        <svg className="a13-branch" viewBox="0 0 1700 40" aria-hidden>
          <path
            className="a13-branch-line is-on"
            pathLength="100"
            d="M850 0 C 850 16 560 14 414 38"
          />
          <path
            className={`a13-branch-line${view.deployGroup ? " is-on" : ""}`}
            pathLength="100"
            d="M850 0 C 850 16 1140 14 1286 38"
          />
        </svg>

        <div className="a13-groups">
          <section className="a13-group a13-group-association">
            <div className="a13-group-body">
              <GroupHead no="01" mode="建设模式" role="解决协同关系" />
              <DutyList duties={BUILD_DUTIES} />
            </div>
          </section>

          <section
            className={`a13-group a13-group-support${view.deployGroup ? " is-on" : ""}`}
          >
            <div className="a13-ghost" aria-hidden={view.deployGroup}>
              <span className="a13-ghost-badge" />
              <span className="a13-ghost-role" />
              <span className="a13-ghost-rail">
                <i className="a13-ghost-node a13-ghost-node-a" />
                <i className="a13-ghost-node a13-ghost-node-b" />
              </span>
            </div>

            <div className="a13-group-body" aria-hidden={!view.deployGroup}>
              <GroupHead no="02" mode="部署模式" role="解决落地分工" />
              <DutyList duties={DEPLOY_DUTIES} />
            </div>
          </section>
        </div>
      </div>

      <div className={`a13-scope${view.scopeBoundary ? " is-on" : ""}`}>
        <div className="a13-scope-ghost" aria-hidden={view.scopeBoundary}>
          <span className="a13-scope-ghost-line" />
        </div>

        <div className="a13-scope-body" aria-hidden={!view.scopeBoundary}>
          <span className="a13-scope-tag">范围边界</span>

          <svg className="a13-merge" viewBox="0 0 200 84" aria-hidden>
            <path
              className="a13-merge-a"
              pathLength="100"
              d="M6 24 H70 C 96 24 104 34 124 42"
            />
            <path
              className="a13-merge-b"
              pathLength="100"
              d="M6 60 H70 C 96 60 104 50 124 42"
            />
            <path className="a13-merge-one" pathLength="100" d="M124 42 H188" />
            <path className="a13-cross-a" pathLength="100" d="M128 22 L168 62" />
            <path className="a13-cross-b" pathLength="100" d="M168 22 L128 62" />
          </svg>

          <p className="a13-scope-text">
            不能把<em>“谁牵头”</em>和<em>“怎么部署”</em>压缩成一个选项，也不能并成一条
          </p>
        </div>
      </div>
    </div>
  );
}
