# A-page v6 验收入口

详细生产规则只有 [A-page v6 作者契约卡](a-page-v6-author-contract.md)；本页只保留发布流程。

1. 确认用户已批准连续稿（含封面口播），且正式 `nx` 来自该批准稿。
2. 使用现有 `verify_compilation.py` 黑盒入口，输入批准稿、A-page、冻结任务包和 work trace。
3. 使用 `verify_cover_narration.py` 黑盒入口检查 `approved-cover-narration.txt`，输入正文批准稿、封面 JSON 与任务包。
4. 两份报告都必须通过且 trace 无未解决项；正式报告只发布汇总、完整性哈希、覆盖结果和结构化 failures/errors。
5. 通过后发布 `approved-spoken-text.txt`、`approved-cover-narration.txt`、`episode-XX-a-page.json`、`episode-XX-a-page-validation.json` 和 `episode-XX-cover-narration-validation.json`；trace 不发布。

以下命令从仓库根目录执行。

```bash
python .agents/skills/rewrite-course-narration/scripts/verify_compilation.py \
  --validation-profile a-page-v6 \
  --task-package narration-pipeline/episodes/<module>/episode-XX-...-task-package.md \
  --compile-trace .tmp/work/narration-pipeline/episode-XX/episode-XX-b-to-a-compile-trace.json \
  --approved-text player/episodes/episode-XX/inputs/approved-spoken-text.txt \
  --compiled-json player/episodes/episode-XX/inputs/episode-XX-a-page.json \
  --output player/episodes/episode-XX/inputs/episode-XX-a-page-validation.json
```

失败时按 [error index](error-catalog.json) 局部查码；错误索引未覆盖的失败报告为工具缺陷，不读取 validator/parser 实现。
