# Word自动排版工具 🚀

> 智能Word文档排版助手，支持参考模板精准复制排版样式

[🌐 在线演示](http://localhost:5173/) | [📖 使用文档](./GITHUB_DEPLOY.md)

## ✨ 功能特性

### 🎯 两种排版模式

#### 1. 参考模板排版（智能模式）
- 📤 上传已排版的Word文档作为参考模板
- 🔍 自动提取排版样式（字体、字号、行距等）
- ✨ 精准复制模板样式到目标文档
- 🎨 支持批量处理多个文档

#### 2. 预设模板排版
- 📚 **学术论文** - 适合学术文档，Times New Roman字体
- 📄 **正式公文** - 适合政府商务文档，仿宋字体
- 💫 **现代简约** - 简洁现代风格，日常工作使用

### 🔥 核心功能

- **智能样式提取** - 自动识别文档中的排版样式
- **实时预览** - 所见即所得的排版效果对比
- **批量处理** - 一次处理多个文档，效率翻倍
- **下载导出** - 生成标准.docx格式文档

## 🛠️ 技术栈

### 前端框架
- ⚛️ **React 18** - 现代化UI框架
- 📘 **TypeScript** - 类型安全编程
- 🎨 **Tailwind CSS** - 原子化CSS框架

### 核心依赖
- 📝 **mammoth.js** - Word文档解析
- 📄 **docx** - Word文档生成
- 🎭 **Framer Motion** - 流畅动画效果
- 🗂️ **Zustand** - 轻量状态管理
- 📦 **react-dropzone** - 拖拽上传组件

### 开发工具
- ⚡ **Vite** - 极速开发服务器
- 🔷 **React Router** - 页面路由
- 🎯 **Lucide React** - 精美图标库

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173/

### 构建生产版本

```bash
npm run build
```

### 类型检查

```bash
npm run check
```

## 📖 使用指南

### 方式一：参考模板排版

1. 选择 **"参考模板排版"** 模式
2. **第一步**：上传一个已排版的Word文档作为参考
3. **第二步**：上传需要排版的Word文档
4. 点击 **"开始智能排版"** 按钮
5. 在编辑页面预览效果
6. 点击 **"下载"** 导出文档

### 方式二：预设模板排版

1. 选择 **"预设模板排版"** 模式
2. 从三种模板中选择一个
3. 上传要排版的文档
4. 开始排版并下载

## 🎨 界面预览

### 首页
- 清晰的模式切换按钮
- 分步骤的上传引导
- 模板样式信息展示

### 编辑页
- 左右对比预览（原文档 vs 排版后）
- 文档列表快速切换
- 一键下载功能

## 🌟 项目亮点

### 智能
- 自动提取Word文档的完整样式信息
- 精准识别标题层级结构
- 智能匹配排版规则

### 高效
- 批量处理多个文档
- 实时预览效果
- 一键导出标准格式

### 美观
- 现代简约的设计风格
- 流畅的动画交互
- 响应式布局支持

## 🤝 贡献

欢迎提交Issue和Pull Request！

### 开发分支

```bash
# 创建功能分支
git checkout -b feature/your-feature

# 提交代码
git commit -m "feat: 添加新功能"

# 推送分支
git push origin feature/your-feature

# 创建Pull Request
```

## 📝 更新日志

### v1.0.0 (2024)
- ✨ 支持参考模板智能排版
- 🎨 两种排版模式切换
- 🔍 样式信息实时提取
- 📥 一键下载.docx文档
- 🎭 现代化UI设计

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 👨‍💻 作者

**开发者** - [YDB04234](https://github.com/YDB04234)

## 🙏 致谢

- [Tailwind CSS](https://tailwindcss.com/) - 样式设计
- [Lucide](https://lucide.dev/) - 图标库
- [Framer Motion](https://www.framer.com/motion/) - 动画库
- [mammoth.js](https://github.com/mwilliamson/mammoth.js) - Word解析
- [docx](https://github.com/dolanmiu/docx) - Word生成

---

<div align="center">

**如果这个项目对您有帮助，请给我们一个 ⭐️**

Made with ❤️ by [YDB04234](https://github.com/YDB04234)

</div>
