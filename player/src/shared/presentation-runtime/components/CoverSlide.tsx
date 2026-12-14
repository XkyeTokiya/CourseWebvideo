import type { CSSProperties } from "react";
import "./CoverSlide.css";

interface CoverData {
  course: string;
  module: { no: string; name: string };
  task: { no: string; name: string };
  point: { no: string; title: string };
  chips?: string[];
}

export function CoverSlide({ data }: { data: CoverData }) {
  const { course, module, task, point, chips } = data;
  const titleLines = point.title.split(/\\n|\r?\n/).filter(Boolean);
  const longestLine = Math.max(1, ...titleLines.map((line) => line.length));
  const titleSize = Math.max(48, Math.min(108, Math.floor(1655 / longestLine)));
  const style = { "--course-cover-title-size": `${titleSize}px` } as CSSProperties;

  return (
    <section className="course-cover" style={style} aria-label="封面">
      <header className="course-cover-top">
        <div className="course-cover-course">
          <span className="course-cover-course-text">课程《{course}》</span>
          <span className="course-cover-course-underline" aria-hidden="true" />
        </div>

        <div className="course-cover-meta">
          <div className="course-cover-meta-row course-cover-meta-row--ruled">
            <span className="course-cover-meta-text">
              <span className="course-cover-meta-no">{module.no}</span>
              <span className="course-cover-meta-name">{module.name}</span>
            </span>
          </div>
          <div className="course-cover-meta-row">
            <span className="course-cover-meta-text">
              <span className="course-cover-meta-no">{task.no}</span>
              <span className="course-cover-meta-name">{task.name}</span>
            </span>
          </div>
        </div>
      </header>

      <div className="course-cover-main">
        <span className="course-cover-rail" aria-hidden="true" />
        <span className="course-cover-point">{point.no}</span>
        <span className="course-cover-point-underline" aria-hidden="true" />
        <h1 className="course-cover-title">
          {titleLines.map((line, index) => (
            <span key={index}>{line}</span>
          ))}
        </h1>
        {!!chips?.length && (
          <ul className="course-cover-chips" aria-label="关键词">
            {chips.map((chip, index) => (
              <li className="course-cover-chip" key={chip}>
                {index > 0 && <span className="course-cover-chip-sep" aria-hidden="true" />}
                <span className="course-cover-chip-text">{chip}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
