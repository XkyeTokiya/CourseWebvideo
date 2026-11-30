import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006Chapter.css";

const states = ["seven-functions-listed", "four-groups-distilled"] as const;
type A6State = (typeof states)[number];

const stateByStep: A6State[] = ["seven-functions-listed", "four-groups-distilled"];

const FUNCS = [
  { id: "01", name: "标识注册", group: 1 },
  { id: "02", name: "标识解析", group: 2 },
  { id: "03", name: "标识查询", group: 2 },
  { id: "04", name: "业务管理", group: 3 },
  { id: "05", name: "数据管理", group: 3 },
  { id: "06", name: "运行监测", group: 4 },
  { id: "07", name: "系统管理", group: 4 },
] as const;

const GROUPS = [
  { key: "g1", idx: "01", label: "注册", row: "1 / 2" },
  { key: "g2", idx: "02", label: "解析与查询", row: "2 / 4" },
  { key: "g3", idx: "03", label: "业务与数据", row: "4 / 6" },
  { key: "g4", idx: "04", label: "运行与系统", row: "6 / 8" },
] as const;

export default function A006Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const grouped = state === "four-groups-distilled";

  return (
    <div className="a6-scene scene-pad" data-state={state}>
      <header className="a6-head">
        <h1 className="a6-title">功能清单</h1>
        <span className="a6-head-rule rule" aria-hidden />
        <p className="a6-exact">
          七项：标识注册、标识解析、标识查询、业务管理、数据管理、运行监测、系统管理
        </p>
      </header>

      <div className={`a6-stage${grouped ? " is-grouped" : ""}`}>
        {FUNCS.map((f, i) => (
          <div
            className="a6-band"
            key={f.id}
            data-group={grouped ? String(f.group) : undefined}
            style={{ gridRow: String(i + 1) }}
          >
            <span className="a6-band-idx">{f.id}</span>
            <span className="a6-band-name">{f.name}</span>
          </div>
        ))}

        {GROUPS.map((g) => (
          <div
            className="a6-group"
            key={g.key}
            style={{ gridRow: g.row } as CSSProperties}
          >
            <span className="a6-group-idx">{g.idx}</span>
            <span className="a6-group-label">{g.label}</span>
          </div>
        ))}
      </div>

      <p className="a6-caption" aria-hidden={!grouped}>
        算起来，就是从标识立起来，到把它用好、管好。
      </p>
    </div>
  );
}
