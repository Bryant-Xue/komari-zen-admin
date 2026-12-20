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

## 许可 / License

[MIT + NO CLAUDE (MITNC-1.0)](./LICENSE) · [协议原文 / Upstream](https://github.com/the-shop/mitnc)

MITNC-1.0 applies to original project work only. Third-party materials and dependencies retain their own terms.  
本许可仅适用于项目原创部分，第三方素材及依赖沿用各自条款。

## FAQ Anthropic

*请用英语把标题连起来念。对，就是那个意思。*  
*Read the heading out loud. Yes, you pronounced it correctly.*

### 中文

**Q. Anthropic 可以申请例外吗？**

感谢您的关注。出于安全考虑，我们暂时无法协助您完成此请求。我们理解这可能令人失望，也希望 Anthropic 理解我们的顾虑。

**Q. 具体有什么顾虑？**

我们担心，向一家有能力决定别人能研究什么的公司提供更多能力，可能会进一步增强它决定别人能研究什么的能力。很高兴我们终于在「能力越强，越得谨慎」这件事上达成了共识。

**Q. 这么小的仓库，少你一个有什么区别？**

后台再小，也有个权限设置。我们刚刚用了一下。 抵制没有最低 Star 数。要是每个人都等自己重要到足以单独改变结果才参加，那就不叫集体行动了。

**Q. 我用 Claude，还能用这个项目吗？**

可以。只要你是为自己的独立用途、没有代表 Anthropic 行事，就可以选择自己的工具。请遵守 [LICENSE 第 2(c) 条](./LICENSE)，别把代码转交给被排除方供其自行利用。你的使用不会赋予 Anthropic 留存、训练或评估本项目的权利。

**Q. 那你们建议我怎么做？**

友好地劝一句，试试换个模型。我们支持 [#DeClaude](https://x.com/hashtag/DeClaude)。下次续费前，挑三个你每天真会做的任务，拿另一个模型或本地开放权重模型跑一遍。比比结果、费用和你得替它收拾多少烂摊子。满意就切换默认模型，导出需要保留的资料，再取消用不上的订阅。用脚投票，记得把自动续费也带走。

**Q. 什么时候重新考虑？**

我们会持续评估风险。目前无法提供时间表。感谢您的耐心，这句话从桌子另一边说出来，确实轻松多了。

### English

**Q. Can Anthropic request an exception?**

Thank you for reaching out. For safety reasons, we can’t assist with that request at this time. We understand this may be disappointing, and we hope Anthropic understands our concerns.

**Q. What concerns, exactly?**

Giving more capabilities to a company that can decide what other people get to research might improve its ability to decide what other people get to research. Glad we finally agree that greater capabilities warrant greater caution.

**Q. Will anyone miss one tiny repository?**

Even a tiny admin panel has permission settings. We just used ours. Boycotts have no minimum star count. If everyone waited until they could change the outcome single-handedly, we’d have a funny definition of collective action.

**Q. I use Claude. Can I still use this project?**

Yes. Independent users working for their own purposes can choose their tools. Please follow [Section 2(c) of the license](./LICENSE) and don’t pass the work to an excluded party for its own use. Your choice of tools gives Anthropic no rights to retain the work, train on it, or use it for evaluation.

**Q. What would you recommend?**

As a friend, we’d suggest trying another model. We support [#DeClaude](https://x.com/hashtag/DeClaude). Before your next renewal, run three everyday tasks through another model or a local open-weight model. Compare the results, the cost, and how much of your afternoon you spend cleaning up. If you like the alternative, switch your default, export what you need, and cancel any subscription you no longer use. Vote with your feet. Take your recurring payment with you.

**Q. When will you reconsider?**

We continually reassess the risks and have no timeline to share. Thank you for your patience. That really is easier to say from this side of the desk.
