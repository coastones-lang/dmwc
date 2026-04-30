# Ming Dynasty Quiz

这是一个基于 Vite + React 的静态前端项目，可直接部署到 GitHub Pages 公开访问。

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库。
2. 本地执行：

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <你的仓库地址>
git push -u origin main
```

3. 打开 GitHub 仓库的 `Settings` -> `Pages`，将 `Source` 设置为 `GitHub Actions`。
4. 推送后，GitHub 会自动执行 `.github/workflows/deploy-pages.yml` 并发布站点。

默认访问地址规则：

- 仓库名如果是普通名称：`https://<你的 GitHub 用户名>.github.io/<仓库名>/`
- 仓库名如果正好是 `<你的 GitHub 用户名>.github.io`：`https://<你的 GitHub 用户名>.github.io/`

项目使用相对资源路径配置，适合部署到 GitHub Pages 的子路径下。

# dmwc
