# 电子礼簿（礼薄）在线版

一款**纯前端、零后端、数据不上传**的现场礼金记账工具，适用于婚礼、白事、寿宴、乔迁、生日等红白喜事场景。纯静态文件即可运行，打开浏览器就能记账；支持访客副屏投屏、自动中文大写、语音播报、PDF / Excel 导出与加密备份。

**在线访问**：https://libu.96906.com/ ｜ **源码仓库**：https://github.com/fengjun8/libu.96906.com

> 本项目基于开源项目 [gift-book](https://github.com/jingguanzhang/gift-book)（作者：jingguanzhang，协议：CC BY-SA 4.0）修改而成，衍生内容同样遵循 CC BY-SA 4.0 协议开放。原项目另有商用相关声明，商用前请先确认原项目授权。

---

## 页面入口

| 路径 | 说明 |
| --- | --- |
| [首页](https://libu.96906.com/) | 营销落地页，介绍功能、场景、礼簿/礼薄写法、封面与常见问题 |
| [在线记账](https://libu.96906.com/app/) | 电子礼簿工作台（已设置 `noindex`，仅承担记账工具） |
| [访客副屏](https://libu.96906.com/guest-screen.html) | 访客副屏页面，由主屏打开并实时同步 |
| [关于本站](https://libu.96906.com/about/) | 关于页：开源声明、隐私说明与使用建议 |

本地启动后默认访问：`http://127.0.0.1:8000/`，工作台地址为 `http://127.0.0.1:8000/app/`。

---

## 界面截图

### 首页落地页

![首页落地页](docs/screenshots/home.png "电子礼簿（礼薄）在线版首页截图")

### 记账工作台

![记账工作台](docs/screenshots/app.png "电子礼簿记账工作台截图")

### PDF 封面模板选择

![PDF 封面模板选择](docs/screenshots/templates.png "PDF 封面模板选择界面截图")

---

## 内置 PDF 封面与封底

导出 PDF 时可选 6 套喜庆主题模板与 1 套白事主题模板：

- **喜庆主题**：经典礼簿（原版）、结婚礼簿、百年好合、乔迁之喜、寿宴、生日快乐
- **白事主题**：庄重白事
- 新增「福喜常伴」通用封底；自带标题的模板会自动取消叠加封面标题，避免文字冲突
- 支持在「设置事项 → 礼簿样式设置 → PDF 封面模板」中切换，也支持上传自定义封面 / 封底图

![内置 PDF 封面与封底](docs/screenshots/covers.jpg "内置 PDF 封面与福喜常伴封底")

---

## 核心功能

### 现场记账

- **秒级录入**：姓名、金额、收款方式（现金 / 微信 / 支付宝 / 其他）与备注，键盘回车即可记账
- **金额精确**：全链路使用整数「分」运算，避免浮点数误差
- **自动中文大写**：输入数字自动生成「壹仟元整」等规范大写
- **防重提醒**：实时检测重名、重复金额，提交前二次确认
- **语音播报**：基于浏览器 TTS 朗读「张三 贺礼 一千元整」，音色下拉框用中文标注语种、方言与性别，可设置最低播报金额
- **备注与礼品**：支持礼品、关系、电话、地址等预设标签与自定义备注

### 访客副屏

- 主屏一键开启副屏，可拖到外接显示器或电视上投屏
- 通过同源 `BroadcastChannel` / `postMessage` 实时同步当前页数据
- 隐私模式：只展示最新一笔全名，历史记录自动打码
- 支持上传微信 / 支付宝收款码、切换左右布局、自定义富文本提示语

### 主题与样式

- 内置「喜庆红」与「肃穆灰」两套主题，红事白事各有合适界面
- 支持自定义每页列数、字体、字号、配色、封面与背景纹理
- 支持调用本机已安装字体进行自定义（Chrome / Edge 的 Local Font Access API）

### PDF 与 Excel 导出

- **统一 PDF-LIB 引擎**：纯客户端生成，PC 与移动端效果一致
- **默认全楷体**：内置 AR PL UKai CN 子集，姓名、礼金标签、大写金额、备注小字、页脚、汇总页与封面标题默认全部使用楷体，导出时完整内嵌，不依赖本机字体；缺失生僻字时回退到内置 Noto Sans
- **封面模板**：6 套喜庆模板 + 1 套白事模板 + 自定义封面/封底
- **自动分卷**：数据超过 1008 条自动分批生成，避免浏览器卡顿
- **Excel 报表**：标准 `.xlsx`，含完整修改日志；有礼品备注时自动附带「礼品清单」工作表
- **备份文件**：支持明文 JSON 与 AES 加密 `.bin`（EGLB v1），支持跨设备、跨管理密码导入并自动重加密

### 数据安全与审计

- 礼金明细使用 **AES-256** 加密后存入浏览器 IndexedDB，管理密码经 **SHA-256** 哈希保护
- 每次修改都有时间轴记录；删除为「作废」软删除，可追溯
- 无账号体系、无后端接口，礼金数据只存在当前浏览器本地；页面仅接入百度统计用于匿名访问统计，不含广告脚本

---

## 快速开始

本项目由纯静态文件组成，**无需安装 Node 依赖或执行构建**。由于使用原生 ES Modules 与同源通信，**不支持通过 `file://` 直接双击打开**，请使用本地 HTTP 服务。

### 本地启动

- **Windows**：双击 `start-windows.bat`（或运行 `.\start-windows.ps1`）
- **macOS**：双击 `start-mac.command`
- **Linux / WSL**：运行 `./start-linux.sh`
- 也可以自行运行：`python -m http.server 8000 --bind 127.0.0.1`

启动后访问 `http://127.0.0.1:8000/`（落地页）；记账入口为 `http://127.0.0.1:8000/app/`。

> 浏览器数据按「协议 + 域名 + 端口」隔离，建议固定使用默认端口 `8000`，不要随意更换域名或端口；如果曾使用 `localhost:8000` 保存数据，请继续访问相同来源或通过 `.bin` 备份迁移。

### 使用流程

1. **新建事项**：填写事项名称与起止时间，设置管理密码（请牢记，丢失无法找回）
2. **录入礼金**：输入姓名、金额、收款方式与备注，确认后即记；需要投屏时开启访客副屏
3. **导出归档**：活动结束后立即导出 PDF / Excel 或加密备份文件，保存到电脑、云盘或微信收藏

### 运行测试

需要 Node.js 20/22+，使用内置测试运行器，无需安装 `node_modules`：

```bash
node --test tests/*.test.js
```

---

## Cloudflare Pages 部署

1. 连接 Git 仓库，框架预设选择「无 / None」，构建命令留空，输出目录填 `/`
2. 项目自带 `_headers` 与 `_redirects`，仅在 Cloudflare Pages 生效：
   - 静态资源长缓存、样式短缓存与安全响应头
   - `/app` 自动跳转 `/app/`
   - `/app/*` 与 `/guest-screen.html` 返回 `X-Robots-Tag: noindex`
3. 域名确定后，把落地页的 canonical 与 `og:image` 改成绝对地址，并将 `robots.txt` 补充正式域名的 `sitemap.xml`
4. 保持 `www`、裸域统一跳转到同一个入口，避免用户数据因来源不同而「看不见」

---

## 项目结构

```text
gift-book/
├── index.html                  # 落地页（SEO 入口，/）
├── about/index.html            # 关于页：开源声明与隐私说明（/about/）
├── app/index.html              # 电子礼簿工作台入口（/app/，noindex）
├── guest-screen.html           # 访客副屏入口（noindex）
├── robots.txt                  # 抓取规则
├── sitemap.xml                 # 站点地图（含 lastmod）
├── llms.txt                    # 面向 AI/LLM 的站点说明
├── favicon.svg / favicon.ico   # 站点图标
├── _headers / _redirects       # Cloudflare Pages 响应头与重定向
├── styles/
│   ├── landing.css             # 落地页与关于页样式
│   ├── tokens.css              # 主题变量
│   ├── base.css                # 共享基础样式
│   └── ...                     # 主题、礼簿栅格、弹窗等样式
├── assets/
│   ├── og-cover.jpg            # 1200x630 社交分享图
│   ├── apple-touch-icon.png    # iOS 桌面图标
│   ├── cover-front-*.jpg       # 各 PDF 模板封面
│   ├── cover-back-*.jpg        # 封底
│   ├── template-thumb-*.jpg    # 模板缩略图
│   ├── ARPLUKaiCN-Regular-Subset.ttf  # 内置楷体（AR PL UKai CN 子集）
│   ├── NotoSansSC-Medium-Subset.ttf   # 缺字兜底字体
│   └── ARPHICPL.TXT            # 楷体字库许可文件
├── docs/screenshots/           # README 使用的截图与封面拼图
├── vendor/                     # 离线第三方依赖（Tailwind、XLSX、CryptoJS、Grid.js、PDF-Lib、Fontkit、Pell、RemixIcon）
├── src/
│   ├── config/                 # 常量、主题、PDF 模板、收款类型、备注字段
│   ├── shared/                 # 金额分/大写、日期、脱敏、转义清洗、下载等纯工具
│   ├── core/                   # EventBus、Store、Registry
│   ├── domain/                 # 事项、礼金、审计、分页、统计、样式、EGLB 备份
│   ├── infra/                  # IndexedDB、CacheStorage、加密、TTS、本地字体、跨窗口通信
│   ├── services/               # 鉴权、事项、礼金、样式、语音、副屏同步、导出（PDF/Excel/备份）
│   ├── ui/                     # 弹窗、Toast、礼簿格子、备注表单、主题应用、全屏、音色选择器
│   ├── features/               # 初始化、顶部工具栏、录入、礼簿、详情、搜索、统计、设置、导出
│   └── pages/                  # main.js、guest.js、guestSettingsModal.js
├── tests/                      # Node 内置测试运行器编写的单元测试
├── start-windows.bat / .ps1    # Windows 一键启动
├── start-mac.command           # macOS 一键启动
└── start-linux.sh              # Linux / WSL 一键启动
```

---

## 技术栈

- **Core**：Vanilla JS（原生 ES Modules），零构建、分层架构
- **Style**：Tailwind CSS + 原生 CSS 变量
- **Storage**：IndexedDB、CacheStorage、Web Storage
- **Crypto**：CryptoJS（AES-256 / SHA-256）
- **Export**：SheetJS（Excel）、PDF-Lib + Fontkit（PDF）
- **UI / API**：Grid.js、Pell、RemixIcon、Web Speech API、Local Font Access API
- **Test**：Node.js 内置 `node:test` + `node:assert/strict`

---

## 字体与许可

- 内置楷体子集来源于 **AR PL UKai CN**，遵循 **Arphic Public License**，许可全文见 [assets/ARPHICPL.TXT](assets/ARPHICPL.TXT)；该字体经过 GB2312 常用字与标点符号子集化修改，修改声明已写入字体元数据
- 缺字兜底使用 **Noto Sans SC** 子集；其余第三方依赖的许可信息见 `vendor/` 内对应文件
- 本站代码与内容基于 `gift-book`（作者：jingguanzhang，协议：CC BY-SA 4.0）修改，详见页面 [/about/](about/index.html)

---

## 隐私说明与免责声明

本站不使用账号体系，礼金数据仅保存在您的浏览器本地，不会上传到服务器；页面仅使用百度统计进行匿名访问统计，不包含广告脚本。本工具为现场临时记账用途，不作为长期数据存储载体，数据无价，活动结束后请立即导出备份。

清理浏览器缓存、重装系统、更换浏览器或更换访问域名/端口，都可能导致本地数据丢失或不可见；管理密码丢失后无法找回。开发者不对因使用本工具造成的任何数据丢失承担责任。
