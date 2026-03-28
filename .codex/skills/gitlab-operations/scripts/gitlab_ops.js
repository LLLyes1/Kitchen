/*
gitlab_ops.js — GitLab 常用 Git 操作工具
用法：
  node ./scripts/gitlab_ops.js clone   [本地目录]        # 使用配置文件中的仓库信息
  node ./scripts/gitlab_ops.js clone   <namespace/repo> [本地目录]  # 指定仓库路径
  node ./scripts/gitlab_ops.js pull    [仓库本地路径]
  node ./scripts/gitlab_ops.js commit  <仓库本地路径> "<提交信息>"
  node ./scripts/gitlab_ops.js revert-soft <仓库本地路径>
  node ./scripts/gitlab_ops.js revert  <仓库本地路径> <commit_hash>
  node ./scripts/gitlab_ops.js rollback <仓库本地路径> <commit_hash>
  node ./scripts/gitlab_ops.js log     <仓库本地路径> [条数]
  node ./scripts/gitlab_ops.js status  <仓库本地路径>
  node ./scripts/gitlab_ops.js browse

前置：先运行 node ./scripts/gitlab_token.js check 确保访问令牌已配置。
*/

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const process = require("node:process");
const { execSync, spawn, spawnSync } = require("node:child_process");
const readline = require("node:readline/promises");

const SCRIPTS_DIR = __dirname;
const SKILL_DIR = path.dirname(SCRIPTS_DIR);
const SKILLS_DIR = path.dirname(SKILL_DIR);
const CURSOR_DIR = path.dirname(SKILLS_DIR);
const PROJECT_DIR = path.dirname(CURSOR_DIR);
const CONFIG_PATH = path.join(PROJECT_DIR, "config", "gitlab_config.json");
const SEPARATOR = "-".repeat(100);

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
    console.log("[ERROR] 未找到访问令牌配置，请先运行：node ./scripts/gitlab_token.js check");
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
}

function getCloneUrl(config, repoPath) {
  const base = config.gitlab_url.replace(/\/+$/, "");
  const token = config.token;
  const domain = base.replace(/^https?:\/\//, "");
  return `https://oauth2:${token}@${domain}/${repoPath.replace(/^\/+/, "")}.git`;
}

function getRepoBrowseUrl(config, repoPath) {
  return `${config.gitlab_url.replace(/\/+$/, "")}/${repoPath.replace(/^\/+/, "")}`;
}

function remoteBranchExistsByUrl(cloneUrl, branchName) {
  return run(["git", "ls-remote", "--exit-code", "--heads", cloneUrl, branchName], undefined, false).returncode === 0;
}

function getRemoteHeadBranchByUrl(cloneUrl) {
  const result = run(["git", "ls-remote", "--symref", cloneUrl, "HEAD"], undefined, false);
  for (const line of result.stdout.split(/\r?\n/)) {
    const match = line.match(/^ref:\s+refs\/heads\/(.+)\s+HEAD$/);
    if (match) {
      return match[1];
    }
  }
  return null;
}

function getRemoteBranchesByUrl(cloneUrl) {
  const result = run(["git", "ls-remote", "--heads", cloneUrl], undefined, false);
  return result.stdout
    .split(/\r?\n/)
    .map((line) => {
      const match = line.match(/refs\/heads\/(.+)$/);
      return match ? match[1] : "";
    })
    .filter(Boolean);
}

function remoteHasAnyBranchesByUrl(cloneUrl) {
  return getRemoteBranchesByUrl(cloneUrl).length > 0;
}

function run(args, cwd = undefined, check = true) {
  const result = spawnSync(args[0], args.slice(1), {
    cwd,
    encoding: "utf8",
    stdio: "pipe",
  });

  if (result.stdout) {
    process.stdout.write(result.stdout.endsWith("\n") ? result.stdout : `${result.stdout}\n`);
  }
  if (result.stderr) {
    process.stderr.write(result.stderr.endsWith("\n") ? result.stderr : `${result.stderr}\n`);
  }

  if (check && result.status !== 0) {
    console.log(`[ERROR] 命令失败: ${args.join(" ")}`);
    process.exit(result.status || 1);
  }

  return {
    stdout: result.stdout || "",
    stderr: result.stderr || "",
    returncode: result.status || 0,
  };
}

function getRepoDir(args) {
  return path.resolve(args[0] || process.cwd());
}

function ensureGitRepo(repoDir) {
  if (!fs.existsSync(path.join(repoDir, ".git"))) {
    console.log(`[ERROR] 不是有效的 Git 仓库: ${repoDir}`);
    process.exit(1);
  }
}

function collectConflictFiles(repoDir, outputText) {
  const files = [];
  let capture = false;

  for (const rawLine of outputText.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, "");
    const stripped = line.trim();

    if (
      stripped.includes("would be overwritten by merge") ||
      stripped.includes("would be overwritten by checkout") ||
      stripped.includes("Merge conflict in ") ||
      stripped.includes("CONFLICT (")
    ) {
      capture = true;
      if (stripped.includes("Merge conflict in ")) {
        files.push(stripped.split("Merge conflict in ")[1].trim());
      }
      continue;
    }

    if (capture) {
      if (!stripped || stripped.startsWith("Please ") || stripped.startsWith("Aborting")) {
        capture = false;
        continue;
      }
      if (!rawLine.startsWith(" ") && !rawLine.startsWith("\t")) {
        capture = false;
        continue;
      }
      files.push(stripped);
    }
  }

  const status = run(["git", "diff", "--name-only", "--diff-filter=U"], repoDir, false);
  for (const line of status.stdout.split(/\r?\n/)) {
    const filePath = line.trim();
    if (filePath) {
      files.push(filePath);
    }
  }

  return [...new Set(files)];
}

