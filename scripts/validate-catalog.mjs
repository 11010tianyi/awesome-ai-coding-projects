import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORY_LABELS, toolsFor } from "./catalog-model.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const projects = JSON.parse(await fs.readFile(path.join(root, "data", "projects.json"), "utf8"));
const tracksDoc = JSON.parse(await fs.readFile(path.join(root, "data", "tracks.json"), "utf8"));
const markdown = await fs.readFile(path.join(root, "相关性资源集", "AI_Coding优秀项目_全网高相关性项目清单.md"), "utf8");

const required = ["name", "category", "url", "score", "confidence", "aiCodingEvidence", "learnFrom"];
const names = new Set();

for (const project of projects) {
  for (const key of required) {
    if (project[key] === undefined || project[key] === "") {
      throw new Error(`${project.name || "(unnamed)"} 缺少 ${key}`);
    }
  }
  if (!CATEGORY_LABELS[project.category]) throw new Error(`${project.name} 的类型不在目录里：${project.category}`);
  if (!["A", "B", "C"].includes(project.confidence)) throw new Error(`${project.name} 的证据等级无效`);
  if (typeof project.score !== "number") throw new Error(`${project.name} 的分数必须是数字`);
  if (names.has(project.name)) throw new Error(`项目名重复：${project.name}`);
  names.add(project.name);
}

for (const track of tracksDoc.tracks) {
  for (const name of track.projects) {
    if (!names.has(name)) throw new Error(`学习路线「${track.name}」引用了不存在的项目：${name}`);
  }
}

const section = markdown.split("## 相关性排序总表")[1]?.split("## 同类")[0];
if (!section) throw new Error("清单 Markdown 缺少相关性排序总表");
const markdownNames = [];
for (const line of section.split("\n")) {
  if (!line.startsWith("|")) continue;
  const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
  if (!/^\d+$/.test(cells[0] || "")) continue;
  markdownNames.push((cells[2] || "").replaceAll("**", "").trim());
}

const markdownSet = new Set(markdownNames);
const missingInMarkdown = [...names].filter((name) => !markdownSet.has(name));
const missingInJson = markdownNames.filter((name) => !names.has(name));
if (missingInMarkdown.length || missingInJson.length) {
  throw new Error(`主榜和 Markdown 总表不一致\n只在 JSON：${missingInMarkdown.join("、") || "无"}\n只在 Markdown：${missingInJson.join("、") || "无"}`);
}

assert.deepEqual(toolsFor("README 标注 built with Claude Code"), ["Claude Code"]);
assert.deepEqual(toolsFor("awesome-vibecoded-apps 标注 built with Claude"), ["Claude"]);
assert.deepEqual(toolsFor("3 天用 Lovable 完成"), ["Lovable"]);
assert.deepEqual(toolsFor("几乎全部由 Codex 构建"), ["Codex"]);
assert.deepEqual(toolsFor("用 Cursor 一天建成"), ["Cursor"]);
assert.deepEqual(toolsFor("all code by Copilot agent"), ["Copilot"]);
assert.deepEqual(toolsFor("标注 100% made with AI"), ["AI 完成"]);

console.log(`catalog ok: ${projects.length} projects, ${tracksDoc.tracks.length} tracks, ${markdownNames.length} markdown rows`);
