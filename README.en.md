# Missher DSH Reasoning Effort

**Plugin 1.0.16 supports DSH [0.3.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2).** The plugin is stable. This DSH build is a prerelease.

![Reasoning Effort · 思考强度（品牌插画）](docs/images/cover-v2.png)

Model selection, a thinking-depth slider mapped to declared model capabilities, and configuration guidance for custom models. The package name is `@missher/dsh-reasoning-effort`. [Download the 1.0.16 plugin](https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/download/v1.0.16/missher-dsh-reasoning-effort-1.0.16.tgz).

[中文](README.md) · [Desktop downloads](https://github.com/Missher12/Missher-DeepseekHarness-Desktop) · [Source](https://github.com/Missher12/Missher-DSH-Reasoning-Effort) · [Issues](https://github.com/Missher12/Missher-DSH-Reasoning-Effort/issues)

## Features

- Choose a model and adjust thinking depth from the conversation model control. The slider shows the selected level followed by the model’s actual effort on the same line, for example `Medium → high`. Both update as you drag across the seven standard levels. The thumb stays where you release it and remembers that position for each session and model. A rejected selection restores the previous position. The slider requires at least two available levels.
- With a compatible Context Manager enabled, select the number or three-line button in the model menu. The number shows the effective compaction threshold. Auto follows Context Manager settings. Max uses the current window after output and safety reserves. Manual options adapt to available capacity. Each session remembers choices separately by provider and model.
- In General Settings, choose Dot glow or Pixel block under Slider style. At maximum depth, Dot glow lights the edge of the model panel and Pixel block animates the track. Both effects stay still with reduced motion enabled.
- Choose a preset or custom colour under Slider colour. The level beside the model name, the level at the bottom of the panel and the text above the slider (such as `Ultra → max`) immediately take on the selected colour. Switching styles preserves the colour, level and thumb position.
- Page through lists of more than five models and search lists of more than twelve. If a custom model has missing or mismatched levels, open the guide to read the instructions one page at a time. Copy the fields or the agent brief and press Escape to return.
- Hosts with a model-row extension can show the mode and maximum alongside the model draft. DSH 0.3.0-rc.2 does not expose this extension. Model selection, the slider and the guide remain available in the composer. The plugin adds no separate reasoning settings page.

## Host requirements and verification scope

We tested model selection, effort changes, guidance, Agent Teams and Context Manager 1.0.15 in the official DSH 0.3.0-rc.2 Web host on an Intel Mac. Opening the palette kept the next row in place at 800 and 560 pixels in both light and dark themes. The guide measures 216×128 pixels when closed and 216×280 when open.

We verified both slider styles and their label colours through General Settings and the model control in a temporary browser connected to the desktop host. Isolated checks used local simulated models and replies, a simulated clipboard for retry checks and a component fixture for the optional model row. Windows desktop, Apple Silicon and paid model endpoints remain untested.

The plugin requires the model directory, session selection, Slots, Locale and settings services, including `settings.describe`, `settings.prepareDocument` and `llm.resolveModelInfo`. The guidance channel requires route registration and request validation. The model-row extension `settings.models.model-fields` is optional. The development SDK remains at `0.2.0-rc.2`. See [VERIFICATION.md](VERIFICATION.md) for earlier versions.

## Screenshots

These slider and palette screenshots show plugin 0.7.6 in an isolated official DSH `0.2.1-alpha.5` Web profile with synthetic models. [Screenshot details](docs/images/README.md).

![Thinking-depth slider](docs/images/reasoning-slider-alpha5.png)

![Thinking-slider palette in General Settings](docs/images/reasoning-settings-alpha5.png)

## Install a fixed version

The Desktop and CLI URLs below both install `1.0.16`. The release includes a `SHA256SUMS` file for verifying the tarball. [GitHub release](https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/tag/v1.0.16).

**Desktop:** paste this fixed URL into Plugins → Add plugin. Check the version, enabled state and loading errors, then reload or restart as requested by the Host. Desktop owns its profile; a standalone CLI `web` profile does not update Desktop.

```text
https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/download/v1.0.16/missher-dsh-reasoning-effort-1.0.16.tgz
```

**Standalone Web/CLI profiles:** with DSH CLI installed:

```sh
dsh plugin --profile web add https://github.com/Missher12/Missher-DSH-Reasoning-Effort/releases/download/v1.0.16/missher-dsh-reasoning-effort-1.0.16.tgz
dsh --profile web --dump-config
```

Replace `web` with your actual Web/CLI profile. The composition should include `id: reasoning-effort` and `name: '@missher/dsh-reasoning-effort'`; configuration presence alone does not prove active loading. Start or restart that profile and check its conversation model control. Do not enable the upstream package alongside this customization: their guidance channel and settings keys overlap.

Keep the previous tarball and current profile configuration before updating. Tarballs are fixed snapshots; pulling Git does not update an installed plugin.

## Usage and capability semantics

The slider reads `reasoning.efforts` from the model directory. Maximum supported level, default level and current conversation choice are distinct. The Ultra label and colourful panel border do not grant additional capability. Lowering and raising the configuration limit preserves existing draft mappings; sparse levels retain their actual endpoint values, and unrecognized mappings keep automatic mode available.

For a custom model without declarations, open View level declaration guidance. Follow the displayed configuration path and endpoint documentation to update the appropriate `llm-pi-ai` model entry, for example:

```yaml
reasoningEfforts:
  low: "<lower effort value accepted by the endpoint>"
  high: "<higher effort value accepted by the endpoint>"
```

Unlisted levels are not declared as selectable. `reasoningEfforts: false` supplies no selectable effort levels; it does not guarantee that the endpoint performs no internal reasoning. Use `modelOverrides` for a single existing catalog model; a nonempty `models` list can replace the provider catalog.

Add `compat` fields such as `thinkingFormat`, `supportsReasoningEffort`, `supportsDeveloperRole` or `requiresReasoningContentOnAssistantMessages` only when endpoint documentation or a specific error supports them. Built-in knowledge is advisory, not a vendor guarantee. A visible slider proves directory/UI recognition, not server acceptance of the parameters.

Copy for your agent places the model identity, real configuration path, diagnosis and starting snippet on the clipboard. It does not call another agent or apply changes automatically. Host guidance is read-only; inline model edits use the Host's existing save action. Custom `entries` can extend the knowledge base; see the [English configuration tutorial](src/client/agent-tutorial.en.md) and [Host configuration](src/index.ts).

## Disable, uninstall and retained data

- To restore the native model selector temporarily, turn off Reasoning effort slider in General Settings. This switch controls the slider entry; disable the Bundle in the plugin manager to stop the whole plugin.
- On Desktop, uninstall `@missher/dsh-reasoning-effort` through the same plugin manager. For a Web/CLI profile, use the exact scoped package name below, then restart or refresh the Host.

```sh
dsh plugin --profile web remove @missher/dsh-reasoning-effort
```

The plugin has no chat or learning database. It does not actively delete Host sessions, credentials, model declarations or other plugins' data on removal. Saved model settings remain Host-owned. It does not clear browser preferences `dsh-reasoning-effort.enabled`, `dsh-reasoning-effort.style`, `dsh-reasoning-effort.palette` or the saved slider position for each session and model (the legacy enabled key is also read); restarting after disabling restores the native entry. Back up custom `entries` and profile overrides before removal: their retention depends on the Host's uninstall operation. Do not delete an entire profile to reset appearance.

## Development and licenses

Use Node.js `22.19+` and pnpm `11.7.0`. In an isolated checkout, run `pnpm install --frozen-lockfile`, `pnpm run check`, `pnpm test`, then `pnpm pack` sequentially. Test suites run serially. See [CONTRIBUTING.md](CONTRIBUTING.md), [VERIFICATION.md](VERIFICATION.md) and [SECURITY.md](SECURITY.md). Controls in the [design preview](design/depth-slider/README.md) are demonstrations; daily colours remain in Settings.

Based on HanaAyane's upstream `dsh-reasoning-effort`, retaining the [MIT license](LICENSE) and attribution. The original prototype’s particle engine adapts MEMZ-鱼子酱's design under its retained [MIT notice](THIRD-PARTY-LICENSE.txt). See [FORK.md](FORK.md) for provenance and customization boundaries.
