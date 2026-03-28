---
name: gitlab-operations
version: 1.0.0
description: 管理 GitLab 作品的访问令牌并执行常用 Git 操作，包括初始化作品、初始化作品环境（clone）、克隆作品、拉取作品更新（pull）、提交代码、撤销提交、回退版本、查看作品地址等。当用户提到 GitLab 操作、初始化作品、初始化作品环境、克隆作品、拉取作品、更新作品、提交代码、回退版本、撤销提交、查看作品地址，或询问 git 拉取与克隆操作时使用此技能。默认将“初始化作品”理解为从 GitLab 克隆作品到当前工作区，而不是新建本地 git 仓库。访问令牌会自动存储在本地，下次无需重复输入。
---

# GitLab 操作技能

当前版本：`1.0.0`

## 通用 Skill 查找规则

本项目只维护 `.codex/skills` 这一份通用 skill 内容，不再为不同 AI 单独维护多套 skill。

当需要根据当前 AI 客户端判断应查看哪个工作区根目录下的配置目录时，按以下规则理解：

- 根目录有 `.claude` 目录时，表示 Claude Code 在该目录中寻找项目级能力配置
- 根目录有 `.codex` 目录时，表示 Cursor 在该目录中寻找项目级 skill
- 根目录有 `.codex` 目录时，表示 Codex 在该目录中寻找项目级 skill
- 根目录有 `.github` 目录时，表示 VSCode Copilot 在该目录中寻找项目级提示与指令

以上规则用于确定不同 AI 的项目级目录位置；本仓库中的通用 skill 内容统一以 `.codex/skills` 为准。

## 快速开始

当用户说“初始化作品”或“初始化作品环境”时，默认按 GitLab 克隆流程直接执行，不要先反问用户是“克隆作品”还是“新建 git 仓库”。该功能明确对应 `clone` 作品：

- 默认触发词包括：`初始化作品`、`初始化作品环境`、`克隆作品`、`拉取 GitLab 作品`
- 除非用户明确提到“新建仓库”“初始化本地 git 仓库”“git init”“创建空仓库”，否则都按 GitLab 拉取作品处理

1. 运行 `node ./scripts/gitlab_token.js check`
2. 如果缺少配置，则必须按顺序分两次询问用户，固定提示语句为：
   - 第一次提示：`请输入仓库名称`
   - 用户输入完成后，再第二次提示：`请输入访问令牌`
   然后写入 `config/gitlab_config.json`
   - 严禁在同一条消息中同时索要这两个信息
   - 严禁改写成“请提供以下信息”“还需要以下配置”等合并式提问
   - 如果终端命令无法直接完成交互输入，必须在对话中手动按上述顺序逐条提问
3. 脚本内部会在合适的环境下自行处理 `UTF-8` 编码，尽量避免中文乱码
   - 这是脚本内部行为，不是要求代理在命令前手动拼接 `chcp 65001`
   - 如果当前终端是 Bash、Git Bash、WSL 或其他非 CMD/PowerShell 环境，严禁执行 `chcp 65001 >nul && node ...`
   - 代理只允许直接执行：`node ./scripts/gitlab_token.js check`
4. 配置完成或验证通过后，立刻运行 `node ./scripts/gitlab_ops.js clone`

用于检查配置的命令：

执行这些命令时，默认以当前 skill 根目录作为相对路径基准。

```bash
node ./scripts/gitlab_token.js check
```

然后根据用户需求调用 `./scripts/gitlab_ops.js` 执行具体操作；其中“初始化作品”“初始化作品环境”“克隆作品”都默认紧接着执行 `clone`。

当用户说“拉取作品”或“更新作品”时，执行 `pull` 作品，而不是 `clone`。

---

## 访问令牌管理

访问令牌存储路径：`config/gitlab_config.json`（相对项目根目录，仅存于本项目，不会上传远端）

| 命令 | 说明 |
|------|------|
| `node ./scripts/gitlab_token.js check` | 检查配置是否完整，不完整则逐项引导输入 |
| `node ./scripts/gitlab_token.js show`  | 显示当前存储的配置信息（访问令牌脱敏） |
| `node ./scripts/gitlab_token.js clear` | 清除已存储的配置 |

