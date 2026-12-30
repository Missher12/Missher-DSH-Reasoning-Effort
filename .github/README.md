<div align="center">

<h1>DSH Reasoning Effort · 思考深度</h1>

<p><img src="../docs/images/cover-v2.png" alt="Reasoning Effort · 思考强度（品牌插画）" width="100%"></p>

<p><strong>支持 DSH 0.4.0-rc.2 和 0.4.1-alpha.1 Web</strong> · <a href="https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/download/v1.1.2/missher-dsh-reasoning-effort-1.1.2.tgz">下载插件 1.1.2</a></p>

<p>根据模型实际支持的档位调整思考深度，在对话框中切换模型。</p>

<p>
  <a href="https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/tag/v1.1.2"><img src="https://img.shields.io/badge/%E7%89%88%E6%9C%AC-1.1.2-4D6BFE?style=flat-square" alt="版本: 1.1.2"></a>
  <a href="https://github.com/Missher12/Missher-DSH-Reasoning-Effort"><img src="https://img.shields.io/badge/%E6%96%87%E6%A1%A3-%E4%B8%AD%E6%96%87-4D6BFE?style=flat-square" alt="文档: 中文"></a>
  <a href="https://github.com/Missher12/Missher-DSH-Reasoning-Effort/blob/main/LICENSE"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-MIT-6B7280?style=flat-square" alt="许可: MIT"></a>
</p>

<p><a href="#功能一览">功能一览</a> · <a href="#快速开始">快速开始</a> · <a href="#visual-guide">图解使用</a> · <a href="#使用场景">使用场景</a> · <a href="#常见问题">常见问题</a> · <a href="#详细文档">详细文档</a> · <a href="../README.en.md">English</a></p>

</div>

---

<!-- current-source -->
**推理等级 1.1.2 支持 DSH 0.4.0-rc.2 和 0.4.1-alpha.1 Web。**

选模失败时，长错误提示不再挤掉模型列表。你可以继续滚动、搜索或重选，悬停查看完整报错。指引框尺寸保持不变，长内容可翻页阅读。

推理档位指引会读取当前生效的配置，包括继承的自定义规则。配置中的 `off: null` 表示选择关闭时省略参数，插件会保留这个可选档位。

切换模型时，档位诊断在一次请求内只读取一次完整设置。下次诊断会重新读取。与 1.0.17 配对测试时，4 个和 48 个模拟模型下的预热诊断请求中位耗时分别从 127 降至 71 毫秒、从 134 降至 70 毫秒。每组统计 32 对请求。数据仅覆盖本地诊断，首次请求耗时有波动。

在 Intel Mac 上，用与 1.1.2 相同的运行文件，在隔离的 DSH 0.4.0-rc.2 和 0.4.1-alpha.1 Web 宿主中验证了插件启用、配置读取接口和插件详情页。另用两版宿主组件和模拟会话验证了模型切换、连续滚动、思考滑块及团队开关。模型与回复来自本地模拟服务，复制失败和重试使用模拟剪贴板。未验证付费模型、Windows 或 Apple Silicon。
<!-- /current-source -->

## 功能一览

| 能做什么 | 说明 |
| --- | --- |
| **思考滑块** | 把模型已声明的思考档位映射到直观的深度滑块。 |
| **模型选择** | 在对话入口连续滚动浏览模型，超过 12 项时可搜索。点击或按回车确认切换。 |
| **自定义模型指引** | 在模型入口翻页查看指引，复制配置字段或复制给 Agent。 |
| **原生主题** | 在「通用设置」选「圆点流光」或「方块粒子」。点「滑块颜色」旁的「配色」，模型按钮与滑块上方的档位文字同步变色。 |

## 快速开始

1. 从 [Releases](https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/tag/v1.1.2) 下载对应版本的 `.tgz` 安装包。
2. 在 DSH **插件 → 添加插件** 中选择下载的文件，安装并启用；按宿主提示重新加载或正常重启。
3. 打开对话的模型入口；模型声明至少两个可用档位时，可调整思考滑块。

<!-- visual-guide -->
<a id="visual-guide"></a>

## 图解使用流程

模型先声明支持哪些档位，界面再给出对应的选择。

![思考强度：四步使用流程](../docs/images/workflow-guide.svg)

[查看完整流程图](../docs/images/workflow-guide.svg)