function printConflictHelp(actionName, conflictFiles) {
  console.log(`[WARN] ${actionName}时检测到远程文件与本地文件发生冲突。`);
  if (conflictFiles.length > 0) {
    console.log("[WARN] 发生冲突的文件：");
    for (const filePath of conflictFiles) {
      console.log(`  - ${filePath}`);
    }
  } else {
    console.log("[WARN] 未能自动识别具体冲突文件，请查看上面的 Git 输出。");
  }
  console.log("[INFO] 你可以选择以下方式处理：");
  console.log("  1. 找 IT 协助处理冲突");
  console.log("  2. 使用本地文件解决冲突");
}

function localBranchExists(repoDir, branchName) {
  return run(["git", "show-ref", "--verify", "--quiet", `refs/heads/${branchName}`], repoDir, false).returncode === 0;
}

function remoteBranchExists(repoDir, branchName) {
  return run(["git", "show-ref", "--verify", "--quiet", `refs/remotes/origin/${branchName}`], repoDir, false).returncode === 0;
}

function getRemoteHeadBranch(repoDir) {
  const symbolicRef = run(["git", "symbolic-ref", "refs/remotes/origin/HEAD"], repoDir, false);
  if (symbolicRef.returncode === 0) {
    const ref = symbolicRef.stdout.trim();
    const match = ref.match(/^refs\/remotes\/origin\/(.+)$/);
    if (match) {
      return match[1];
    }
  }

  const remoteShow = run(["git", "remote", "show", "origin"], repoDir, false);
  for (const line of remoteShow.stdout.split(/\r?\n/)) {
    if (line.includes("HEAD branch")) {
      const branchName = line.split(":").slice(1).join(":").trim();
      if (branchName && branchName !== "(unknown)") {
        return branchName;
      }
    }
  }

  return null;
}

function getRemoteBranches(repoDir) {
  const result = run(["git", "branch", "-r"], repoDir, false);
  return result.stdout
    .split(/\r?\n/)
    .map((line) => line.replace(/^\*\s*/, "").trim())
    .filter((line) => line && line.startsWith("origin/") && line !== "origin/HEAD");
}

function getMainCreationSource(repoDir) {
  const remoteHeadBranch = getRemoteHeadBranch(repoDir);
  if (remoteHeadBranch && remoteBranchExists(repoDir, remoteHeadBranch)) {
    return `origin/${remoteHeadBranch}`;
  }

  const remoteBranch = getRemoteBranches(repoDir)[0];
  if (remoteBranch) {
    return remoteBranch;
  }

  if (localBranchExists(repoDir, "main")) {
    return "main";
  }

  const localHead = run(["git", "rev-parse", "--verify", "HEAD"], repoDir, false);
  if (localHead.returncode === 0) {
    return "HEAD";
  }

  return null;
}

