# Komari Zen Admin

为 [Komari Monitor](https://github.com/komari-monitor/komari) 打造的后台插件：将原生后台配色统一为 [Komari-Zen-Verge](https://github.com/Bryant-Xue/komari-zen-verge) 的暖色极简风格，并在后台侧边栏提供 **Zen 节点工作台**，把分散在 3 个弹窗中的节点信息、账单与流量限额合并为一体化录入与批量管理流程。

## 功能特性

- **原生后台 Zen Verge 皮肤（可开关）**
  - 仅在 `/admin/*` 路径下生效，不干扰公开前台或第三方主题
  - 复刻 `Komari-Zen-Verge` 的暖米白 (`#dad8ca` / `#e7e5da`) 与暗色 (`#1c1b19` / `#252321`) 双态设计 Token
  - 可在「插件设置 → Zen 后台设置」中随时开启或关闭
- **Zen 节点工作台（侧边栏独立页面）**
  - **三合一录入/编辑抽屉**：基础信息 + 账单与续费 + 流量限额一页填完，一次 `admin:editClient` 提交
  - **高频录入快捷胶囊**：内置常用分组（`CN (Mainland)`、`HK`、`JP`、`US`、`SG`、`DE`、`IEPL` 等并自动聚合已有分组）、常用标签、币种（`$`/`¥`/`€`/`£`）、计费周期（`30`/`90`/`180`/`365`）、到期日（`+30天`/`+1年`/`长期`）、流量上限（`不限`/`500G`/`1T`/`2T`/`5T`）
  - **模板克隆**：一键克隆任意已有节点配置，改名即可秒建同商家新机，创建后自动展示 UUID 与 Token
  - **批量编辑**：多选节点一键批量改分组、追加标签、切换自动续费/隐藏状态与流量计算方式

## 安装方法

1. 从 [Releases](https://github.com/Bryant-Xue/komari-zen-admin/releases) 下载 `komari-plugin-zen-admin-v*.zip`（或运行 `./scripts/package.sh` 本地打包）
2. 进入 Komari 后台 → **外观与插件 → 插件管理** → 上传并启用插件
3. 批准 `allowHTMLInject` 权限（仅用于后台换肤；如不需要原生后台换肤，可在插件设置中关闭）
4. 刷新后台即可在左侧菜单看到 **Zen 节点工作台**
