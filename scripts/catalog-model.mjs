export const CATEGORY_LABELS = {
  Game: "游戏",
  "Web App": "Web 应用",
  Website: "网站",
  "Desktop App": "桌面",
  "Mobile Game": "移动游戏",
  "Mobile App": "移动应用",
  "Browser Extension": "扩展",
  "CLI Tool": "命令行",
  Candidate: "待分类"
};

const TOOL_RULES = [
  ["Claude Code", /claude\s*code/i],
  ["Claude", /\bclaude\b/i],
  ["Cursor", /cursor/i],
  ["Lovable", /lovable/i],
  ["Bolt", /bolt\.new|\bbolt\b/i],
  ["Replit", /replit/i],
  ["Codex", /codex/i],
  ["Copilot", /copilot/i],
  ["AI 完成", /100%|made with ai|ai-generated|ai generated|vibe-?coded|代码由\s*ai|全链路\s*ai/i]
];

export function categoryLabel(category) {
  return CATEGORY_LABELS[category] || category || "未分类";
}

export function toolsFor(evidence = "") {
  const found = [];
  for (const [name, pattern] of TOOL_RULES) {
    if (name === "Claude" && found.includes("Claude Code")) continue;
    if (pattern.test(evidence)) found.push(name);
  }
  const specific = found.filter((name) => name !== "AI 完成");
  return specific.length ? specific : found;
}

export function hasSource(item) {
  return Boolean(item?.github);
}

export function searchableText(item) {
  return [
    item.name,
    item.fullName,
    categoryLabel(item.category),
    item.category,
    item.learnFrom,
    item.description,
    item.aiCodingEvidence,
    ...(item.queryHits ?? []),
    ...toolsFor(item.aiCodingEvidence || "")
  ].filter(Boolean).join(" ").toLowerCase();
}

export function matchesFilters(item, state, linkStateFor) {
  const trackNames = state.trackNames;
  if (trackNames && !trackNames.has(item.name)) return false;
  const query = (state.query || "").trim().toLowerCase();
  if (query && !searchableText(item).includes(query)) return false;
  if (state.category && item.category !== state.category) return false;
  if (state.confidence && item.confidence !== state.confidence) return false;
  if (state.tool && !toolsFor(item.aiCodingEvidence || "").includes(state.tool)) return false;
  if (state.sourceOnly && !hasSource(item)) return false;
  if (state.linkState && linkStateFor(item) !== state.linkState) return false;
  return true;
}

export function sortItems(items, mode, metaFor = () => null) {
  const list = [...items];
  const meta = (item) => metaFor(item) || {};
  if (mode === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name, "en"));
  } else if (mode === "stars") {
    list.sort((a, b) => (meta(b).stars ?? -1) - (meta(a).stars ?? -1) || a.name.localeCompare(b.name, "en"));
  } else if (mode === "updated") {
    list.sort((a, b) => String(meta(b).pushedAt || "").localeCompare(String(meta(a).pushedAt || "")) || a.name.localeCompare(b.name, "en"));
  } else {
    list.sort((a, b) => (b.score ?? b.discoveryScore ?? 0) - (a.score ?? a.discoveryScore ?? 0) || a.name.localeCompare(b.name, "en"));
  }
  return list;
}
