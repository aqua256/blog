# Aqua256's Blog（装修中）

当前主分支是一个纯静态（HTML + CSS + JS）的“正在装修中”临时主页，由 Cloudflare Workers Static Assets 直接托管 `public/` 目录。

旧版基于 Next.js 16 + MDX 的博客已完整归档至 [`archive-v1`](https://github.com/aqua256/blog/tree/archive-v1) 分支。

## 目录结构

```text
public/
  index.html        “正在装修中”主页
  404.html          未知路径 / 旧归档路径的 404 提示页
  style.css         纯 CSS 样式（支持浅色/深色主题）
  main.js           主题切换、流体悬停高亮、一键复制邮箱与 404 路径回显
  _headers          Cloudflare 响应头与 HTML 即时重验证缓存策略
  _redirects        历史路径重定向规则
  favicon.ico       站点图标
  icon.png
  apple-icon.png
wrangler.jsonc      Cloudflare Workers 静态资源配置（assets.directory = "./public"）
package.json        保留最小化的 Wrangler 依赖与兼容 Cloudflare 面板的 build 脚本
```

## 本地预览

```bash
pnpm install
pnpm dev            # 等价于 wrangler dev，在本地通过 Cloudflare Workers 运行时预览
```

## Cloudflare 部署说明

1. **`wrangler.jsonc`**：保持 Worker 名称 `"name": "blog"` 不变，`assets.directory` 指向 `"./public"`，并保留 `"not_found_handling": "404-page"`（旧文章路径返回 HTTP 404 与 `404.html`，避免搜索引擎将旧链接当作 200 页面收录，也不会像 301 重定向那样污染访客浏览器缓存）。
2. **零面板改动兼容**：Cloudflare Workers Builds 原本配置的构建命令 `pnpm build` 与部署命令 `npx wrangler deploy` 可**无需修改直接工作**（`package.json` 中保留了轻量的 `build` 占位脚本与 `wrangler` 依赖）。如果你想进一步加快构建速度，也可以在 Cloudflare 面板中将 Build command 留空，仅保留 `npx wrangler deploy`。
