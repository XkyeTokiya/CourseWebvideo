import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008AccessCheck.css";

const COLUMNS = [
  {
    id: "01",
    order: "先",
    name: "能力需求",
    body: "根据所需的标识操作和数据管理能力，\n确认已有应用怎样接入。",
    glyph: "checklist",
  },
  {
    id: "02",
    order: "后",
    name: "版本核对",
    body: "结合所用产品版本核对接口与集成条件。",
    glyph: "version",
  },
] as const;

type Column = (typeof COLUMNS)[number];

function CheckGlyph({ kind }: { kind: Column["glyph"] }) {
  if (kind === "checklist") {
    return (
      <svg viewBox="0 0 96 96" className="ac-glyph" aria-hidden="true">
        <rect x="10" y="12" width="76" height="72" rx="4" />
        <path d="M23 34l6 6 11-12" className="ac-glyph-mark" />
        <line x1="50" y1="33" x2="74" y2="33" />
        <path d="M23 58l6 6 11-12" className="ac-glyph-mark" />
        <line x1="50" y1="57" x2="74" y2="57" />
        <line x1="50" y1="74" x2="66" y2="74" className="ac-glyph-ghost" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 96" className="ac-glyph" aria-hidden="true">
      <path d="M14 28h46l16 15-16 15H14z" />
      <circle cx="27" cy="43" r="4" className="ac-glyph-mark" />
      <line x1="40" y1="43" x2="62" y2="43" />
      <line x1="14" y1="70" x2="44" y2="70" className="ac-glyph-ghost" />
      <line x1="52" y1="70" x2="70" y2="70" className="ac-glyph-ghost" />
    </svg>
  );
}

function CompareColumn({ column, index }: { column: Column; index: number }) {
  return (
    <div
      className="ac-col card"
      style={{ "--ac-i": String(index) } as CSSProperties}
    >
      <span className="ac-watermark" aria-hidden="true">
        <CheckGlyph kind={column.glyph} />
      </span>
      <div className="ac-col-top">
        <span className="ac-idx hero-num">{column.id}</span>
        <span className="ac-order">{column.order}</span>
      </div>
      <div className="ac-name-row">
        <span className="ac-mark">
          <CheckGlyph kind={column.glyph} />
        </span>
        <p className="ac-name">{column.name}</p>
      </div>
      <p className="ac-body">{column.body}</p>
    </div>
  );
}

export default function A008AccessCheck(_props: ChapterStepProps) {
  return (
    <div className="ac-scene scene-pad">
      <header className="ac-head">
        <p className="ac-kicker">接入条件核对</p>
        <h1 className="ac-title">接入前要核对什么</h1>
      </header>

      <div className="ac-main">
        <CompareColumn column={COLUMNS[0]} index={0} />

        <div className="ac-link" aria-hidden="true">
          <span className="ac-link-label">先后</span>
          <span className="ac-link-track">
            <span className="ac-link-line" />
            <span className="ac-link-arrow">→</span>
          </span>
        </div>

        <CompareColumn column={COLUMNS[1]} index={1} />
      </div>

      <div className="ac-band">
        <p className="ac-band-label">核对顺序</p>
        <p className="ac-band-text">
          <span className="ac-seq">
            <span className="ac-seq-idx">01</span>先确认能力需求
          </span>
          <span className="ac-join" aria-hidden="true">
            →
          </span>
          <span className="ac-seq">
            <span className="ac-seq-idx">02</span>再核对版本与集成条件
          </span>
        </p>
      </div>
    </div>
  );
}