function createRemoteMainBranch(repoDir) {
  console.log("[WARN] 远端不存在 main 分支，正在创建远端 main 分支...");

  const sourceRef = getMainCreationSource(repoDir);
  if (!sourceRef) {
    console.log("[ERROR] 未找到可用于创建 main 分支的远端分支或本地提交");
    process.exit(1);
  }

  run(["git", "checkout", "-B", "main", sourceRef], repoDir);
  run(["git", "push", "-u", "origin", "main"], repoDir);
  console.log(`[OK] 已基于 ${sourceRef} 创建远端 main 分支，并切换到本地 main 分支`);
}

function createRemoteMainBranchBeforeClone(cloneUrl) {
  console.log("[WARN] 远端不存在 main 分支，正在创建远端 main 分支...");

  const remoteHeadBranch = getRemoteHeadBranchByUrl(cloneUrl);
  const remoteBranches = getRemoteBranchesByUrl(cloneUrl);
  const sourceBranch = remoteHeadBranch || remoteBranches.find((branchName) => branchName !== "main") || remoteBranches[0];

  if (!sourceBranch) {
    console.log("[ERROR] 未找到可用于创建 main 分支的远端分支");
    process.exit(1);
  }

  const tempRepoDir = fs.mkdtempSync(path.join(os.tmpdir(), "gitlab-main-"));
  try {
    run(["git", "init"], tempRepoDir);
    run(["git", "remote", "add", "origin", cloneUrl], tempRepoDir);
    run(["git", "fetch", "origin", sourceBranch], tempRepoDir);
    run(["git", "checkout", "-B", "main", `origin/${sourceBranch}`], tempRepoDir);
    run(["git", "push", "-u", "origin", "main"], tempRepoDir);
    console.log(`[OK] 已基于 origin/${sourceBranch} 创建远端 main 分支`);
  } finally {
    fs.rmSync(tempRepoDir, { recursive: true, force: true });
  }
}

function ensureRemoteMainBranchBeforeClone(cloneUrl) {
  if (!remoteHasAnyBranchesByUrl(cloneUrl)) {
    return;
  }
  if (remoteBranchExistsByUrl(cloneUrl, "main")) {
    return;
  }
  createRemoteMainBranchBeforeClone(cloneUrl);
}

function createLocalMainBranchForEmptyRepo(repoDir) {
  const checkoutResult = run(["git", "checkout", "--orphan", "main"], repoDir, false);
  if (checkoutResult.returncode === 0) {
    console.log("[OK] 检测到远端仓库无分支，已在本地创建 main 分支");
    return;
  }

  const switchResult = run(["git", "switch", "--orphan", "main"], repoDir, false);
  if (switchResult.returncode === 0) {
    console.log("[OK] 检测到远端仓库无分支，已在本地创建 main 分支");
    return;
  }

  console.log("[ERROR] 远端仓库无分支，但未能在本地创建 main 分支");
  process.exit(switchResult.returncode || checkoutResult.returncode || 1);
}

function checkoutMainBranch(repoDir) {
  if (localBranchExists(repoDir, "main")) {
    const checkoutResult = run(["git", "checkout", "main"], repoDir, false);
    if (checkoutResult.returncode === 0) {
      return;
    }

    const combinedOutput = `${checkoutResult.stdout}\n${checkoutResult.stderr}`.trim();
    const conflictFiles = collectConflictFiles(repoDir, combinedOutput);
    if (
      conflictFiles.length > 0 ||
      combinedOutput.toLowerCase().includes("conflict") ||
      combinedOutput.toLowerCase().includes("overwritten by checkout")
    ) {
      printConflictHelp("初始化作品环境", conflictFiles);
      process.exit(checkoutResult.returncode);
    }
  }

  if (remoteBranchExists(repoDir, "main")) {
    const trackResult = run(["git", "checkout", "-B", "main", "origin/main"], repoDir, false);
    if (trackResult.returncode === 0) {
      const upstreamResult = run(["git", "branch", "--set-upstream-to=origin/main", "main"], repoDir, false);
      if (upstreamResult.returncode !== 0) {
        console.log("[WARN] 已切换到本地 main 分支，但未能设置上游分支");
      }
      return;
    }

    const combinedOutput = `${trackResult.stdout}\n${trackResult.stderr}`.trim();
    const conflictFiles = collectConflictFiles(repoDir, combinedOutput);
    if (
      conflictFiles.length > 0 ||
      combinedOutput.toLowerCase().includes("conflict") ||
      combinedOutput.toLowerCase().includes("overwritten by checkout")
    ) {
      printConflictHelp("初始化作品环境", conflictFiles);
      process.exit(trackResult.returncode);
    }

    console.log("[ERROR] 无法切换到 main 分支，请确认远端仓库存在 main 分支");
    process.exit(trackResult.returncode || 1);
  }

  createRemoteMainBranch(repoDir);
}

