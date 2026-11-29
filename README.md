# 临川 Android App — M5 第一阶段高保真交互原型

本仓库为「临川」Android 客户端 M5 视觉与交互改版的第一阶段交付产物（独立可运行的 React + TypeScript + Tailwind CSS 移动端高保真原型），用于确认界面视觉语言、页面结构与交互动线，并作为第二阶段 Jetpack Compose 原生移植（独立分支 `feature/m5-ui`）的直接参照。

## 快速运行（独立启动）

环境要求：Node.js 18+（建议 20+）

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发预览（默认端口 3000）
npm run dev

# 3. 生产构建与类型检查
npm run lint
npm run build
```

浏览器访问 `http://localhost:3000`（手机端打开即全屏原生视图；桌面端展示 393×824 移动视口与右侧页面速览）。

### 支持直达指定页面（URL 参数）

- `/?view=chat`（默认）：聊天前台与顶部状态条入口
- `/?view=now`：小手机 · 此刻（氛围核心状态卡与今日时间线）
- `/?view=schedule`：小手机 · 日程（周历、深黑点阵路线卡与时间轴）
- `/?view=space`：小手机 · 空间目录
- `/?view=wallet`：钱包、购物与日常（1.97 亿模拟资产与渐变柱图）
- `/?view=work`：工作与职业项目（黑白灰阶段环形图与待决定邀约）
- `/?view=culture`：个人文化档案（封面卡片与立体空态）
- `/?view=album`：相册与生活留影（杂志排版与双图源标识）
- `/?view=joint`：共同事项池（手动改标签与进展修正）
- `/?view=contacts`：人物关系
- `/?view=ideas`：浏览痕迹与灵感收藏
- `/?view=settings`：设置（连接 / 运行 / 模拟规则 / 高级）
- `/?view=diagnostics`：开发者诊断中心（M4 v10005 / DB v7 隔离核验）

## 交付文档与预览截图

- [`M5_DESIGN_SYSTEM.md`](./M5_DESIGN_SYSTEM.md)：完整 M5 视觉设计规范（颜色、字体、间距、圆角、材质阴影与核心组件规范）。
- [`M5_PAGE_INTERACTION_SPEC.md`](./M5_PAGE_INTERACTION_SPEC.md)：全部 13 个页面布局结构、导航返回机制与交互入口明细。
- [`M5_ANDROID_REQUIREMENTS.md`](./M5_ANDROID_REQUIREMENTS.md)：逐页面业务数据、用户操作与 UI 状态需求清单（明确区分待 Android 源码核实项）。
- [`M5_DEVICE_QA.md`](./M5_DEVICE_QA.md)：Android 真机逐页验收测试步骤、异常降级场景与数据保护红线。
- [`HANDOFF_M5.md`](./HANDOFF_M5.md)：第一阶段交付总览与模拟数据边界说明。
- 全部主要页面真机比例（`393×852 @2x`）预览截图见 [`screenshots/`](./screenshots/) 目录。
