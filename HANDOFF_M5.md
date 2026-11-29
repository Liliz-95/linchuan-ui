# 临川 Android App — M5 第一阶段交互原型交付与移植说明

**交付基线**：对应《临川开发规格书 V1.2》及《M4 交付验收报告（versionCode 10005 / 生活数据库版本 7）》。  
**视觉方向**：现代极简主义 + 轻拟态毛玻璃 + 黑白银灰高对比 + 局部深黑/墨蓝锚点与极少量功能强调色。  
**使用原则**：本原型用于确认视觉、布局与交互动线；所有业务数据均为本地示例数据，待进入第二阶段后在独立分支 `feature/m5-ui` 复用既有 Kotlin / Jetpack Compose / Room v7 接口进行原生移植。

---

## 1. 页面结构与导航层级

```text
应用入口
├── 聊天前台 (ChatView, ?view=chat)
│   ├── 左侧边栏抽屉（保留 M4 验收路径：设置 → 开发者诊断中心）
│   ├── 顶部独立轻量状态条（零侵入槽位，点击直达「此刻」；右侧定位按钮唤起模拟位置抽屉）
│   ├── 对话消息流 + 单条「评价这段经历」触发多选 → 后台独立评价抽屉 (MAIN_REFLECT)
│   └── 底部胶囊输入框
│
└── 虚拟小手机外壳 (PhoneShell，含悬浮毛玻璃三栏底栏：此刻 / 日程 / 空间)
    ├── Tab 1：此刻 (NowTab, ?view=now)
    │   ├── 渐隐氛围核心状态卡（时间弧线、地点、当前活动、近况叙事）
    │   ├── 双列轻拟态状态卡（心境、亲密意愿）+ 可展开主观感受摘记
    │   ├── 今日生活节奏时间线（进行中深黑高亮；未来日程严格隐藏结果）→ 事件详情与事实修正抽屉
    │   └── 「想和你聊」活跃共同事项预览（最多 3 条）→ 跳转共同事项池
    │
    ├── Tab 2：日程 (ScheduleTab, ?view=schedule)
    │   ├── 7 日横向胶囊周历（2026-11-26 至 2026-12-02）
    │   ├── 深黑点阵发光路线锚点卡（上海缓存路线） / 高德未配置降级卡（12月2日北京跨城示例）
    │   ├── 模拟路线详情抽屉
    │   └── 当日时间轴列表 → 事件详情与事实修正抽屉
    │
    └── Tab 3：空间 (SpaceTab, ?view=space)
        ├── 2×2 差异化视觉入口（钱包柱图卡 / 工作深黑锚点卡 / 相册光晕卡 / 文化档案卡）
        ├── 往来与痕迹列表（共同事项池 / 人物关系 / 浏览痕迹与灵感）
        ├── 隔离系统区（生活与连接设置 / 开发者诊断中心）
        └── 9 个二级全屏子页（顶部悬浮返回胶囊，支持浏览器/Android 系统返回栈）：
            ├── 工作与职业项目 (WorkView, ?view=work)
            ├── 个人文化档案 (CultureView, ?view=culture)
            ├── 相册与生活留影 (AlbumView, ?view=album)
            ├── 钱包、购物与日常 (WalletView, ?view=wallet)
            ├── 共同事项池 (JointItemsView, ?view=joint)
            ├── 人物关系 (ContactsView, ?view=contacts)
            ├── 浏览痕迹与灵感 (IdeasBrowseView, ?view=ideas)
            ├── 设置 (SettingsView, ?view=settings)
            └── 开发者诊断中心 (DiagnosticsView, ?view=diagnostics)
```

---

## 2. 核心组件与视觉规范说明（Compose 移植参考）

