# 🧠 AI Memory System Demo

一个整合了 OpenViking 和 MemPalace 两个 AI 记忆系统的 Web Demo。

## 选择记忆库

访问 `index.html` 选择你想要体验的记忆系统：

- **[OpenViking Demo](./openviking.html)** ⚔️ — 火山引擎开源的 AI Agent 上下文数据库
- **[MemPalace Demo](./mempalace.html)** 🏛️ — 轻量级个人 AI 记忆系统

## 特性对比

| 特性 | OpenViking | MemPalace |
|------|-------------|-----------|
| 类型 | 上下文数据库 | 个人记忆系统 |
| 存储 | 文件系统范式 + 向量 | ChromaDB 向量 |
| 层级 | L0/L1/L2 三层 | L0-L3 四层 |
| 压缩 | 自动摘要 | AAAK Dialect |
| API | 需要 VLM/Embedding | 无需 API |
| 适用 | Agent 上下文管理 | 个人知识管理 |

## 运行方式

直接在浏览器中打开 `index.html` 即可体验：

```bash
# macOS
open index.html

# 或者使用 Python 本地服务器
python3 -m http.server 8080
# 然后访问 http://localhost:8080
```

## 技术栈

- 纯前端 HTML/CSS/JS
- 模拟数据展示核心功能
- 响应式设计，暗色主题

## License

MIT