**流程：**
1. 运行 `check` 命令
2. 脚本自动填充：
   - **GitLab 地址**：固定为 `https://comgitlab.g-bits.com`
   - **Namespace**：固定为 `vcc1st`
3. 脚本会按顺序分两次单独询问，固定提示语句为：
   - **请输入仓库名称**：填写 `repo_name`
   - 用户输入完成后，再提示 **请输入访问令牌**：填写项目访问令牌
   - 如果当前环境无法在终端中继续交互，代理必须改为在聊天中逐条提问，且每次只允许提问一个字段
   - 第一轮只能发送：`请输入仓库名称`
   - 第二轮只能发送：`请输入访问令牌`
   - 在用户回复第一轮之前，不得提前询问访问令牌
4. 自动验证访问令牌有效性后保存到 `config/gitlab_config.json`
5. 同时自动生成或补充 `.gitignore`，加入以下忽略项：
   - `config/gitlab_config.json`
   - `.claude.zip`、`.codex.zip`、`.codex.zip`、`.github.zip`
   - `.npm/`
   - `chat_exports/`
   - `chat_exports.zip`
6. 脚本内部会在合适的环境下自行处理 `UTF-8` 编码，尽量避免中文乱码
   - 不要在外部命令中手动追加 `chcp 65001`
   - 尤其在 Bash 中，禁止使用 `chcp 65001 >nul && node ...`
7. 如果当前目标是“初始化作品环境”，保存成功后直接执行克隆，不再额外等待确认
8. 后续克隆、提交等操作自动读取配置，无需重复输入

---

## 常用 Git 操作

所有操作通过 `./scripts/gitlab_ops.js <操作> [参数]` 执行。

### 克隆仓库
```bash
# 克隆到当前工作区根目录（读取配置文件中的 namespace/repo_name）
node ./scripts/gitlab_ops.js clone

# 克隆到当前工作区的子目录（相对路径）
node ./scripts/gitlab_ops.js clone <namespace/repo> <子目录名>
# 示例：node ./scripts/gitlab_ops.js clone mygroup/myrepo myrepo
```

默认会将作品直接拉取到当前工作区根目录 `.`，其中 `repo_name` 来自用户在 `check` 阶段输入的仓库名，不会在根目录下额外创建一个同名目录。

这对应用户功能名称：`初始化作品环境`

执行规则：

1. 若本地缺少 `config/gitlab_config.json` 或配置不完整，先补齐配置
2. 配置一旦写入成功，默认将作品直接拉取到当前工作区根目录，而不是在根目录下新建一个目录再拉取
3. 先检查远端是否存在任何分支：
   - 如果远端已有分支，则继续检查是否存在 `main` 分支
   - 如果远端没有任何分支，则直接执行 `clone`，然后在本地创建 `main` 分支
4. 如果远端已有分支但不存在 `main` 分支，则先自动基于远端现有分支创建远端 `main` 分支，再执行 `clone`
5. 初始化作品时固定切换到 `main` 分支，不再根据远端默认分支自动判断
6. 不需要再次询问“是否开始拉取”，除非用户中途改变要求
7. 如果初始化作品环境时，远程仓库文件与本地文件发生冲突：
   - 脚本会提醒用户哪些文件发生冲突
   - 同时告知用户可以选择：
     - 找 IT 协助处理冲突
     - 使用本地文件解决冲突

### 拉取作品更新
```bash
# 在当前工作区对应的 Git 仓库执行 pull
node ./scripts/gitlab_ops.js pull

# 指定本地仓库路径执行 pull
node ./scripts/gitlab_ops.js pull <仓库本地路径>
```

这对应用户功能名称：`拉取作品`

如果拉取或更新作品时，远程仓库文件与本地文件发生冲突：

- 脚本会提醒用户哪些文件发生冲突
- 同时告知用户可以选择：
  - 找 IT 协助处理冲突
  - 使用本地文件解决冲突

### 提交代码（add + commit + push）
```bash
# 自动列出变更文件，交互式引导输入结构化提交信息
node ./scripts/gitlab_ops.js commit

# 直接指定提交信息（跳过交互）
node ./scripts/gitlab_ops.js commit . "feat: 新增用户登录功能"
```

