<div align="center">

<p>
  <img src="ui/assets/brand/KYM-7.png" height="82" alt="踢你妈 KICK YO MAMA" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="ui/assets/brand/BYM-7.png" height="74" alt="赌你妈 BET YO MAMA" />
</p>

# 踢你妈 KYM × 赌你妈 BYM

**沉浸式夜场绿茵足球数据中心 · 实时盘口量化分析 · DeepSeek AI 研报桌面端**

<p>
  <img src="https://img.shields.io/badge/Tauri-v2-24C8DB?style=for-the-badge&logo=tauri&logoColor=white" alt="Tauri v2" />
  <img src="https://img.shields.io/badge/Rust-Native%20Backend-000000?style=for-the-badge&logo=rust&logoColor=white" alt="Rust" />
  <img src="https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Windows x64" />
  <img src="https://img.shields.io/badge/AI-DeepSeek%20V3%20%2F%20R1-6D28D9?style=for-the-badge" alt="DeepSeek AI" />
  <img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License" />
</p>

> 基于 **Tauri v2 + Rust + WebView2** 构建的单文件原生 Windows 桌面应用。  
> 默认以广播级绿茵视觉打开 **「踢你妈 KYM」足球数据中心**（五大联赛赛程、当家球星立绘对决、球员六维档案、俱乐部荣誉阵容、足一把小游戏），点击右上角 **「赌你妈 ↗」** 触发全屏主色调动效转场，进入 **「赌你妈 PRO」实盘多球种量化分析与 DeepSeek AI 研报工作台**。

</div>

---

## 📸 实机界面预览

### 1. 「踢你妈 × 赌你妈」双阵营启动开屏 & 全屏主色调转场
启动软件自动播放双阵营斜切对开动画，背景融入 **16 支欧洲豪门队徽斜向滚动墙** 与战术球场标线；在「踢你妈」与「赌你妈」之间切换时，全屏铺满对应模块主色调（薄荷荧光绿 `#66f4ad` / 炽烈红 `#ff3b2e`）播放专属矢量角色转场动画，随时可点击或按 `Esc` 跳过。

<p align="center">
  <img src="docs/screenshots/01-launch-intro.jpg" width="49%" alt="双阵营开屏动画" />
  <img src="docs/screenshots/07-transition-red.jpg" width="49%" alt="赌你妈全屏红幕转场" />
</p>

### 2. 比赛中心：224px 摇曳队徽 × 定制艺术字 VS × 外翼当家球星半身照
中间分立两队 224px 动态风中摇曳队徽与立体电光艺术字 `VS`，左右看台外翼实时识别并渲染两队当家球星 500×500 高清透明半身照（支持一键切换「侧翼球星 / 侧翼队徽」）；底部赛程栏支持 **滚轮切日**、重点豪门/当日全部切换、分级联赛筛选与开赛提醒。

<p align="center">
  <img src="docs/screenshots/02-match-center.jpg" width="98%" alt="比赛中心焦点对阵" />
</p>

### 3. 本周赛程 & 五大联赛全景积分榜
左侧沉浸式焦点对阵/榜首球队展示 + 常用豪门联赛快捷切换，右侧清晰分组呈现全周赛程、欧冠/欧联/降级区色标积分榜、射手榜、球队数据与联赛资讯。

<p align="center">
  <img src="docs/screenshots/03-schedule.jpg" width="49%" alt="本周赛程" />
  <img src="docs/screenshots/04-standings.jpg" width="49%" alt="五大联赛积分榜" />
</p>

### 4. 俱乐部档案 & 球员全景档案
- **俱乐部档案**：一线队总身价、历史冠军总数与历史荣誉陈列室、按位置/身价/进球排序的高颜值球探卡、历任主帅与俱乐部资讯。
- **球员全景档案**：高清透明半身立绘 + **双层 3D 浮雕金属球衣号** + 总评与德转身价 + 六维能力雷达图（支持双球员同屏对比）+ 关键属性流光条 + 生涯赛季统计。