| 步骤 | 怎样操作 | 需要留意 |
| --- | --- | --- |
| 1. 选择模型 | 从行内模型选择入口切换到需要使用的模型。 | 切换失败时保留可用状态，不把失败当成已经切换。 |
| 2. 查看档位 | 读取模型能力中声明的思考等级。 | 没有配置或模型不支持时，不能靠显示一个滑块制造能力。 |
| 3. 设置强度 | 选择该模型支持的档位，再发起后续请求。 | 档位表达请求偏好；更高档不保证每个问题都更快或更准确。 |
| 4. 处理自定义模型 | 在模型入口点「查看指引」补充模型能力配置，必要时复制配置片段。 | 使用当前模型的真实能力声明，不能照搬其他模型的参数。 |

### 试一次

> 给一个支持思考档位的模型设置适合复杂分析的等级，再提出实际问题；短任务可调回较轻档位。若没有档位，先检查模型设置。

使用后可以这样核对：

- 模型名称和可选等级对应。
- 切换或保存失败有可见提示，当前可用选择没有被清空。
- 它控制模型请求的思考等级，不负责展示隐藏的思考过程。

### 设置怎么选

| 项目 | 建议 |
| --- | --- |
| 支持等级 | 以当前模型声明为准；不同模型的数量和名称可以不同。 |
| 自定义模型 | 先补全能力配置，再使用控件；配置提示不能视为服务端已支持。 |
| 主题与操作 | 沿用宿主主题、键盘操作及减少动态效果偏好。 |

<!-- existing-screenshots -->
### 历史界面示例（0.7.6）

<table><tr><td><a href="../docs/images/reasoning-slider-alpha5.png"><img src="../docs/images/reasoning-slider-alpha5.png" alt="思考深度滑块" width="100%"></a></td><td><a href="../docs/images/reasoning-settings-alpha5.png"><img src="../docs/images/reasoning-settings-alpha5.png" alt="通用设置中的思考滑块配色" width="100%"></a></td></tr></table>

<sub>来自项目已有文档；截图版本与验证范围见<a href="../README.md">原始说明</a>，点击可放大。</sub>
<!-- /existing-screenshots -->

可在「通用设置」调整滑块外观。插件不会新增独立的「每模型推理档位」设置页。
<!-- /visual-guide -->

## 使用前了解

- 滑块保留选中的那一格。即使两格提交相同的模型档位，重开时也能回到原来的位置。
- 每模型档位配置使用支持该扩展的宿主行内入口，插件不另设私有模型设置页。

<!-- readme-expansion -->
## 使用场景

| 遇到的情况 | 怎样使用 |
| --- | --- |
| 不同任务需要不同的模型思考档位 | 在对话入口选择模型已经声明且端点支持的强度。 |
| 自定义模型看不到可选档位 | 查看配置指引与建议片段，核对实际模型条目和服务端文档。 |
| 想快速切换模型，又不希望菜单占据太多空间 | 使用紧凑模型入口、滑块和可展开的说明，并按主题调整配色。 |

## 常见问题

<details>
<summary>滑到最高就一定得到更强的推理能力吗？</summary>

滑块映射的是模型目录声明的档位。最高位置、Ultra 文案或浮层彩色边框不会给模型增加端点没有提供的能力。

</details>

<details>
<summary>复制给 Agent 会自动修改我的配置吗？</summary>

不会。复制的是模型标识、实际配置位置和建议片段，后续修改仍需按用户要求和宿主保存流程完成。

</details>

<details>
<summary>关闭滑块会删除模型配置吗？</summary>

关闭入口与删除模型声明是不同操作。模型设置属于宿主，插件也没有独立的聊天或学习数据库。

</details>

## 搭配使用

[输出外观](https://github.com/Missher12/Missher-DSH-Output-Renderer) 负责回答排版；[使用统计](https://github.com/Missher12/Missher-DSH-Usage-Statistics) 可以观察已经记录的模型与推理强度使用情况。

## 升级与数据

升级沿用当前模型声明与阅读偏好。能力是否可用，以模型目录、端点文档和实际请求结果共同判断；界面显示成功不等于服务端参数验收。
<!-- /readme-expansion -->

## 详细文档

[项目原说明](../README.md) · [验证记录](../VERIFICATION.md) · [截图来源](../docs/images/README.md) · [许可证](../LICENSE)

原有功能细节、配置、截图与验证记录保留在上述文档中，历史结论按其注明的版本理解。
