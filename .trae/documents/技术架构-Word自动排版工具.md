# Word 自动排版工具 - 技术架构文档

## 1. 架构设计

### 1.1 整体架构

```mermaid
graph TB
    subgraph 前端层
        A[用户界面层]
        B[状态管理层]
        C[工具函数层]
    end
    
    subgraph 处理引擎
        D[文档解析器]
        E[排版引擎]
        F[格式转换器]
    end
    
    subgraph 外部服务
        G[Word库<br/>mammoth + docx]
        H[浏览器本地处理]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    
    style A fill:#e1f5fe
    style G fill:#fff3e0
    style H fill:#f3e5f5
```

### 1.2 技术栈

| 技术项 | 选择 | 说明 |
|-------|------|------|
| 前端框架 | React 18 + TypeScript | 类型安全，组件化开发 |
| 构建工具 | Vite | 快速的开发服务器和构建 |
| 样式方案 | Tailwind CSS | 原子化CSS，高效开发 |
| 状态管理 | React Context | 轻量级，无需额外依赖 |
| Word解析 | mammoth.js | 将.docx转为HTML预览 |
| Word生成 | docx | 生成符合规范的.docx文件 |
| 文件上传 | react-dropzone | 优雅的拖拽上传体验 |
| 图标库 | Lucide React | 简洁现代的图标 |
| 动画 | Framer Motion | 流畅的交互动画 |

## 2. 项目结构

```
word-format-tool/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── UploadZone.tsx
│   │   ├── DocumentPreview.tsx
│   │   ├── FormatSettings.tsx
│   │   ├── TemplateSelector.tsx
│   │   └── ProcessingStatus.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Editor.tsx
│   │   └── Settings.tsx
│   ├── hooks/
│   │   ├── useDocumentProcessor.ts
│   │   └── useFormatter.ts
│   ├── utils/
│   │   ├── documentParser.ts
│   │   ├── formatter.ts
│   │   └── downloadHelper.ts
│   ├── types/
│   │   └── index.ts
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 3. 路由定义

| 路由 | 页面 | 功能描述 |
|-----|------|---------|
| `/` | 首页 | 上传文档，选择模板 |
| `/editor` | 编辑页 | 预览、编辑、排版设置 |
| `/settings` | 设置页 | 自定义排版规则 |

## 4. 数据流设计

### 4.1 核心状态管理

```typescript
interface AppState {
  documents: UploadedDocument[];
  currentDocument: Document | null;
  formatRules: FormatRules;
  templates: Template[];
  processingStatus: 'idle' | 'processing' | 'success' | 'error';
}
```

### 4.2 文档处理流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant Upload as 上传组件
    participant Parser as 文档解析器
    participant Engine as 排版引擎
    participant Preview as 预览组件
    
    User->>Upload: 拖拽上传.docx
    Upload->>Parser: 传递文件
    Parser->>Parser: mammoth解析为HTML
    Parser-->>Preview: 返回HTML和结构
    Preview->>Engine: 用户触发排版
    Engine->>Engine: 应用排版规则
    Engine-->>Preview: 返回格式化结果
    Preview->>User: 显示排版后预览
```

## 5. 核心模块设计

### 5.1 文档解析器 (documentParser.ts)

**职责**：
- 使用 mammoth.js 读取 .docx 文件
- 提取文档结构（标题、段落、列表等）
- 返回标准化的中间格式

**API设计**：
```typescript
interface DocumentParser {
  parse(file: File): Promise<ParsedDocument>;
  extractStructure(html: string): DocumentStructure;
}
```

### 5.2 排版引擎 (formatter.ts)

**职责**：
- 根据格式规则处理文档结构
- 规范化标题层级
- 统一字体、字号、间距
- 生成新的HTML或docx内容

**API设计**：
```typescript
interface Formatter {
  format(document: ParsedDocument, rules: FormatRules): FormattedDocument;
  applyTitleStyles(document: ParsedDocument): Document;
  applyParagraphStyles(document: ParsedDocument): Document;
  applyFontStyles(document: ParsedDocument): Document;
}
```

### 5.3 下载助手 (downloadHelper.ts)

**职责**：
- 使用 docx 库生成标准的 .docx 文件
- 处理文件下载触发
- 支持批量下载（打包为zip）

**API设计**：
```typescript
interface DownloadHelper {
  generateDocx(html: string, filename: string): Promise<Blob>;
  downloadFile(blob: Blob, filename: string): void;
  downloadBatch(files: FileInfo[], onProgress: (p: number) => void): Promise<Blob>;
}
```

## 6. 组件设计

### 6.1 核心组件

| 组件 | 功能 | 依赖 |
|-----|------|------|
| `UploadZone` | 拖拽上传文件 | react-dropzone |
| `DocumentPreview` | 左右对比预览 | mammoth.js |
| `FormatSettings` | 排版规则配置面板 | - |
| `TemplateSelector` | 模板选择器 | - |
| `ProcessingStatus` | 处理状态指示器 | - |

### 6.2 组件层级

```mermaid
graph TD
    App --> Header
    App --> Router
    Router --> Home
    Router --> Editor
    Router --> Settings
    
    Home --> UploadZone
    Home --> TemplateSelector
    
    Editor --> DocumentPreview
    Editor --> FormatSettings
    Editor --> ProcessingStatus
    
    Header --> Footer
```

## 7. 性能优化策略

1. **文档处理**：使用 Web Worker 处理大型文档，避免UI阻塞
2. **懒加载**：编辑器页面组件懒加载
3. **虚拟列表**：预览大量内容时使用虚拟滚动
4. **缓存**：缓存已解析的文档结构
5. **渐进式处理**：大文档分片处理，显示进度

## 8. 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 9. 依赖清单

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "mammoth": "^1.6.0",
    "docx": "^8.5.0",
    "react-dropzone": "^14.2.3",
    "lucide-react": "^0.294.0",
    "framer-motion": "^10.16.0",
    "jszip": "^3.10.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "typescript": "^5.2.2",
    "vite": "^5.0.0"
  }
}
```