function cmdClone(args) {
  const config = loadConfig();

  let repoPath;
  let localDir;
  if (args[0] && args[0].includes("/")) {
    repoPath = args[0];
    localDir = args[1] ? path.join(process.cwd(), args[1]) : process.cwd();
  } else {
    const namespace = config.namespace || "";
    const repoName = config.repo_name || "";
    if (!namespace || !repoName) {
      console.log("[ERROR] 配置文件中未找到 namespace 或 repo_name");
      console.log("        请先运行: node ./scripts/gitlab_token.js check");
      process.exit(1);
    }
    repoPath = `${namespace}/${repoName}`;
    localDir = args[0] ? path.join(process.cwd(), args[0]) : process.cwd();
  }

  let displayDir;
  try {
    displayDir = localDir === process.cwd() ? "." : path.relative(process.cwd(), localDir);
  } catch (_error) {
    displayDir = localDir;
  }

  const cloneUrl = getCloneUrl(config, repoPath);
  const remoteHasBranches = remoteHasAnyBranchesByUrl(cloneUrl);
  if (remoteHasBranches) {
    ensureRemoteMainBranchBeforeClone(cloneUrl);
  } else {
    console.log("[WARN] 检测到远端仓库暂无任何分支，将直接克隆到当前工作区，并在本地创建 main 分支");
  }

  console.log(`[INFO] 仓库来源 : ${config.gitlab_url}/${repoPath}`);
  console.log(`[INFO] 目标目录 : ${displayDir}  (${localDir})`);

  const isEmpty = !fs.existsSync(localDir) || fs.readdirSync(localDir).length === 0;
  if (isEmpty) {
    fs.mkdirSync(localDir, { recursive: true });
    run(["git", "clone", cloneUrl, "."], localDir);
    if (remoteHasBranches) {
      checkoutMainBranch(localDir);
    } else {
      createLocalMainBranchForEmptyRepo(localDir);
    }
    return;
  }

  if (fs.existsSync(path.join(localDir, ".git"))) {
    console.log("[WARN] 目标目录已是 Git 仓库，跳过克隆");
    return;
  }

  console.log("[INFO] 目标目录非空，使用 init 方式初始化...");
  run(["git", "init"], localDir);
  run(["git", "remote", "add", "origin", cloneUrl], localDir);
  run(["git", "fetch", "origin"], localDir);
  if (remoteHasBranches) {
    checkoutMainBranch(localDir);
  } else {
    createLocalMainBranchForEmptyRepo(localDir);
  }

  console.log(`[OK] 克隆完成: ${displayDir}`);
}

function cmdPull(args) {
  const repoDir = getRepoDir(args);
  ensureGitRepo(repoDir);

  console.log("[INFO] 正在拉取远端最新代码...");
  const result = run(["git", "pull"], repoDir, false);
  if (result.returncode === 0) {
    console.log("[OK] 拉取完成，作品已更新到最新版本");
    return;
  }

  const combinedOutput = `${result.stdout}\n${result.stderr}`.trim();
  const conflictFiles = collectConflictFiles(repoDir, combinedOutput);
  if (
    conflictFiles.length > 0 ||
    combinedOutput.toLowerCase().includes("conflict") ||
    combinedOutput.toLowerCase().includes("overwritten by merge")
  ) {
    printConflictHelp("拉取作品", conflictFiles);
    process.exit(result.returncode);
  }

  console.log("[ERROR] 命令失败: git pull");
  process.exit(result.returncode);
}

