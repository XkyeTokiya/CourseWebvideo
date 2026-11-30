import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./HeaderLines.css";

const states = [
  "auth-line-established",
  "content-line-established",
  "two-lines-separated",
  "encoding-boundary",
] as const;

export default function HeaderLines({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="hk-scene scene-pad" data-state={state}>
      <h1 className="hk-title">请求头两条线与编码</h1>

      <div className="hk-body">
        <div className="hk-left">
          <div className="hk-duo">
            <section className="hk-card hk-auth" aria-label="Authorization 的作用">
              <div className="hk-top">
                <p className="hk-head">Authorization</p>
                <p className="hk-sub">携带身份认证信息</p>
              </div>
              <div className="hk-example" aria-label="Bearer 加空格加 token 的写法">
                <span className="hk-chip">Bearer</span>
                <span className="hk-plus">+</span>
                <span className="hk-chip hk-chip-soft">空格</span>
                <span className="hk-plus">+</span>
                <span className="hk-chip">token</span>
              </div>
              <div className="hk-notes">
                <p>token 从身份接口获取</p>
                <p>实际认证要求以接口文档为准</p>
              </div>
              <p className="hk-answer">
                <span>回答的是</span>
                <strong>调用者的身份</strong>
              </p>
            </section>

            <section className="hk-card hk-content" aria-label="Content-Type 的作用">
              <div className="hk-top">
                <p className="hk-head">Content-Type</p>
                <p className="hk-sub">说明请求数据的内容类型</p>
              </div>
              <div className="hk-example">
                <span className="hk-chip hk-chip-wide">application/json</span>
              </div>
              <div className="hk-notes">
                <p>请求数据按 JSON 格式组织</p>
                <p>以文档实际要求为准</p>
              </div>
              <p className="hk-answer">
                <span>回答的是</span>
                <strong>格式怎么解释</strong>
              </p>
            </section>

            <span className="hk-divide" aria-hidden="true">
              <em>≠</em>
            </span>
          </div>

          <p className="hk-verdict">
            身份认证和内容解释是两条不同的职责线，不能混在一起。
          </p>
        </div>

        <section className="hk-card hk-enc" aria-label="UTF-8 的作用与边界">
          <p className="hk-enc-word">UTF-8</p>
          <p className="hk-enc-lead">负责表示字符</p>
          <p className="hk-note">让文字和符号能被正确解释</p>
          <p className="hk-note">实际接口采用什么编码，按文档确认</p>
          <p className="hk-note hk-note-strong">编码不决定数据模型的属性</p>
        </section>
      </div>
    </div>
  );
}