<p align="center">
  <img src="docs/screenshots/05-club-detail.jpg" width="49%" alt="曼城俱乐部档案" />
  <img src="docs/screenshots/06-player-profile.jpg" width="49%" alt="哈兰德球员全景档案" />
</p>

### 5. 「赌你妈 PRO」实盘盘口量化分析 & DeepSeek AI 研报
- 覆盖 **11 大体育项目**（足球、篮球、网球、电子足球、电子篮球、乒乓球、冰球、棒球、排球、斯诺克、美式足球）与 **滚球 / 今日未开 / 早盘** 全量盘口，支持一键隐藏电子足球。
- 内置 **泊松进球分布模型**、**欧亚理论盘口转换**、**去水隐含概率条**、**实时赔率阶梯走势图**、**100+ 全玩法深度盘口**、**M 串 N 智能打串计算器**，以及 **DeepSeek V3 / R1（兼容 OpenAI 协议）AI 盘口研报与懂球帝基本面自动联动**。

<p align="center">
  <img src="docs/screenshots/08-betting-pro.jpg" width="98%" alt="赌你妈 PRO 实盘分析工作台" />
</p>

---

## ✨ 核心特性一览

| 模块 | 亮点功能 |
| --- | --- |
| **比赛中心** | 224px GPU 物理切片摇曳队徽、手工矢量立体电光 `VS`、自动识别两队当家球星半身照（本地硬盘持久化缓存）、鼠标滚轮切日、重点豪门过滤、开赛前 5 分钟桌面弹窗提醒 |
| **赛程与积分榜** | 懂球帝全量实时数据接入，支持英超/西甲/意甲/德甲/法甲/欧冠/欧联/中超/国家队分级高亮筛选、联赛官方高对比度队徽、完赛数据统计/事件轴/战术阵型图与未开赛上场首发前瞻 |
| **球队与球员** | 俱乐部总身价/历史奖杯陈列室/队史射手王出场王、球探卡多维排序检索、球员 500×500 高清半身照、3D 浮雕球衣号、六维雷达图 & 双球员同屏能力对比 |
| **娱乐扩展** | 原生子窗口内嵌「**足一把**」每日猜球员小游戏，切换模块自动保活不丢失进度 |
| **赌你妈 PRO** | 开云多球种滚球/今日/早盘实盘解析、Protobuf/Gzip 极速解码、100+ 全玩法深度盘口、泊松 + 欧亚转换量化模型、智能打串（M 串 N 组合展开）、DeepSeek AI 流式/结构化研报 |
| **品牌动效引擎** | 自研零依赖 `SevenMotion` SVG 动画引擎：双阵营启动开屏、16 支欧洲豪门背景滚动墙、模块主色调全屏斜切转场、全站 60fps GPU 动效与 `prefers-reduced-motion` 无障碍适配 |

---

## 📦 快速安装（推荐）

v0.2.1 默认只显示足球中心。点击右上角齿轮，在设置中开启「赌你妈模块」即可显示查盘入口和双品牌开场。设置保存在本机。主队赛历支持在同一窗口查看多支球队的比赛。