async function promptCommitMessage(repoDir) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    console.log();
    console.log("请输入提交标题（20 字左右，概括本次改动）：");
    const title = (await rl.question("  标题：")).trim();
    if (!title) {
      run(["git", "reset", "HEAD"], repoDir, false);
      console.log("[INFO] 已取消，暂存已撤销");
      process.exit(0);
    }

    console.log("\n请逐条输入功能修改说明（每条用 - 开头，直接回车结束输入）：");
    const bullets = [];
    let index = 1;
    while (true) {
      const line = (await rl.question(`  修改 ${index}：`)).trim();
      if (!line) {
        break;
      }
      bullets.push(line.startsWith("-") ? line : `- ${line}`);
      index += 1;
    }

    if (bullets.length === 0) {
      return title;
    }
    return `${title}\n${SEPARATOR}\n${bullets.join("\n")}`;
  } finally {
    rl.close();
  }
}

async function cmdCommit(args) {
  const repoDir = getRepoDir(args);
  ensureGitRepo(repoDir);

  run(["git", "add", "-A"], repoDir);

  const status = run(["git", "status", "--short"], repoDir, false);
  const changed = status.stdout.split(/\r?\n/).filter((line) => line.trim());
  if (changed.length === 0) {
    console.log("[INFO] 没有需要提交的改动");
    return;
  }

  const categories = {
    新增: [],
    修改: [],
    删除: [],
    其他: [],
  };

  for (const line of changed) {
    const code = line.slice(0, 2).trim();
    const fileName = line.slice(3);
    if (code === "A" || code === "??") {
      categories["新增"].push(fileName);
    } else if (code === "M") {
      categories["修改"].push(fileName);
    } else if (code === "D") {
      categories["删除"].push(fileName);
    } else {
      categories["其他"].push(line.trim());
    }
  }

  const total = Object.values(categories).reduce((sum, files) => sum + files.length, 0);
  console.log(`\n共 ${total} 个文件待提交：`);
  for (const [label, files] of Object.entries(categories)) {
    if (files.length === 0) {
      continue;
    }
    console.log(`\n  [${label}] ${files.length} 个文件：`);
    for (const fileName of files) {
      if (label === "新增") {
        console.log(`    + ${fileName}`);
      } else if (label === "修改") {
        console.log(`    ~ ${fileName}`);
      } else if (label === "删除") {
        console.log(`    - ${fileName}`);
      } else {
        console.log(`    ? ${fileName}`);
      }
    }
  }

  const message = args.length >= 2 ? args[1] : await promptCommitMessage(repoDir);

  console.log(`\n[INFO] 提交信息：\n${message}`);
  const result = run(["git", "commit", "-m", message], repoDir, false);
  if (result.returncode !== 0) {
    if (`${result.stdout}${result.stderr}`.includes("nothing to commit")) {
      console.log("[INFO] 没有需要提交的改动");
      return;
    }
    process.exit(result.returncode);
  }

  console.log("[INFO] 推送到远端...");
  run(["git", "push"], repoDir);
  console.log(`[OK] 已提交 ${total} 个文件并推送完成`);
}

function cmdRevertSoft(args) {
  if (!args[0]) {
    console.log("用法: node ./scripts/gitlab_ops.js revert-soft <仓库本地路径>");
    process.exit(1);
  }

  const repoDir = path.resolve(args[0]);
  console.log("[INFO] 撤销最近一次提交（保留文件改动）...");
  run(["git", "reset", "--soft", "HEAD~1"], repoDir);
  console.log("[OK] 已撤销最近一次提交，文件改动已保留在暂存区");
}

function cmdRevert(args) {
  if (args.length < 2) {
    console.log("用法: node ./scripts/gitlab_ops.js revert <仓库本地路径> <commit_hash>");
    console.log("提示: 使用 log 命令查看 commit_hash");
    process.exit(1);
  }

  const repoDir = path.resolve(args[0]);
  const commitHash = args[1];

  console.log(`[INFO] 对 commit ${commitHash} 生成反向提交...`);
  run(["git", "revert", "--no-edit", commitHash], repoDir);
  console.log("[INFO] 推送到远端...");
  run(["git", "push"], repoDir);
  console.log(`[OK] 已安全撤销 commit ${commitHash} 并推送`);
}

