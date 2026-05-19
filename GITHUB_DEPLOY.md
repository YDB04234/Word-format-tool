# Word自动排版工具 - GitHub部署指南

## 🚀 快速上手

### 方法1：手动创建仓库（推荐）

由于当前Personal Access Token权限限制，请按以下步骤操作：

#### 步骤1：创建GitHub仓库

1. 访问 https://github.com/new
2. **Repository name**: `word-format-tool`
3. **Description**: `Word自动排版工具 - 支持参考模板智能排版`
4. 选择 **Public**（公开仓库）
5. **不要勾选** "Add a README file"（我们已有代码）
6. 点击 **Create repository**

#### 步骤2：推送代码

在终端运行以下命令（请将 `YOUR_USERNAME` 替换为您的GitHub用户名）：

```bash
# 添加远程仓库
git remote add origin https://github.com/YDB04234/word-format-tool.git

# 切换到main分支
git branch -M main

# 推送代码
git push -u origin main
```

#### 步骤3：验证

访问 https://github.com/YDB04234/word-format-tool 查看您的项目！

---

### 方法2：使用SSH密钥（推荐给高级用户）

#### 步骤1：添加SSH公钥到GitHub

1. 复制以下公钥内容：
```
cat ~/.ssh/id_ed25519.pub
```

2. 访问 https://github.com/settings/keys
3. 点击 **New SSH key**
4. 粘贴公钥，保存

#### 步骤2：配置并推送

```bash
# 配置SSH remote
git remote add origin git@github.com:YDB04234/word-format-tool.git

# 推送
git branch -M main
git push -u origin main
```

---

## 📦 项目信息

- **项目名称**: Word自动排版工具
- **技术栈**: React 18 + TypeScript + Tailwind CSS
- **功能**: 参考模板排版 + 预设模板排版
- **预览地址**: http://localhost:5173/

## 🎯 主要功能

1. ✅ 参考模板智能排版
2. ✅ 预设模板选择（学术论文/正式公文/现代简约）
3. ✅ 智能样式提取
4. ✅ 实时预览对比
5. ✅ 批量文档处理
6. ✅ 下载排版后文档

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License

---

**问题？**
- GitHub Issues: https://github.com/YDB04234/word-format-tool/issues
- 邮箱: developer@example.com
