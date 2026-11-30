// 封面章节默认 1 个静默 step：空字符串表示无口播，Auto 模式固定保留 15 秒。
// 发布 episodes/<id>/inputs/approved-cover-narration.txt 后，用
// `pnpm cover:narration -- --episode <episode-id>` 把该已批准文本逐字写入这里
// （数组长度保持 1），并移除 src/entry.tsx 封面章节对象里的 stepDurationsMs。
export const narrations = ["标识解析的节点建起来、能解析，是不是就够了？发展重心正从建设转向规模应用，衡量标准换成了能不能贯通业务环节和产业链。"];
