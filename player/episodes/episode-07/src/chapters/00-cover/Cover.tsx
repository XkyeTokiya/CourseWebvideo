import type { CSSProperties } from "react";
import coverJson from "../../data/cover.json";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./Cover.css";

/**
 * Episode-07 cover — standard "course section page" redesign (sample).
 *
 * The reference is the courseware's knowledge-point title page: a graph-paper
 * stage, a navy course line at the top left, module/task markers at the top
 * right, and one big left-aligned block (point number, title, keyword row)
 * anchored by a green rail. Cover content still comes from cover.json; the
 * `style` field is ignored and `lede` intentionally stays off-screen (approved
 * for this redesign).
 */
export default function Cover(_props: ChapterStepProps) {
  const { course, module, task, point, chips } = coverJson;
  const titleSize = Math.min(108, Math.floor(1655 / Math.max(1, point.title.length)));
  const vars = { "--e7-title-size": `${titleSize}px` } as CSSProperties;

  return (
    <section className="e7-cover" style={vars} aria-label="封面">
      <header className="e7-top">
        <div className="e7-course">
          <span className="e7-course-tick" aria-hidden="true" />
          <span className="e7-course-text">课程《{course}》</span>
          <span className="e7-course-underline" aria-hidden="true" />
        </div>

        <div className="e7-meta">
          <div className="e7-meta-row e7-meta-row--ruled">
            <span className="e7-meta-tick" aria-hidden="true" />
            <span className="e7-meta-text">
              <span className="e7-meta-no">{module.no}</span>
              <span className="e7-meta-name">{module.name}</span>
            </span>
          </div>
          <div className="e7-meta-row">
            <span className="e7-meta-tick" aria-hidden="true" />
            <span className="e7-meta-text">
              <span className="e7-meta-no">{task.no}</span>
              <span className="e7-meta-name">{task.name}</span>
            </span>
          </div>
        </div>
      </header>

      <div className="e7-main">
        <span className="e7-rail" aria-hidden="true" />
        <span className="e7-point">{point.no}</span>
        <span className="e7-point-underline" aria-hidden="true" />
        <h1 className="e7-title">{point.title}</h1>
        {!!chips?.length && (
          <ul className="e7-chips" aria-label="关键词">
            {chips.map((chip, index) => (
              <li className="e7-chip" key={chip}>
                {index > 0 && <span className="e7-chip-sep" aria-hidden="true" />}
                <span className="e7-chip-text">{chip}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
