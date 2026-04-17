# MotionRef - AI 友好的动效参考平台

> 浏览、选择动效，用标准化名称与 AI 精确沟通，告别"那个有个弹跳效果的动画"。

MotionRef 是一个可视化动效参考平台，旨在消除人类与 AI 在描述动画效果时的沟通鸿沟。浏览效果、复制标准化名称，让 AI 精确实现你想要的动效。

## ✨ 特性

- **92 个动效**覆盖 6 大分类：转场、反馈、加载、微交互、滚动、视觉特效
- **AI 友好的命名规范**：`[场景]_[动作]_[方向]_[缓动]_[载体]`（如 `transition_slide_left_ease_out_page`）
- **实时预览**：每个动效都有可交互的循环预览
- **一键复制**：复制 AI 友好名称和参考代码
- **骨架屏加载**：动效加载时展示 shimmer 骨架屏
- **响应式设计**：同时适配手机和 PC
- **静态导出**：可部署到任意静态托管平台

## 🛠 技术栈

- [Next.js 16](https://nextjs.org/) — App Router + 静态导出
- [TypeScript](https://www.typescriptlang.org/) — 类型安全
- [Tailwind CSS 4](https://tailwindcss.com/) — 原子化样式
- [Framer Motion](https://www.framer.com/motion/) — 动画引擎

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本（静态导出）
npm run build

# 本地预览构建产物
npx serve out
```

## 📁 项目结构

```
motion-ref/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # 根布局
│   │   ├── page.tsx              # 主页面（首页 + 详情弹窗）
│   │   └── globals.css           # 全局样式
│   ├── components/
│   │   └── AnimationPreview.tsx   # 92 个动效预览组件
│   └── data/
│       └── animations.ts         # 动效定义 & 参考代码
├── public/                       # 静态资源
├── next.config.ts                # 静态导出配置
└── package.json
```

## 💡 使用方法

1. **浏览**动效画廊，找到你想要的效果
2. **选择**符合需求的动效
3. **复制**AI 友好名称（如 `feedback_confetti_center_ease_out_button`）
4. **告诉 AI**："我想要这个效果：`feedback_confetti_center_ease_out_button`，请帮我实现"
5. AI 根据名称找到参考代码，精确实现

## 📊 动效分类

| 分类 | 数量 | 说明 | 代表效果 |
|------|------|------|---------|
| 🔄 转场 | 17 | 页面/卡片切换动画 | 淡入、滑入、翻转、模糊、百叶窗、故障风 |
| 👆 反馈 | 16 | 用户交互反馈动画 | 弹跳、抖动、发光、纸屑、心跳、果冻 |
| ⏳ 加载 | 15 | 加载指示器动画 | 旋转、脉冲、波浪、DNA 双螺旋、原子轨道 |
| ✨ 微交互 | 16 | 小型 UI 动画 | 悬停、拖拽、开关、进度环、数字翻牌 |
| 📜 滚动 | 14 | 滚动触发动画 | 淡入、视差、遮罩、弹跳、3D 翻转 |
| 🎨 视觉特效 | 14 | 装饰性视觉效果 | 粒子、形状变形、极光、烟花、气泡 |

## 🌐 部署

项目使用 `output: "export"` 进行静态站点生成，可部署到任意静态托管平台：

**Vercel：**
```bash
npx vercel
```

**GitHub Pages：**
```bash
npm run build
# 将 out/ 目录部署到 GitHub Pages
```

**Netlify：**
```bash
npm run build
# 设置发布目录为 out
```

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE)
