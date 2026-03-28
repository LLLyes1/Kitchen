/*
gitlab_token.js — GitLab 访问令牌管理工具
用法：
  node ./scripts/gitlab_token.js check   检查并确保访问令牌可用（不存在则引导输入）
  node ./scripts/gitlab_token.js show    显示已存储的配置（访问令牌脱敏）
  node ./scripts/gitlab_token.js clear   清除已存储的配置
*/

const fs = require("node:fs");
const path = require("node:path");
const { execSync } = require("node:child_process");
const readline = require("node:readline/promises");
const process = require("node:process");

// 配置文件存储于当前工程目录
// 相对路径结构: skills/gitlab-operations/scripts/gitlab_token.js
const SCRIPTS_DIR = __dirname;
const SKILL_DIR = path.dirname(SCRIPTS_DIR);
const SKILLS_DIR = path.dirname(SKILL_DIR);
const CURSOR_DIR = path.dirname(SKILLS_DIR);
const PROJECT_DIR = path.dirname(CURSOR_DIR);
const CONFIG_DIR = path.join(PROJECT_DIR, "config");
const CONFIG_PATH = path.join(CONFIG_DIR, "gitlab_config.json");
const CONFIG_PATH_DISPLAY = "config/gitlab_config.json";

const DEFAULT_GITLAB_URL = "https://comgitlab.g-bits.com";
const DEFAULT_NAMESPACE = "vcc1st";

function setupConsoleUtf8() {
  if (process.platform === "win32") {
    try {
      execSync("chcp 65001 >nul", { stdio: "ignore", shell: true });
    } catch (_error) {
      // 忽略编码切换失败，继续按当前编码运行
    }
  }
}

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
}

function saveConfig(config) {
  fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true });
  fs.writeFileSync(CONFIG_PATH, `${JSON.stringify(config, null, 2)}\n`, "utf8");
  ensureGitignore();
}

function ensureGitignore() {
  const gitignorePath = path.join(PROJECT_DIR, ".gitignore");
  const entries = [
    "config/gitlab_config.json",
    ".claude.zip",
    ".codex.zip",
    ".codex.zip",
    ".github.zip",
    ".npm/",
    "chat_exports/",
    "chat_exports.zip",
  ];

  let lines = [];
  if (fs.existsSync(gitignorePath)) {
    lines = fs.readFileSync(gitignorePath, "utf8").split(/\r?\n/);
  }

  const added = [];
  for (const entry of entries) {
    const existed = lines.some((line) => line.trim() === entry);
    if (!existed) {
      lines.push(entry);
      added.push(entry);
    }
  }

  if (!fs.existsSync(gitignorePath) || added.length > 0) {
    const filtered = lines.filter((line, index, arr) => !(index === arr.length - 1 && line === ""));
    fs.writeFileSync(gitignorePath, `${filtered.join("\n")}\n`, "utf8");
  }

  if (added.length > 0) {
    console.log(`[OK] 已将以下条目加入 .gitignore: ${added.join(", ")}`);
  }
}

function maskToken(token) {
  if (!token || token.length < 8) {
    return "****";
  }
  return `${token.slice(0, 4)}${"*".repeat(token.length - 8)}${token.slice(-4)}`;
}

async function verifyToken(gitlabUrl, token) {
  if (typeof fetch !== "function") {
    return [false, "当前 Node.js 版本不支持 fetch，请使用 Node.js 18+ 运行"];
  }

  const base = gitlabUrl.replace(/\/+$/, "");
  try {
    const response = await fetch(`${base}/api/v4/user`, {
      headers: { "PRIVATE-TOKEN": token },
      signal: AbortSignal.timeout(10000),
    });

    if (response.status === 200) {
      const payload = await response.json();
      return [true, payload.username || "unknown"];
    }
    if (response.status === 403) {
      return [true, "仓库访问令牌（仅支持 git 操作）"];
    }
    return [false, `HTTP ${response.status}（访问令牌无效或已过期）`];
  } catch (error) {
    return [false, `无法连接到 GitLab：${error.message}`];
  }
}

async function promptInput(promptText, defaultValue = "", required = true, rl) {
  const hint = defaultValue ? `（直接回车使用：${defaultValue}）` : "";
  const value = (await rl.question(`${promptText}${hint}: `)).trim();
  const finalValue = value || defaultValue;
  if (required && !finalValue) {
    console.log("[ERROR] 此项不能为空");
    process.exit(1);
  }
  return finalValue;
}

