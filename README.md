# INFJ心情小站

一个安静的角落，留给向内生长的灵魂。

## 快速启动

### 1. 安装依赖

```bash
npm install
```

### 2. 启动服务器

```bash
npm start
```

### 3. 打开浏览器

访问 http://localhost:3000

## 项目结构

```
INFJ心情小站/
├── public/               # 前端静态文件
│   ├── index.html        # 首页（今日呼吸）
│   ├── css/
│   │   └── style.css     # 全局样式
│   ├── js/
│   │   └── main.js       # 公共脚本
│   └── pages/
│       ├── treehouse.html  # 树洞信箱
│       ├── fragments.html  # 灵魂碎片
│       └── healing.html    # 自愈手册
├── server/
│   └── app.js            # Express 后端
├── package.json
└── README.md
```

## 功能说明

- **今日呼吸**：每日更换一句治愈短句，沉浸式入口
- **树洞信箱**：匿名投递心事，支持"轻轻抱一下"共鸣按钮
- **灵魂碎片**：短诗、散文、独白创作展示区
- **自愈手册**：按情绪分类的卡片式自救指南

## 部署建议

可以免费部署到以下平台：
- [Render](https://render.com) — 直接连接 GitHub 仓库
- [Railway](https://railway.app) — 一键部署 Node.js 应用
- [Vercel](https://vercel.com) — 适合纯静态部分

## 离线模式

如果没有后端运行，树洞信箱会自动切换到浏览器本地存储模式，数据保存在 localStorage 中。
