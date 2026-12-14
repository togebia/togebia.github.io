# ============================================================
# 部署到 GitHub Pages (Windows PowerShell)
#
# 前置条件：
#   1. 已安装 Git 并可在终端运行: https://git-scm.com/download/win
#   2. 已安装 GitHub CLI (gh) 并完成登录: gh auth login
#      https://cli.github.com/
#      （gh 会把凭据交给 Git 管理，不必也不应把令牌写进脚本或 .git/config）
#   3. 已创建名为 <用户名>.github.io 的 Public 仓库（可让 gh 代建）
#
# 用法：在本目录运行  .\deploy.ps1
# ============================================================

# ---- 请修改这个变量 ----
$username = "你的GitHub用户名"      # 例如: octocat

$repoName = "$username.github.io"
$remote   = "https://github.com/$username/$repoName.git"

Write-Host "==> 检查 GitHub CLI 登录状态"
gh auth status
if ($LASTEXITCODE -ne 0) {
  Write-Error "GitHub CLI 未登录，请先运行 gh auth login 后再执行本脚本。"
  exit 1
}

Write-Host "==> 初始化 Git 仓库"
if (-not (Test-Path .git)) { git init }
git config user.name  "$username"
git config user.email "$username@users.noreply.github.com"

Write-Host "==> 添加文件并提交"
git add index.html styles.css script.js deploy.ps1
git commit -m "site: update engineer-style personal site"

Write-Host "==> 设置分支为 main"
git branch -M main

Write-Host "==> 连接远程仓库（不嵌入任何令牌）"
git remote remove origin 2>$null
git remote add origin $remote

Write-Host "==> 推送到 GitHub（普通推送，不覆盖历史）"
git push -u origin main

Write-Host ""
Write-Host "完成！接下来去仓库 Settings -> Pages 启用 Pages，"
Write-Host "然后访问 https://$repoName"
