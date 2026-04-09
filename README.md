# OpenViking Web Demo

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-orange" alt="version">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="license">
  <img src="https://img.shields.io/badge/platform-web-blue" alt="platform">
</p>

## 项目介绍

OpenViking Web Demo 是一个交互式演示项目，展示火山引擎开源的 **OpenViking** AI Agent 上下文数据库的核心功能和特性。

OpenViking 是一个创新的上下文管理解决方案，通过文件系统范式统一管理记忆、资源和技能，实现高效的 AI Agent 上下文加载和检索。

### 核心特性

- 🔥 **文件系统管理范式** - 使用 `viking://` 协议统一管理记忆、资源、技能
- 📚 **L0/L1/L2 分层上下文加载** - 按需加载，降低 91% Token 消耗
- 🔍 **目录递归检索** - 意图分析 → 初始定位 → 精细探索 → 递归深入 → 结果聚合
- 🎯 **可视化检索轨迹** - 完整保留检索过程，便于调试
- 💬 **自动会话管理** - 压缩对话、提取长期记忆
- ⚡ **OpenClaw 集成** - 43% 任务完成率提升，91% token 成本降低

## 功能列表

### 📊 Dashboard
- 上下文数据库概览
- 资源数、记忆数、技能数、空间占用统计
- 实时活动日志
- viking:// 协议示例

### 📁 File Explorer
- viking:// 虚拟文件系统树形结构
- resources/、user/、agent/ 三大目录
- 文件预览功能
- 可展开/折叠的目录树

### 📚 Context Layers
- L0/L1/L2 三层上下文可视化
- Token 消耗对比图表
- 分层加载策略展示
- 实时使用率监控

### 🔍 Recursive Retrieval
- 动画展示检索流程
- 意图分析 → 定位 → 探索 → 聚合
- 检索结果展示
- 模拟搜索演示

### 💬 Session Management
- 会话生命周期展示
- 记忆自动提取过程
- 压缩和归档流程
- 记忆类型分类展示

### 🔎 Search
- find 和 grep 两种搜索模式
- 语义搜索支持
- 层级筛选
- 搜索结果展示

### ⚡ Performance
- OpenClaw 集成性能对比
- 详细基准测试表格
- Token 使用趋势图表
- 关键指标卡片

### 🎯 Retrieval Trace
- 检索轨迹树形可视化
- 高亮访问路径
- 终端风格日志输出
- 轨迹回放功能

## 运行方式

### 方式一：直接打开

```bash
# 克隆或下载项目后，直接在浏览器中打开
open index.html
# 或者双击 index.html 文件
```

### 方式二：本地服务器

```bash
# 使用 Python 启动简单 HTTP 服务器
cd demo_base_viking
python3 -m http.server 8080

# 然后访问 http://localhost:8080
```

### 方式三：使用 Docker

```bash
# 使用 docker-compose
docker-compose up -d

# 访问 http://localhost:3000
```

### 方式四：使用 Node.js

```bash
# 安装 serve
npm install -g serve

# 启动服务
serve -p 3000

# 访问 http://localhost:3000
```

## 技术栈

- **HTML5** - 语义化结构
- **CSS3** - 现代样式特性
  - CSS Variables（自定义属性）
  - Flexbox & Grid 布局
  - CSS 动画与过渡
  - 响应式设计
- **JavaScript (ES6+)** - 原生 JS 实现
  - 模块化代码组织
  - 事件驱动架构
  - Canvas API（图表绑定）
- **字体**
  - Inter - UI 字体
  - JetBrains Mono - 代码字体

## 项目结构

```
demo_base_viking/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── app.js          # 主逻辑
├── assets/             # 资源文件（可选）
├── README.md           # 说明文档
└── docker-compose.yml  # Docker 配置
```

## 设计风格

- **主题**：暗色主题，科技感
- **主色调**：
  - 深空黑背景：`#0d1117`
  - 橙色/琥珀色强调：`#f97316`
  - 蓝色辅助：`#3b82f6`
- **布局**：侧边栏导航 + 主内容区
- **动画**：平滑过渡效果
- **终端风格**：代码/日志展示区域

## 配置说明

### 自定义主题颜色

在 `css/style.css` 中修改 CSS 变量：

```css
:root {
    --bg-primary: #0d1117;
    --bg-secondary: #161b22;
    --accent-orange: #f97316;
    --accent-blue: #3b82f6;
    /* ... 更多变量 */
}
```

### 添加模拟数据

在 `js/app.js` 中可以修改模拟数据：

```javascript
// 修改搜索结果
const mockResults = [
    {
        path: 'viking://your/custom/path',
        snippet: 'Your custom content',
        score: 0.95
    }
];

// 修改文件预览
const previews = {
    'viking://your-path': {
        type: 'file',
        content: 'Your content here'
    }
};
```

### Docker 配置

`docker-compose.yml` 默认配置：

```yaml
version: '3.8'
services:
  openviking-demo:
    image: nginx:alpine
    ports:
      - "3000:80"
    volumes:
      - ./:/usr/share/nginx/html
```

## 性能优化建议

1. **图片优化**：如有图片资源，使用 WebP 格式
2. **字体加载**：已使用 `font-display: swap` 优化
3. **CSS 优化**：使用 CSS Variables 减少重复
4. **JS 优化**：事件委托、防抖节流

## 浏览器支持

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 相关链接

- [OpenViking GitHub](https://github.com/volcengine/openviking)
- [火山引擎](https://www.volcengine.com/)
- [OpenClaw](https://github.com/openclaw)

## License

MIT License

---

<p align="center">
  Built with ❤️ for OpenViking
</p>