async function cmdRollback(args) {
  if (args.length < 2) {
    console.log("用法: node ./scripts/gitlab_ops.js rollback <仓库本地路径> <commit_hash>");
    process.exit(1);
  }

  const repoDir = path.resolve(args[0]);
  const commitHash = args[1];

  console.log(`[WARN] 即将强制回退到 commit ${commitHash}，远端历史将被覆盖！`);
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const answer = (await rl.question("确认继续？(y/N): ")).trim().toLowerCase();
    if (answer !== "y") {
      console.log("[INFO] 已取消");
      return;
    }
  } finally {
    rl.close();
  }

  console.log(`[INFO] 回退到 ${commitHash}...`);
  run(["git", "reset", "--hard", commitHash], repoDir);
  console.log("[INFO] 强制推送到远端...");
  run(["git", "push", "--force"], repoDir);
  console.log(`[OK] 已回退到 commit ${commitHash} 并强制推送`);
}

function cmdLog(args) {
  if (!args[0]) {
    console.log("用法: node ./scripts/gitlab_ops.js log <仓库本地路径> [条数]");
    process.exit(1);
  }

  const repoDir = path.resolve(args[0]);
  const count = args[1] || "15";
  run(["git", "log", `--max-count=${count}`, "--oneline", "--decorate", "--graph"], repoDir);
}

function cmdStatus(args) {
  if (!args[0]) {
    console.log("用法: node ./scripts/gitlab_ops.js status <仓库本地路径>");
    process.exit(1);
  }

  const repoDir = path.resolve(args[0]);
  run(["git", "status"], repoDir);
}

function openUrl(url) {
  try {
    let child;
    if (process.platform === "win32") {
      child = spawn("cmd", ["/c", "start", "", url], {
        detached: true,
        stdio: "ignore",
      });
    } else if (process.platform === "darwin") {
      child = spawn("open", [url], {
        detached: true,
        stdio: "ignore",
      });
    } else {
      child = spawn("xdg-open", [url], {
        detached: true,
        stdio: "ignore",
      });
    }
    child.unref();
    return true;
  } catch (_error) {
    return false;
  }
}

function cmdBrowse() {
  const config = loadConfig();
  const namespace = config.namespace || "";
  const repoName = config.repo_name || "";
  if (!namespace || !repoName) {
    console.log("[ERROR] 配置文件中未找到 namespace 或 repo_name");
    console.log("        请先运行: node ./scripts/gitlab_token.js check");
    process.exit(1);
  }

  const repoPath = `${namespace}/${repoName}`;
  const repoBrowseUrl = getRepoBrowseUrl(config, repoPath);
  console.log(`[INFO] 正在打开浏览器：${repoBrowseUrl}`);
  if (!openUrl(repoBrowseUrl)) {
    console.log("[WARN] 浏览器未能自动打开，请手动访问上述地址");
    return;
  }
  console.log("[OK] 已尝试打开浏览器");
}

const COMMANDS = {
  clone: cmdClone,
  pull: cmdPull,
  commit: cmdCommit,
  "revert-soft": cmdRevertSoft,
  revert: cmdRevert,
  rollback: cmdRollback,
  log: cmdLog,
  status: cmdStatus,
  browse: cmdBrowse,
};

async function main() {
  setupConsoleUtf8();
  if (process.argv.length < 3) {
    console.log("GitLab 操作工具\n");
    console.log("可用命令:");
    for (const name of Object.keys(COMMANDS)) {
      console.log(`  ${name}`);
    }
    console.log("\n示例: node ./scripts/gitlab_ops.js clone mygroup/myrepo");
    process.exit(0);
  }

  const cmd = process.argv[2];
  if (!COMMANDS[cmd]) {
    console.log(`[ERROR] 未知命令: ${cmd}`);
    console.log(`可用命令: ${Object.keys(COMMANDS).join(", ")}`);
    process.exit(1);
  }

  await COMMANDS[cmd](process.argv.slice(3));
}

main().catch((error) => {
  console.error(`[ERROR] ${error.message}`);
  process.exit(1);
});