交互式提交信息格式：
```
<标题，约 20 字概括本次改动>
----------------------------------------------------------------------------------------------------
- <功能修改点1>
- <功能修改点2>
```
脚本会先提示输入标题，再逐条引导输入修改说明（直接回车结束），自动拼接为上述格式后提交。

### 撤销最近一次提交（保留文件改动）
```bash
node ./scripts/gitlab_ops.js revert-soft <仓库本地路径>
# 等同于 git reset --soft HEAD~1
```

### 撤销已推送的提交（生成反向提交）
```bash
node ./scripts/gitlab_ops.js revert <仓库本地路径> <commit_hash>
# 示例：node ./scripts/gitlab_ops.js revert . abc1234
```

### 回退到指定提交（强制，慎用）
```bash
node ./scripts/gitlab_ops.js rollback <仓库本地路径> <commit_hash>
# 示例：node ./scripts/gitlab_ops.js rollback . abc1234
```

### 查看提交历史
```bash
node ./scripts/gitlab_ops.js log <仓库本地路径> [条数]
# 示例：node ./scripts/gitlab_ops.js log . 10
```

### 查看仓库状态
```bash
node ./scripts/gitlab_ops.js status <仓库本地路径>
```

### 查看作品地址
```bash
node ./scripts/gitlab_ops.js browse
```

当用户使用“查看作品地址”功能时，脚本会读取当前配置中的 `gitlab_url`、`namespace`、`repo_name`，直接打开 clone 对应的作品地址：
`<gitlab_url>/<namespace>/<repo_name>`

---

## 操作决策指引

用户说"撤销提交"时，先确认意图：

- **未推送到远端** → 用 `revert-soft`（本地回退，保留文件改动）
- **已推送到远端** → 用 `revert`（生成反向提交，安全）
- **需要彻底删除历史** → 用 `rollback`（强制覆盖，需二次确认）
- **查看作品地址** → 用 `browse`（打开浏览器访问 clone 对应的作品地址）
- **拉取作品 / 更新作品** → 用 `pull`（更新本地仓库；若冲突则提示冲突文件和处理方案）

---

## 前置要求

- Node.js 18+（使用内置 `fetch`，无需额外安装 npm 依赖）
- 本机已安装 Git 并配置好环境变量
- GitLab 访问令牌需拥有 `api` + `read_repository` + `write_repository` 权限

在 GitLab 中创建访问令牌的路径：
`用户头像 → Preferences → Access Tokens → 新建访问令牌`

---

## 配置文件说明

存储路径：`config/gitlab_config.json`

```json
{
  "gitlab_url": "https://comgitlab.g-bits.com",
  "token": "your-access-token",
  "namespace": "vcc1st",
  "repo_name": "AITest"
}
```

此文件仅存储在项目本地。脚本在生成配置时会自动生成或补充 `.gitignore`，避免以下内容被提交到远端：

- `config/gitlab_config.json`
- `.claude.zip`、`.codex.zip`、`.codex.zip`、`.github.zip`
- `.npm/`
- `chat_exports/`
- `chat_exports.zip`

---

## 撤销场景对照表

| 场景 | 命令 | 说明 |
|------|------|------|
| 刚提交，还没 push | `revert-soft` | 本地回退，文件改动保留在暂存区 |
| 已 push，需要安全撤销 | `revert` | 生成一个反向提交，不破坏历史 |
| 需要彻底删除某个提交 | `rollback` | 强制覆盖远端，会影响其他人，慎用 |

---

## 常见错误处理

| 错误 | 原因 | 解决方式 |
|------|------|----------|
| `401 Unauthorized` | 访问令牌无效或已过期 | 运行 `gitlab_token.js clear` 后重新输入 |
| `403 Forbidden` | 访问令牌权限不足 | 检查访问令牌是否包含所需权限 |
| `remote: Repository not found` | 仓库路径错误或无访问权限 | 确认仓库路径格式为 `group/repo` |
| `nothing to commit` | 没有文件改动 | 正常提示，无需处理 |
| `rejected - non-fast-forward` | 远端有新提交未拉取 | 先运行 `git pull` 再重试 |
| `would be overwritten by merge` / `CONFLICT` | 远程文件与本地文件冲突 | 查看脚本提示的冲突文件；可选择找 IT，或使用本地文件解决冲突 |