前往本仓库的 **[Releases](https://github.com/AbstractLife6657/KickYoMama/releases/latest)** 页面下载最新 Windows 安装包：

1. 下载 `KYM-Setup-v0.2.1-x64.exe`（约 **34.7 MiB**，单文件独立安装包）
2. 双击运行中文安装向导，可选择「仅为当前用户安装（免管理员权限）」或「为所有用户安装」
3. 支持自动创建桌面快捷方式、开始菜单项、开机自启（可选）及完整卸载

> **运行环境要求**：Windows 10 / Windows 11（64 位），系统需具备 Microsoft Edge WebView2 运行时（Windows 11 与新版 Windows 10 已预装，安装包亦会自动检测提示）。

---

## 🛠️ 从源码编译

### 环境准备
- [Rust 工具链](https://rustup.rs/)（`stable-x86_64-pc-windows-msvc`）
- Windows 10/11 SDK 与 MSVC Build Tools
- （可选）如需生成 Windows `.exe` 安装包，请安装 [Inno Setup 6](https://jrsoftware.org/isinfo.php)

### 编译命令（PowerShell）

```powershell
# 1. 克隆仓库
git clone https://github.com/AbstractLife6657/KickYoMama.git
cd KickYoMama

# 2. 运行后端单元测试
cargo test --target x86_64-pc-windows-msvc

# 3. 编译 Release 单文件可执行程序
cargo build --release --target x86_64-pc-windows-msvc

# 输出位置：target\x86_64-pc-windows-msvc\release\football-studio.exe
```

### 打包 Windows 安装程序

```powershell
# 使用 Inno Setup 6 编译安装向导（输出至 release-installer\）
ISCC.exe installer\FootballStudio.iss
```

---

## ⌨️ 常用快捷键与隐藏彩蛋

- `Ctrl + K`：全局快速搜索球队、球员、新闻或盘口
- `←` / `→`：比赛中心切换上一场 / 下一场焦点对阵
- `鼠标滚轮`（悬停在「今日赛程」日期条上）：丝滑切换比赛日
- `Alt + ←` / `鼠标侧键返回` / `Esc`：返回上一级详情页或跳过转场动画
- **双击左上角「踢你妈」Logo**：随时重播「踢你妈 × 赌你妈」双阵营开屏动画
- **单击实盘页左上角「赌你妈」Logo**：预览绿→红双幕斜切完整转场动画

---

## 📁 目录结构

```text
.
├── Cargo.toml                 # Rust / Tauri v2 项目依赖配置
├── tauri.conf.json            # Tauri 窗口与资源打包配置
├── build.rs                   # 构建脚本与静态资源变更监听
├── src/
│   └── main.rs                # Rust 后端（懂球帝数据代理、球队当家球星与高清立绘缓存、实盘接口与 DeepSeek 转发）
├── ui/
│   ├── index.html             # 主界面与实盘模块 DOM 骨架
│   ├── styles.css             # 绿茵沉浸式样式、艺术字 VS、3D 球衣号与全站 60fps 动效
│   ├── hub.js                 # 足球数据中心（比赛中心、赛程、积分榜、详情页、球队/球员档案）
│   ├── betting.js             # 「赌你妈 PRO」实盘多球种分析、量化模型、智能打串与 AI 研报
│   ├── seven-motion.js        # 全屏主色调 SVG 动画与双阵营开屏转场引擎
│   ├── fonts/                 # 内嵌得意黑 SmileySans + BarlowCondensed + ChakraPetch 字体
│   ├── leagues/               # 五大联赛与欧战官方联赛徽标
│   └── assets/
│       ├── brand/             # 踢你妈 KYM / 赌你妈 BYM 品牌 Logo 与图标
│       └── clubs/             # 16 支欧洲豪门高清队徽（用于转场动态背景墙）
├── icons/
│   └── icon.ico               # Windows 多分辨率应用图标
├── installer/
│   ├── FootballStudio.iss     # Inno Setup 6 全中文安装向导打包脚本
│   ├── wizard-side.bmp        # 安装向导左侧定制品牌横幅
│   └── wizard-small.bmp       # 安装向导顶栏小图标
└── docs/
    └── screenshots/           # README 实机高清截图
```

---

## ⚠️ 免责声明

- 本项目仅供个人技术学习、足球赛事数据可视化与桌面端 UI/动效架构研究之用。
- 软件内「赌你妈 PRO」及 AI 研报模块仅做公开盘口数学特征、赔率隐含概率与统计模型演示，**不构成任何投注建议**；请遵守所在地区法律法规，理性看球。
- 所有第三方赛事数据、球队队徽与球员肖像版权归原权利方所有。
