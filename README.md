# Missher DSH Reasoning Effort

**支持 DSH 0.3.0-rc.2**。插件 1.0.16 为正式版，宿主 [DSH 0.3.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2) 为预发布版。

![Reasoning Effort · 思考强度（品牌插画）](docs/images/cover-v2.png)

模型选择、按模型已声明能力映射的思考深度滑块，以及自定义模型的档位配置指引。包名为 `@missher/dsh-reasoning-effort`。[下载 1.0.16 安装包](https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/download/v1.0.16/missher-dsh-reasoning-effort-1.0.16.tgz)。

[English](README.en.md) · [桌面端与安装包](https://github.com/Missher12/Missher-DeepseekHarness-Desktop) · [源码](https://github.com/Missher12/Missher-DSH-Reasoning-Effort) · [反馈](https://github.com/Missher12/Missher-DSH-Reasoning-Effort/issues)

## 功能

- 在对话模型入口选择模型、调整思考深度；标准滑块有七个显示档位。所选档位和模型实际使用的档位在同一行显示，例如 `Medium → high`。松手后，同一会话和模型会记住滑块停下的具体位置。选择失败会回到上次的位置。至少两个可用档位才显示滑块。
- 启用兼容的「上下文管理」后，点模型菜单右上角的数字或三横，选择上下文预算。数字显示实际整理阈值。「自动」跟随上下文管理设置，「最大」按当前模型窗口扣除回答预留和安全余量。手动档随可用容量调整。每个会话按服务商和模型分别记住选择。
- 在「设置 → 通用设置 → 显示风格」选择「圆点流光」或「方块粒子」。拉满时，圆点版的模型卡片边缘会亮起呼吸光，方块版在滑轨内显示粒子。开启减少动态效果后，两种效果都保持静止。
- 在「滑块颜色」旁点「配色」可选预设色或自定义颜色。两种风格共用配色。对话框旁的档位、浮层底部的档位和滑块上方的文字（如 `Ultra → max`）会立即跟随所选颜色。切换风格会保留档位和滑钮位置。
- 模型列表超过五项时可翻页，超过十二项时可搜索。自定义模型缺少档位或声明与参考不符时，点「查看指引」翻页阅读，复制字段或复制给 Agent。按 Esc 返回原入口。
- 支持模型卡片扩展的宿主可以在模型行内设置思考模式和上限，沿用宿主的保存操作。DSH 0.3.0-rc.2 未提供这一入口。插件保留对话里的选模、滑块和指引，**不会新增独立的「每模型推理档位」设置页**。

## 宿主要求与验证范围

在 Intel Mac 上用官方 DSH 0.3.0-rc.2 隔离 Web 宿主验证了选模、调档、档位指引、团队开关，以及与上下文管理 1.0.15 的联动。浅色、深色下分别测试 800 和 560 像素宽度，展开配色时下一行位置保持不变。指引框收起为 216×128，展开为 216×280。

已用临时浏览器连接桌面宿主，在通用设置和对话模型入口验证两种风格的档位配色。隔离测试中的模型与回复来自本地模拟服务。复制失败和重试使用模拟剪贴板，可选模型行用组件夹具验证。未验证 Windows 桌面、Apple Silicon 或真实付费模型。

插件依赖宿主提供模型目录、会话选模、Slots、Locale 和设置服务。需要 `settings.describe`、`settings.prepareDocument`、`llm.resolveModelInfo`。模型行扩展 `settings.models.model-fields` 为可选能力。指引通道需要路由注册和请求校验能力。开发 SDK 仍为 `0.2.0-rc.2`。早期版本的验证记录见 [VERIFICATION.md](VERIFICATION.md)。

## 界面

下方两张滑块和配色截图来自插件 0.7.6，使用官方 DSH `0.2.1-alpha.5` 的隔离 Web profile 和合成模型。[截图说明](docs/images/README.md)。

![思考深度滑块](docs/images/reasoning-slider-alpha5.png)

![通用设置中的思考滑块配色](docs/images/reasoning-settings-alpha5.png)

## 固定版本安装

以下桌面端和 CLI 安装地址均固定为 `1.0.16`。同次发布的 `SHA256SUMS` 可用于校验安装包。[GitHub 发布页](https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/tag/v1.0.16)。

**桌面端：**在“插件 → 添加插件”填写以下固定地址，核对版本、启用状态和加载错误，然后按宿主提示重新加载或重启。Desktop 的配置由桌面插件管理器维护，不用独立 CLI 的 `web` profile 代替。

```text
https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/download/v1.0.16/missher-dsh-reasoning-effort-1.0.16.tgz
```

**独立 Web/CLI profile：**已安装 DSH CLI 的用户可运行：

```sh
dsh plugin --profile web add https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/download/v1.0.16/missher-dsh-reasoning-effort-1.0.16.tgz
dsh --profile web --dump-config
```

将 `web` 换成自己实际使用的 Web/CLI profile。配置应包含 `id: reasoning-effort`、`name: '@missher/dsh-reasoning-effort'`；仅出现在配置中不代表 Loader 已激活。然后启动或重启该 profile，打开对话模型入口检查。不要同时启用旧上游包与本定制包，它们使用相同的指引通道和设置键。

更新前保留旧 tarball 和当前 profile 配置。tarball 是固定快照，Git 拉取不会自动更新日常安装。

## 使用与模型能力

滑块读取模型目录的 `reasoning.efforts`。最高支持档位、默认档位与当前会话选中档位各有含义；显示为 Ultra 或浮层彩色边框不会产生额外能力。降低再提高模型配置上限不会丢失草稿中已有映射，稀疏档位保留端点实际值，无法识别映射时保持自动模式。

自定义模型缺失声明时，点「查看指引」，根据当前配置文件路径及端点文档，编辑 `llm-pi-ai` 的对应模型条目，例如：

```yaml
reasoningEfforts:
  low: "<端点接受的较低强度值>"
  high: "<端点接受的较高强度值>"
```

未列出的档位不声明为可选。`reasoningEfforts: false` 表示不提供可选强度档位，不能保证端点内部完全不思考。对既有目录模型的单项覆盖使用 `modelOverrides`；不要无意用非空 `models` 列表替换整个提供方目录。

仅在端点文档或具体错误支持时添加 `compat`，如 `thinkingFormat`、`supportsReasoningEffort`、`supportsDeveloperRole` 或 `requiresReasoningContentOnAssistantMessages`。内置知识条目仅供参考，不是供应商承诺。滑块出现只证明目录与界面识别成功；请求参数是否被服务端接受仍需验证。

“复制给 Agent”将当前模型标识、实际配置路径、诊断与建议片段放入剪贴板，不会自动调用其他 Agent 或提交修改。Host 指引只读；模型行编辑须使用宿主原有保存操作。可通过插件配置 `entries` 补充自己的知识条目，详见 [中文配置教程](src/client/agent-tutorial.zh.md)及 [Host 配置定义](src/index.ts)。

## 启停、卸载与数据保留

- 临时恢复原生模型选择器：关闭“设置 → 通用设置 → 推理强度滑块”。该开关只控制滑块入口；停用整个插件请在插件管理器禁用对应 Bundle。
- 桌面端通过同一插件管理器卸载 `@missher/dsh-reasoning-effort`；Web/CLI profile 使用下面的准确包名，再重启或刷新宿主。

```sh
dsh plugin --profile web remove @missher/dsh-reasoning-effort
```

插件没有聊天或学习数据库。卸载不主动删除宿主的会话、凭据、模型声明或其他插件数据；已保存的模型设置仍属于宿主。插件不主动清除浏览器偏好 `dsh-reasoning-effort.enabled`、`dsh-reasoning-effort.style`、`dsh-reasoning-effort.palette` 和各会话与模型的滑块位置（兼容读取旧 enabled 键），停用后重启可恢复原生入口。自定义 `entries` 和 profile 覆盖在卸载前自行备份；是否清理由宿主卸载流程决定，不要为重置外观删除整个 profile。

## 开发与许可

使用 Node.js `22.19+`、pnpm `11.7.0`；在隔离目录构建，顺序执行 `pnpm install --frozen-lockfile`、`pnpm run check`、`pnpm test`、`pnpm pack`。测试套件串行执行。具体见 [CONTRIBUTING.md](CONTRIBUTING.md)，验证分层见 [VERIFICATION.md](VERIFICATION.md)，安全反馈见 [SECURITY.md](SECURITY.md)。[设计预览](design/depth-slider/README.md)的控件仅用于演示，日常颜色入口仍在设置页。

基于 HanaAyane 的上游 `dsh-reasoning-effort`，保留 [MIT 许可证](LICENSE)与作者署名；旧版设计原型的点阵引擎改编自 MEMZ-鱼子酱的设计并保留其 [MIT 声明](THIRD-PARTY-LICENSE.txt)。来源和定制边界见 [FORK.md](FORK.md)。
