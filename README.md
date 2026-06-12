# company-site — 工业传感器企业官网静态模板

> 一个面向工业 B2B 领域的企业官网 HTML 模板，适合传感器、自动化配件等制造企业展示型网站。

[![在线预览](https://img.shields.io/badge/在线预览-Live-087344?style=flat-square)](https://jinyue806.github.io/company-site-template/)
[![MIT](https://img.shields.io/badge/license-MIT-087344?style=flat-square)](LICENSE)

## 特性

- **纯静态** — 一个 HTML + CSS + JS，开箱即用
- **零依赖** — 无需构建工具、无需 Node.js、无需数据库
- **响应式** — 桌面/平板/手机自适应
- **无障碍** — 语义化 HTML、ARIA 标签、键盘导航
- **深色页脚** — 白/浅灰工业风 + 绿色品牌强调色
- **演示表单** — 在线留言表单（前端演示，需接入后端提交接口）

## 页面结构

| 区块 | 说明 |
|:-----|:------|
| 首屏 (Hero) | 品牌标语 + 服务特点 + CTA |
| 产品中心 | 6 类传感器产品卡片 |
| 应用场景 | 5 个行业场景展示 |
| 核心优势 | 6 项企业优势简述 |
| 关于我们 | 公司简介 |
| 联系我们 | 联系方式 + 留言表单 |

## 快速开始

```bash
# 直接在浏览器打开
open index.html

# 或启动本地服务器（Python）
python -m http.server 4173 --bind 127.0.0.1
```

## 定制指南

- **品牌色**：修改 `styles.css` 中的 `--green` / `--green-dark` CSS 变量
- **品牌名**：搜索 HTML 中 `YourBrand` / `示例科技有限公司` 替换
- **联系方式**：替换 `index.html` 中的电话、邮箱、地址
- **产品图**：替换 `assets/ai-*.jpg` 为实际产品照片
- **表单**：`main.js` 中的 submit handler 为演示逻辑，上生产需接入真实 API

## 文件结构

```
company-site/
├── index.html        ← 主页面
├── styles.css        ← 全部样式
├── main.js           ← 导航交互 + 表单演示
├── assets/           ← 产品/场景图片
├── LICENSE
└── README.md
```

## 许可

MIT — 可自由使用、修改、商用。