| 模块 / 文件 | 组件职责 | 核心视觉与交互特征 | Phase 2 Compose 对接要点 |
|---|---|---|---|
| `src/index.css` | 视觉 Token 与材质层 | 主底 `#F2F3F6`、纯白卡 `#FFFFFF`、主墨 `#0E1015`、强调色电光蓝 `#2563EB` / 薄荷绿 `#D6F8E5` / 荧光黄绿 `#DCFB8E` / 珊瑚橙 `#FFE2DD`；弥散阴影与点阵纹理 | 映射至 `LinchuanColorScheme`、`Brush.verticalGradient` 与 `Modifier.shadow` |
| `src/components/ui/Primitives.tsx` | 通用基础组件库 | `SubPageHeader`（悬浮圆返回钮）、`BottomSheet`（带手柄圆角抽屉）、`EmptyState`（轻量玻璃光晕立体球+虚线底框）、`ErrorNotice`、`SkeletonRows`、`ToastBanner` | 对应 `ModalBottomSheet`、公共顶栏与空态/骨架 Composable |
| `src/components/chat/ChatView.tsx` | 聊天前台与无侵入入口 | 顶部独立毛玻璃状态胶囊（关闭静默生活时自动隐藏）；纯黑用户气泡 + 悬浮白卡角色气泡；侧边栏保留「设置 / 开发者诊断中心」；消息多选触发「评价这段经历」 | 状态条作为独立 Composable 挂载于现有华灯聊天 TopAppBar 下方，不侵入消息流与工具管线 |
| `src/components/phone/NowTab.tsx` | 此刻核心页 | 顶部墨蓝→天光→纯白渐隐氛围卡与虚线日弧；双列轻拟态状态卡；深黑高亮进行中时间轴；事件详情与事实修正抽屉 | 只读订阅 `RoleStateFlow`、`TodayEventsFlow`、`ActiveJointItemsFlow` |
| `src/components/phone/ScheduleTab.tsx` | 日程与模拟位置 | 胶囊周历切换；深黑点阵弧线行程卡（含 12/02 北京跨城高德未校验降级卡）；当日事件轴与修正抽屉 | 对接 `LifeEventDao` 按日查询 + `RouteCacheRepository`（GCJ-02 缓存与未配置降级） |
| `src/components/phone/SpaceTab.tsx` | 空间总目录 | 2×2 特色 Bento 入口 + 悬浮行列表 + 底部隔离系统区 | 汇总各模块本地只读计数，打开零模型请求 |
| `src/components/space/WalletView.tsx` | 钱包、购物与日常 | 19,700 万 FY2026 资产大字排版 + 可点击 8 账户渐变柱状图（选中柱电光蓝紫高亮）；胶囊四态切换（资产/流水/订单物流/食材日用） | 对接本地账本（整数分）、订单与离散食材库存表，禁止模型直写余额 |
| `src/components/space/WorkView.tsx` | 工作与职业项目 | 黑白灰高对比基调 + 阶段进度环形图 + 门槛状态微色标（正常推进/待风控门槛）+ 只读待决定邀约 | 映射 `ActivityTrack`（项目阶段与门槛）与 `FollowupOffer` 只读列表 |
| `src/components/space/CultureView.tsx` | 个人文化档案 | 书封/黑胶唱片/游戏/展览编辑式封面卡；仅自然进度类展示进度条；「搁置」标签展示立体光晕空态 | 统一读取 `activity_track`，不强行给音乐/展览加百分比 |
| `src/components/space/AlbumView.tsx` | 相册与生活留影 | 1 张精选主图 + 双列杂志网格；明确区分「地点资料图 / 虚拟生成影像」；底部含「留影执行记录」（展示配额超限跳过与未到期等待） | 替换占位 SVG 为 `AsyncImage`（本地路径/合法缓存），保留双来源标识与溯源弹窗 |
| `src/components/space/JointItemsView.tsx` | 共同事项池 | 全部/待处理/已完成三态胶囊筛选；详情抽屉支持手动覆盖四态标签（待提及/已提及/商讨中/已完成）与进展修正 | 写入时递增 `version` 并记录手动校对时间戳，防旧回调覆盖 |
| `src/components/space/ContactsView.tsx` | 人物关系 | 单色首字头像 + 折叠展开关联事件摘要（陆承安、周叙白、陈砚、程越、父母） | 只读 `contact` / `contact_event`，严禁做微信式聊天室 |
| `src/components/space/IdeasBrowseView.tsx` | 浏览痕迹与灵感 | 区分外部真实搜索与模拟浏览；支持手动刷新短暂骨架态；「近期愿望」自然展示空状态 | 对接 `search_record` 与 `idea` 表 |
| `src/components/space/SettingsView.tsx` | 设置与 M4 诊断中心 | 设置按规格书分四组（连接/运行/模拟规则/高级）；开发者诊断中心严格隔离，包含 `v10005 / DB v7`、一键只读自检与脱敏报告复制 | 复用既有 M4 诊断中心数据接口，仅迁移视觉外壳，不改自检逻辑 |
| `src/App.tsx` | 路由栈与悬浮底栏 | 统一路由栈 + `history.pushState`/`popstate` 系统返回同步；悬浮毛玻璃三栏底栏（纯黑实心选中图标 vs 灰色线性未选中图标） | 对应 Compose `NavHost` 与悬浮胶囊 `NavigationBar` |

---

## 3. 交互入口全览

1. **聊天 → 虚拟小手机**：点击聊天顶栏下方毛玻璃状态条、点击顶栏角色标题、点击右上角小手机圆钮，或从左侧边栏点击「进入虚拟小手机」。
2. **查看模拟位置**：点击聊天状态条最右侧定位图标，或进入「日程」点击深黑点阵路线卡。
3. **手动评价对话经历**：点击聊天页任意未评价消息下方的「评价这段经历」进入多选态，勾选范围后点击顶部黑色操作条确认提交（可选立即评价/排队合并）。
4. **事件事实修正**：在「此刻」或「日程」点击任意事件卡片打开底部抽屉，填写备注并保存。
5. **切换日期与验证地图降级**：在「日程」顶部周历点击 `28`（今日缓存路线）、`30`（工作日通勤路线）、`02`（北京跨城高德未校验降级提示）、`26`（空日程空态）。
6. **钱包柱状图交互**：在「钱包 → 资产」直接点击任意一根柱子切换高亮，下方实时联动展示对应账户占比、余额与规则说明。
7. **共同事项人工校对**：在「空间 → 共同事项池」点击任意事项，在抽屉顶部切换四态标签或修改进展备注。
8. **空状态与加载态核验**：
   - 空状态：`文化档案 → 搁置`、`浏览痕迹与灵感 → 近期愿望`、`日程 → 11月26日`。
   - 加载骨架态：`浏览痕迹与灵感 → 搜索与浏览`点击右上角刷新按钮；`开发者诊断中心`点击「一键只读自检」。
   - 异常/降级态：`日程 → 12月2日`高德异地未校验降级卡；`相册 → 留影执行记录`配额上限跳过记录。