async function cmdCheck() {
  const config = loadConfig();

  let gitlabUrl = config.gitlab_url || "";
  let token = config.token || "";
  let repoName = (config.repo_name || "").trim();
  const namespace = DEFAULT_NAMESPACE;

  if (gitlabUrl && token && repoName) {
    config.namespace = namespace;
    console.log("[INFO] 已找到存储的配置，正在验证访问令牌...");
    const [ok, info] = await verifyToken(gitlabUrl, token);
    if (ok) {
      console.log(`[OK] 访问令牌有效：${info}`);
      console.log(`     GitLab 地址 : ${gitlabUrl}`);
      console.log(`     Namespace   : ${namespace}（固定）`);
      console.log(`     仓库名      : ${repoName}`);
      console.log(`     仓库路径    : ${namespace}/${repoName}`);
      saveConfig(config);
      return;
    }
    console.log(`[WARN] 访问令牌无效（${info}），需要重新输入`);
  }

  console.log(`\n${"=".repeat(50)}`);
  console.log("  请完善 GitLab 配置信息");
  console.log("  （访问令牌需拥有 read_repository 权限）");
  console.log(`${"=".repeat(50)}\n`);

  gitlabUrl = DEFAULT_GITLAB_URL;
  console.log(`GitLab 地址 : ${gitlabUrl}`);
  console.log(`Namespace   : ${namespace}（固定）`);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    console.log("\n请输入仓库名称");
    repoName = await promptInput("请输入仓库名称", repoName, true, rl);
    console.log();
    console.log("请输入访问令牌");
    token = await promptInput("请输入访问令牌", token, true, rl);
  } finally {
    rl.close();
  }

  console.log("\n[INFO] 正在验证访问令牌...");
  const [ok, info] = await verifyToken(gitlabUrl, token);
  if (!ok) {
    console.log(`[ERROR] 访问令牌验证失败：${info}`);
    console.log("请确认访问令牌是否正确，或检查 GitLab 地址是否可访问");
    process.exit(1);
  }

  config.gitlab_url = gitlabUrl;
  config.token = token;
  config.namespace = namespace;
  config.repo_name = repoName;
  saveConfig(config);

  console.log(`\n[OK] 访问令牌验证成功：${info}`);
  console.log(`[OK] 配置已保存到：${CONFIG_PATH_DISPLAY}`);
  console.log(`     仓库完整路径：${gitlabUrl}/${namespace}/${repoName}`);
}

function cmdShow() {
  const config = loadConfig();
  if (!Object.keys(config).length) {
    console.log("[INFO] 尚未存储任何配置，请先运行: node ./scripts/gitlab_token.js check");
    return;
  }

  console.log(`GitLab 地址 : ${config.gitlab_url || "未设置"}`);
  console.log(`Namespace   : ${DEFAULT_NAMESPACE}（固定）`);
  console.log(`仓库名      : ${config.repo_name || "未设置"}`);
  console.log(`访问令牌    : ${maskToken(config.token || "")}`);
  console.log(`配置文件路径: ${CONFIG_PATH_DISPLAY}`);
}

async function cmdClear() {
  if (!fs.existsSync(CONFIG_PATH)) {
    console.log("[INFO] 无已存储的配置");
    return;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  try {
    const answer = (await rl.question("确认清除已存储的 GitLab 访问令牌配置？(y/N): ")).trim().toLowerCase();
    if (answer === "y") {
      fs.unlinkSync(CONFIG_PATH);
      console.log("[OK] 配置已清除");
      return;
    }
    console.log("[INFO] 已取消");
  } finally {
    rl.close();
  }
}

const COMMANDS = {
  check: cmdCheck,
  show: cmdShow,
  clear: cmdClear,
};

async function main() {
  setupConsoleUtf8();
  const cmd = process.argv[2] || "check";
  if (!COMMANDS[cmd]) {
    console.log(`未知命令: ${cmd}`);
    console.log(`可用命令: ${Object.keys(COMMANDS).join(", ")}`);
    process.exit(1);
  }
  await COMMANDS[cmd]();
}

main().catch((error) => {
  console.error(`[ERROR] ${error.message}`);
  process.exit(1);
});
