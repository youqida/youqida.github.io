# youqida 的创意空间

首页使用淡紫色玻璃卡片、樱花动效和日夜切换。文章、归档、全站搜索、作品、相册与 RSS 沿用 Firefly 的实现。

## 本地预览

使用 Node.js 24 和 pnpm 12。项目锁定的 pnpm 版本在 `package.json` 中。

```bash
npm install -g pnpm@12.23.0
pnpm install --frozen-lockfile
pnpm dev
```

打开终端中显示的本地地址。正式构建使用 `pnpm build`，产物在 `dist/`，生产预览使用 `pnpm preview`。

## 发布到 GitHub Pages

1. 将本目录的内容连同 `.github/` 提交到 GitHub 仓库根目录。
2. 打开仓库的 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**。
3. 推送到 `main` 或 `master`，也可以在 **Actions** 手动运行 **Deploy blog to GitHub Pages**。工作流自动读取 Pages 的域名与仓库子路径。

## 替换内容

| 内容 | 文件 |
| --- | --- |
| 博主名、头像路径、签名与社交链接 | `src/config/profileConfig.ts` |
| 网站标题和描述 | `src/config/siteConfig.ts` |
| 首页结构和样式 | `src/pages/index.astro`、`src/styles/youqida-home.css` |
| 欢迎文章和随记示例 | `src/content/posts/hello.md`、`src/content/posts/first-note.md` |
| 个人简介与作品 | `src/content/spec/about.md`、`src/content/projects/` |
| 照片墙、友链 | `src/config/galleryConfig.ts`、`src/config/friendsConfig.ts` |

把新文章放在 `src/content/posts/`。分类为 `杂谈` 的最新文章会出现在第二张推荐卡。首页的占位图片存放在 `public/cover/`。

## 来源

基于 [Firefly](https://github.com/CuteLeaf/Firefly/tree/5de25c40cf3778451107dd2508e869536dac27ad)，保留其 MIT 许可证与对 [Fuwari](https://github.com/saicaca/fuwari) 的署名。原主题文档见 `README.en.md`。

- 首页示例照片来自 Unsplash。原图分别为 `photo-1498050108023-c5249f4df085`、`photo-1518770660439-4636190af475`、`photo-1522383225653-ed111181a951`。