9. **设置与诊断双入口**：聊天左侧边栏直接进入「设置」或「开发者诊断中心」；小手机「空间」底部同样提供独立隔离入口。

---

## 4. 模拟数据与尚未原生实现项标记

为严格遵守项目边界（不以示例数据冒充真机业务数据、不干扰 M4 业务分支修复），以下能力在本 HTML 原型中明确标注为**模拟/演示态**，待第二阶段移植至 Android 原生时接入真实接口：

| 类别 | 当前原型状态 | Android 第二阶段原生接入要求 |
|---|---|---|
| **角色状态、日程与时间线** | 本地内存示例数据（`src/data/demoData.ts`），标注「模拟生活 · 示例数据」 | 接入 Room v7 只读 Flow（`role_state`、`life_event`、`event_outcome`），保持未结束事件结果隐藏 |
| **前台聊天发送与评价提交** | 前端本地追加消息 / 标记已提交并弹出 Toast，**不调用任何外部 LLM** | 复用既有 RikkaHub 聊天发送与 M4 `MAIN_REFLECT` 后台评价接口，不改动提示词与工具注册表 |
| **高德地图与路线图** | 本地模拟 SVG 路线弧线 + 缓存字段演示；12月2日演示未配置降级态 | 接入既有 `MapService` / 高德 Web API 或 MCP 缓存数据与官方地图预览 |
| **相册图片与文化封面** | 轻量本地矢量氛围图与编辑式图形封面（零外部图床依赖、零破图） | 接入 `AlbumAsset` 本地文件路径与合法来源预览，严格保留「地点资料图 / 虚拟生成影像」标签 |
| **钱包 1.97 亿账本与物流** | 静态还原 FY2026 19,700 万元快照及示例流水/订单/库存，刷新页面重置 | 对接 Room v7 `wallet_account`、`ledger`、`virtual_order`、`food_inventory` 只读与事务源 |
| **设置开关与持久化** | 仅在当前浏览器会话内存生效（如关闭「静默生活总开关」可实时隐藏聊天顶部状态条） | 对接 `life_config` 版本化配置仓库，敏感 API Key 继续走加密存储 |
| **开发者诊断中心** | 展示 M4 验收基线（`cn.linchuan.android`、`v10005`、`DB v7`）静态脱敏报告，支持真实剪贴板复制 | 直接复用 M4 已通过初步真机验收的只读自检模块，仅替换 M5 界面样式 |
| **旧版实用功能（家管/闹钟/经期/BLE）** | 不属于本次小手机 M5 UI 视觉重设计范围，未在原型重复构建 | 第二阶段保持原功能入口与权限隔离，不回归、不破坏 |

---

## 5. 预览截图索引

全部截图均以移动端标准尺寸 `393×852 @2x` 在本地独立运行服务中实际渲染采集，保存在 [`screenshots/`](./screenshots/) 目录：

- `screenshots/chat.png` — 聊天前台与零侵入毛玻璃顶部状态条
- `screenshots/now.png` — 小手机「此刻」渐隐氛围状态卡、双列状态卡与今日时间线
- `screenshots/schedule.png` — 小手机「日程」周历、深黑点阵发光路线卡与时间轴
- `screenshots/space.png` — 小手机「空间」2×2 差异化入口与隔离系统区
- `screenshots/wallet.png` — 钱包与日常（19,700 万金融卡与可点击渐变柱图）
- `screenshots/work.png` — 工作与职业项目（黑白灰阶段环形图与待决定邀约）
- `screenshots/culture.png` — 个人文化档案（编辑式封面与进度排版）
- `screenshots/album.png` — 相册与生活留影（杂志式主图+双列卡片与双图源标识）
- `screenshots/joint.png` — 共同事项池（胶囊筛选与状态标识）
- `screenshots/contacts.png` — 人物关系（轻量化关联摘要）
- `screenshots/ideas.png` — 浏览痕迹与灵感收藏
- `screenshots/settings.png` — 设置（连接 / 运行 / 模拟规则 / 高级四组）
- `screenshots/diagnostics.png` — 开发者诊断中心（M4 只读自检与脱敏报告）
- `screenshots/desktop_overview.png` — 桌面端预览全貌（含右侧页面速览与 ZIP 下载入口）
