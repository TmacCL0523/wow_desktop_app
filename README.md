# TauriVueScaffold

基于 **Vue 3 + Tauri + Rust** 的桌面应用脚手架，采用 MVC 架构模式，支持 localStorage 本地存储，具有现代化的拟物化风格 UI。

## 🚀 技术栈

- **前端框架**: Vue 3 + TypeScript
- **构建工具**: Vite 5
- **状态管理**: Pinia
- **路由**: Vue Router
- **桌面框架**: Tauri 2
- **后端**: Rust
- **样式**: CSS3 + 拟物化设计

## ✨ 功能特性

- 🎨 **拟物化设计风格** - 真实质感、立体层次、拟真交互
- 🎭 **主题切换** - 支持浅色、深色、跟随系统三种主题模式
- 💾 **本地存储** - 基于 localStorage 的数据持久化管理
- 📱 **响应式布局** - 适配不同屏幕尺寸
- ⚡ **流畅动画** - 平滑的过渡效果和微动画
- 🛠️ **MVC 架构** - 清晰的代码组织结构

## 📁 项目结构

```
src/
├── assets/          # 静态资源
│   └── styles/      # 全局样式和主题变量
├── components/      # 公共组件
│   └── Layout.vue   # 布局组件
├── views/           # 页面视图
│   ├── home/        # 首页
│   └── settings/    # 设置页面
├── stores/          # Pinia 状态管理
│   ├── app.ts       # 应用状态
│   └── storage.ts   # 存储状态
├── services/        # API 服务层
├── utils/           # 工具函数
├── types/           # TypeScript 类型定义
├── router/          # 路由配置
└── App.vue          # 根组件
```

## 🛠️ 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run tauri dev

# 构建生产版本
npm run tauri build

# 仅构建前端
npm run build

# 类型检查
npm run typecheck
```

## 📦 安装

### 前置要求

- Node.js >= 20
- Rust >= 1.70
- Tauri CLI >= 2.0

### 安装步骤

```bash
# 克隆项目
git clone https://github.com/TmacCL0523/TauriVueScaffold.git

# 进入目录
cd TauriVueScaffold

# 安装依赖
npm install

# 启动开发模式
npm run tauri dev
```

## 🎯 使用说明

1. **首页** - 展示应用概览和快速操作入口
2. **设置** - 管理主题、存储等应用配置
3. **本地存储** - 通过 localStorage 存储和管理数据

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！