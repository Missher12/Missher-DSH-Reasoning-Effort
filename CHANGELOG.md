# Changelog

## 1.1.2 — 2026-12-31

- Support DSH 0.4.0-rc.2 and 0.4.1-alpha.1 Web. See [verification scope](VERIFICATION.md) for host and component checks.
- Keep the model list scrollable after a rejected selection. Hover over the one-line status to read the full error.
- Show long diagnostics in the existing guide pages without moving the copy buttons or resizing the guide.

## 1.1.1 — 2026-12-24

- Read the effective profile row for custom model guidance and refresh it on each request. Keep compatibility with hosts that supply a settings namespace.
- Treat `off: null` as a selectable Off level. This prevents a false warning about mismatched effort levels.
- Verified scrolling through 18 local test models, switching models, selecting Off and maximum effort, and restoring the selection after restart in an isolated DSH 0.3.0-rc.4 Electron session on Intel macOS.

## 1.0.18 — 2026-12-19

- Reuse the settings description within a single effort diagnosis. A new request still reads fresh settings. The client, slider styles and saved preferences are unchanged.
- Verify the package in an isolated DSH 0.3.0-rc.4 Web host on Intel macOS. With four and 48 simulated models, median warm diagnostic latency fell by 44.5% and 47.9% respectively across 32 pairs per scenario. First-request timings varied.

## 1.0.17 — 2026-12-17

- Support DSH 0.3.0-rc.3 and retain support for rc.2. Tested the release package in isolated Web hosts on Intel macOS with local simulated models.
- Remove the manual context budget control and its RPC calls from the model menu. Existing saved choices remain intact. The host and Context Manager continue to handle automatic compaction.
- Keep both slider styles and matching effort label colours in the composer and model menu.

## 1.0.16 — 2026-12-15

- Choose Dot glow or Pixel block in General Settings. At maximum depth, the model panel glows or the track shows particles. Both styles respect reduced motion.
- The model button, panel row and both levels above the slider now follow the selected preset or custom colour. The button updates even when the panel is closed.
- Keep the chosen level, thumb position and colour when switching styles. The gradient follows the thumb and fills the track at maximum depth.

## 1.0.15 — 2026-12-15

- Support DSH 0.3.0-rc.2 (prerelease). Tested in an isolated Web host on Intel macOS with local simulated models.
- Open the slider palette inline in General Settings without moving the next row. Use a flat track and round controls in both themes.
- Page through model and context options, search long model lists and read guidance in a fixed-size panel. Escape returns focus to the original control. No separate reasoning settings page is added.

## 1.0.14

- Show the effective context budget beside the three-line button. Offer Auto, model-specific manual steps and a dynamic Max that reserves space for output and safety. Each session remembers the choice for each provider and model.

## 1.0.13

- Add a session context budget with Auto, 262K and 512K in the model menu when a compatible Context Manager is active. Show the effective budget after allowing for the model window and output reserve.

## 1.0.12 — 2026-11-19

- Restore the conversation's Agent Teams switch below the thinking-depth slider on supported DSH hosts. The switch follows the saved session state and confirms before turning teamwork off in a conversation that has already started.

## 1.0.11 — 2026-11-18

- Restore the last accepted slider position and effort when reselecting a model in the same session. Use the model default if its current catalog no longer supports the saved mapping.
- Honor an explicit `reasoningEfforts: false` declaration and keep configuration guidance for models with missing or mismatched levels.

## 1.0.10 — 2026-11-13

- Restore the original slider layout with the selected level and its mapped effort together on one line (Medium → high), and Faster / Smarter above the track. The selected level and thumb stay where the user left them.

## 1.0.9 — 2026-11-13

- Show the selected reasoning level and the model’s actual effort side by side with a mapping arrow, for example XHigh → max. Smaller text and tighter vertical spacing reduce the height of the popover.

## 1.0.8 — 2026-11-13

- Restore the single-line depth readout and place the speed and depth hints above the track. The selected level is larger, with the actual model effort in small text on the right.

## 1.0.7 — 2026-11-13

- Give the selected level and actual model effort separate, aligned readouts in the compact popover. The selected level takes visual priority and the slider’s endpoint labels sit below the track.
- Keep the last drag position if the composer shifts under a stationary pointer before release.

## 1.0.6 — 2026-11-13

- Show the model’s actual reasoning effort beside the slider level during dragging and after selection, including `max` when the display level is XHigh or Ultra.
- Keep the thumb at the release position, including between level marks. Reopening the same session and model restores it. Existing saved levels still work.

## 1.0.5 — 2026-11-13

- Restore the seven standard slider positions and their existing mapping to supported model efforts.
- Remember the accepted display position for each session, provider and model. The slider and composer keep the same label when multiple positions map to the same effort, including after a refresh or reopening. Failed changes restore the last accepted position.

## 1.0.4 — 2026-11-13

- Offer exactly the model's declared reasoning efforts. Selecting High submits high and keeps the High label on the slider and model button, including after reopening. The Ultra label represents max.
- Keep an accepted choice visible while the session update arrives. Check the chosen ID and model again before submitting after a catalog refresh.

## 1.0.3 — 2026-11-09

- Show five model choices around the current selection, with additional room for provider headings; scroll to reach the remaining models.
- Keep the model selector at the same 216 px width as the thinking-depth popup while letting its height fit the model list.
- Separate the return header from the scrolling list so model rows cannot overlap it, including when the selected model is deep in the list.
- Open below the trigger when there is insufficient room above, and constrain the list to the available space in short windows.

## 1.0.0 — 2026-11-05

- Keep the guidance frame at a stable 312 × 360 px, constrained by the available viewport; long content scrolls internally without resizing the frame.
- Shorten both agent briefs and generic YAML templates while retaining exact model/configuration locations, endpoint-verification requirements and existing-field preservation.
- Remove the deleted settings page's unused logic, mapping editor, locale keys, declarations and tests. Inline model controls still share the Host draft and save action.

## 0.7.8 — 2026-11-03

- Remove the fallback "per-model reasoning levels" settings page introduced in 0.7.7. Per-model levels are now contributed only through the Host-declared `settings.models.model-fields` slot; a Host without that slot keeps the native model selection, slider and guidance untouched.
- Keep the shared inline control, Host capability checks and public-schema write path unchanged. No plugin-private model configuration is introduced.
- Validation: client type check, build, 103 model-reasoning behaviour checks and client-load checks passed against the DSH `0.2.1-rc.4` host line.

## 0.7.7 — 2026-10-28 (candidate; Web verified, unpublished)

- Add a per-model reasoning page for hosts that do not declare `settings.models.model-fields` (official DSH `0.2.1-rc.4` among them). It uses the public `settings.section` slot and writes the same Host `reasoningEfforts` leaf through `configForms`; there is no plugin-private model configuration.
- Follow the slot's whole lifecycle: the page is contributed only while the inline slot is absent, disappears when it is declared, returns when it is removed, and is never re-created during teardown.
- Acquire every Host capability through its own optional inject — `configForms`, `settingsSchema`, `remote.llm` and `remote.session` — and accept a service only when the members this plugin calls are callable. A missing one disables exactly the part that needs it and reports why; the slider, model selection and guidance are untouched.
- Prove each write against the public schema service: `rehydrate` the published envelope, resolve the exact `models[i].reasoningEfforts` or `modelOverrides[id].reasoningEfforts` node, and validate the value before sending. The serialized envelope is never decoded by this plugin, and a name match elsewhere in the tree never authorises a path.
- Follow the pi-ai override rules: an override is offered only beside an empty models list and only for an installed-catalog id. For an override, the user layer's presence decides inherit vs explicit, and the inherited value is read from the base layer instead of the resolved value.
- Keep a non-configurable but routable provider visible as a read-only row instead of dropping it.
- Reuse the inline control and its inherit / no-support / explicit-map semantics. The shared control gains an optional explicit wire-mapping editor that can start from nothing (including a model declared `false`), and reports the draft's validity so an incomplete mapping cannot save an older value. The advanced editor keeps the whole DSH level vocabulary as selectable candidates, so ticking one level never removes another from the list. The inline row keeps its previous interaction and validation notice unchanged.
- Resolve the write address by provider plus a unique model id from the user layer, never by catalog order. Duplicate ids, a read-only document, an unreadable namespace or an unproven leaf stay read-only with a specific reason.
- Capture the revision when a clean draft first becomes dirty, so another row's save never makes this row instantly stale. A dirty row keeps its draft when the Host changes the target and reports the conflict; only an accepted write moves the baseline; refusals and transport failures keep the draft and its revision. A conflict stays until an explicit reset — typing the old baseline back does not clear it — and the reset action remains available while the conflict is pending.
- Add `model-reasoning` behaviour tests (service member contracts, layer/leaf resolution, override eligibility, schema proof over a real Schemastery serialization, mapping validity, draft lifecycle, fallback lifecycle) to the existing `scripts/test.mjs` suites.
- **Validation:** affected client types/build, all 103 model-reasoning checks, client-load, palette and isolated official `0.2.1-rc.4` Web settings acceptance passed. Unchanged backend/i18n/first-five-suite results were reused; retained first failures and exact UI/lifecycle limits are described in `VERIFICATION.md`. Published as `v0.7.7`; native desktop validation is tracked separately.

## 0.7.6 — 2026-10-17

- Keep the missing-level heading outside the guidance scroller, align copy actions, and keep controls reachable in short viewports.
- Follow delayed Host layout movement during resizing so an open popover stays inside the viewport.
- Detect required Host/client interfaces, use profile configuration when the settings namespace is unavailable, and enable guidance only with a validated request channel.
- Treat the Models row extension as optional; support late declaration, removal and cleanup without duplicating controls.
- Preserve the particle design, palette preferences and model-declared reasoning mappings.
- Validate official npm DSH alpha.5 Web and two Missher community Host runtimes; include actual UI screenshots and explicit verification limits.

## 0.7.5-local.16 — 2026-10-12 (candidate)

- Keep the missing/mismatched reasoning-level heading outside the scrolling guidance body so scrolling cannot cut the notice in half.
- Keep that heading visible when a short viewport requires the body and actions to scroll together. Equal-size copy actions and model selection behavior are preserved.
- Local browser fixture and build validation are recorded in the candidate handoff; desktop publication and installation remain pending.

## 0.7.5-local.15

- Prepare the renamed public repository for marketplace distribution with fixed-version tarball instructions and accurate install, uninstall, and data-retention documentation.
- Correct package repository, homepage and issue URLs; include provenance and verification documents in the published payload.
- State the optional Missher Models extension requirement and platform verification limits explicitly.
- Keep all runtime code, particle geometry, model mappings and saved preferences unchanged from local.14.

## 0.7.5-local.14 (local candidate)

- Remove the duplicate missing-level notice and explicitly wrap guidance text.
- Keep the outer frame and action footer fixed, with one inset, keyboard-focusable scroll region.
- Scroll the entire menu when available height is below 240px, keeping every control reachable.
- Keep long errors within the body so they cannot squeeze out guidance or actions.
- Preserve equal button sizes, copied instructions, model settings, and normal particle geometry.

## 0.7.5-local.13 (local candidate)

- Align guidance actions in equal-width columns with consistent heights and spacing.
- Reserve localized copy labels so successful clipboard feedback does not resize buttons.
- Wrap long paths and capability descriptions, retain YAML formatting, and use the menu's vertical scroll region.
- Preserve model selection, copied agent instructions, and the compact particle card.

## 0.7.5-local.12

- Keep endpoint mappings internal and display only reasoning mode and maximum level.
- Align capability labels, input heights and spacing with the Models card.
- Preserve automatic mode when endpoint mappings are unavailable.

## 0.7.5-local.11

- Move reasoning mode and maximum into each model row beside input types, sharing its draft and save action.
- Require the optional Models row extension; preserve the slider when the extension is absent.
- Supersedes the uninstalled local.10 provider-card preview.

## 0.7.5-local.10

- Add a single-page text/image and reasoning capability editor with atomic saves through the official Models provider-card slot; no custom host module is required.
- Preserve sparse endpoint mappings and unrelated fields, use revision-fenced saves, and show rejected writes without claiming success.
- Retain the local.9 pixel design and existing slider behavior.

## 0.7.5-local.9

- Tint the whole particle track with the selected hue, pale at the left and deeper at the right; keep gaps coloured on dark surfaces.
- Vary each instance and flicker cycle independently while preserving the supplied eight-row geometry, model mapping, drag behavior, and reduced-motion support.

## 0.7.5-local.8

- Use the user-selected local.5 particle engine; preserve drag stability and settings-only colors.
- Unify the Bundle name as `@missher/dsh-reasoning-effort`, remove the fish option, and allow current DSH runtimes.
- Build and Loader compatibility verified against DSH 0.2.0-rc.2.

## 0.7.5-local.4 (2026-09-29)

- Keep the readout at a fixed height: mixed-size mapping hints no longer move the track vertically while dragging.
- Add vertical geometry measurements to the real-browser drag fixture.
- Publish the supplied standalone design sources and document this public fork; remove machine-specific browser-test dependency paths.

## 0.7.5-local.3 (2026-09-29)

- Coalesce drag frames, remove competing native pointer updates and label jumps, retain accepted visual positions, and map every advertised maximum to the right edge.
- Replace the former padded slider wrapper; the popup is the single outer card.
- Adopt the user-supplied thinking depth card and pixel field; keep colours in General Settings, including custom colour.
- Share the accent across the track and model label; pause pixels on hidden pages and honour reduced motion.
- Preserve capability mapping, selection rollback, and explicit legacy runner preferences. Include the pixel engine MIT notice.

All notable changes to this project are documented in this file.

## [0.7.4-local.1] - 2026-09-29

- Private Cordis candidate for DSH `0.2.0-rc.1`; pin development and Host peers to that exact version.
- Preserve the REQ-02 model-advertised effort selection, explicit recovery after capability changes, seven-rung presentation, and locale-owned copy.
- Keep upstream release history below. This local candidate has not been published.

## [Unreleased]

## [0.7.3] - 2026-09-23

### Fixed

- Adapt the Host plugin to DSH `0.1.7-rc.1`'s configuration-backed settings API. Export the plugin's `Config` schema and read its knowledge entries from the plugin configuration when `settings.register` is unavailable; keep the legacy settings path for earlier RC builds. Read the LLM section from the settings descriptor when `settings.get` is unavailable. This restores Host activation and the guidance RPC channel on the new RC.
- Show the configuration document and model location reported by the active Host instead of always directing users to `settings.yaml`. Generate snippets at the indentation of the actual model entry in `settings.yaml` or a profile patch, including the copied agent brief.

## [0.7.2] - 2026-09-11

### Added

- Add a one-click **Copy for your agent** brief beside the guidance panel: it composes the observed facts (route, model id, settings.yaml path, entry path and line, levels the directory reads, knowledge-base suggestion, endpoint caveat), the task, the complete declaration rules, and the suggested block, so a user can hand the whole problem to an agent instead of filling the configuration by hand. The rules ship as a locale pair of markdown briefs inlined into the browser bundle at build time, and `pnpm run check:i18n` now fails when one side is missing, empty, or has a different outline.

### Fixed

- Mount the guidance channel as a plain loopback prefix route instead of `connection.rpc.handle`. On DSH `0.1.5-rc.1` the connection plugin injects only `credentials` while its route registration still reads `owner.webServer` off its own context, so `rpc.handle` throws `cannot get property "webServer" without inject` for every caller and the browser half never received a channel — the declaration panel could not render at all. The route reuses the connection service's request fence and the shared transport's envelope shape, method and content-type status codes.
- Report a failed guidance call in the model menu instead of rendering nothing, so a missing channel no longer looks like "this model needs no guidance".
- Clear guidance and copy state when the model changes, show only results matching the current provider/model, and disable copying during selection or diagnosis. A late diagnosis cannot replace the current model's guidance.
- Decode request bodies as a UTF-8 stream so Chinese names and other multibyte characters survive HTTP chunk boundaries; retain the 64 KiB request limit.
- Keep the model menu inside the visible viewport, with size limits, scrolling, and position updates when the viewport or content changes.

### Changed

- Teach level declaration generically, in the panel and in both READMEs: the how-to states the key/value rule (DSH level → endpoint spelling, an omitted level counts as unsupported) and lists the `compat` switches to reach for, instead of leaving the answer to a vendor note.
- Leave `compat` out of the unknown-model template and show it as a commented example. The previous block asserted `thinkingFormat: "openai"` for every unknown model, which made endpoints receive a switch they do not read; with `compat` absent the adapter applies its own base-URL detection, which is what an unrecognized endpoint wants and the correct vendor format for a recognized one.
- Reword the endpoint caveat to name the switch rather than a vendor: it no longer recommends changing provider (the earlier advice pointed at the built-in `zai` route, which needs its own credentials and was never the only fix).
- Update both README homepages, installation commands, and release links to v0.7.2.

### Compatibility and validation

- The maintainer reports successful hands-on use with DSH `0.1.5-rc.2` (Web Profile), with no compatibility issues found. Compatibility maintenance continues to target RC releases.
- Type checking, bilingual-copy checks, and the complete build pass. Isolated regressions cover model/provider switches, late diagnosis responses, copy controls, all 132 byte-split boundaries of a Unicode request, and request-size/error handling. These automated checks do not constitute a separate full-page or physical-device test.

## [0.7.1] - 2026-09-08

### Fixed

- Declare `remote` and `remote.session` client injections so resolving the model directory on DSH `0.1.2-rc.1` no longer crashes the plugin's model slot and falls back to the built-in selector (#14). Thanks to @Kalospacer for the diagnosis, and to @FengZhiHen1 for the independent minimal fix and real-browser verification in #15 (not merged; this release ships the equivalent injection declarations).

## [0.7.0] - 2026-09-01

### Added

- Follow DSH's active locale with complete Simplified Chinese and English runtime dictionaries for the model control, settings rows, accessibility labels, guidance notes, warnings, and generated YAML comments.

### Changed

- Return locale-neutral guidance codes and configuration fields from the Host half so language switches update visible guidance immediately without another RPC request.

## [0.6.2] - 2026-08-17

### Fixed

- Keep the round knob fully inside the track at both ends (clamped to its half-width), so every visible part stays draggable (#5).
- Smooth the chibi runner animation by starting the loop from the second sprite frame, removing the stand→run hitch each cycle (#3).

## [0.6.1] - 2026-08-17

### Changed

- Enable the Big Fat Fish (chibi runner) slider thumb by default; users who prefer the plain white thumb disable it under Settings → General.

## [0.6.0] - 2026-08-16

### Added

- Host half with a built-in knowledge base (glm-5.2, kimi-k3) plus user-extensible entries under the `dsh-reasoning-effort` settings namespace.
- Read-only reasoning-effort guidance: for models the user declares in `llm-pi-ai` settings whose directory levels are missing (or disagree with the knowledge base), the composer menu offers a panel with the suggested levels and a copy-ready complete-entry YAML (including the `- id:` line; existing `name`/`contextWindow`/`maxTokens` are preserved) plus the settings.yaml path and hot-reload notes.
- Endpoint-level caveats: gateways whose OpenAI-compatible endpoint rejects the `developer` message role (e.g. Aliyun Bailian `maas/dashscope.aliyuncs.com`) get an explicit warning, since settings.yaml cannot override that behavior.
- Loopback-only Client→Host RPC channel (`/dsh-reasoning-effort`) for `diagnose`.

### Design guarantees

- The plugin never writes settings and never invents levels: built-in catalog data — including deliberately sparse level sets — is trusted as-is and never flagged; users paste declarations themselves and DSH validates them as usual.
- The Host row declares `settings`/`llm` injections so it never races the base-bundle boot order; the RPC channel mounts only on Web profiles through `ctx.inject(['connection'])`.
- Malformed user knowledge-base entries are ignored instead of breaking diagnosis; every RPC endpoint answers a structured error instead of leaking exceptions.

### Fixed

- Build pipeline split: `tsc` now only emits the Host half and client type declarations; the browser bundle is produced exclusively by esbuild plus the module-loader wrap, so a bare `tsc` run can no longer overwrite `lib/client/index.js`.

## [0.5.0] - 2026-08-16

### Changed

- Derive slider levels from the model's advertised `reasoning.efforts` instead of requiring exactly `off` / `high` / `max`, so any model with two or more levels gets a working slider (e.g. GLM coding models).
- Show adapter-provided level names (`Low` / `High` / `Xhigh`…); models without levels now read "默认" on the seat instead of a hardcoded middle level.
- Key the peak-intensity track/knob effects off the topmost level (`data-top`) rather than a hardcoded `max` effort id.
- Hide the slider when the model exposes fewer than two levels, with the menu explaining that none are provided.
- Split the stylesheet into `src/client/styles.ts`.
- Document how to declare `reasoningEfforts` + `compat` for models missing from the pi-ai catalog (README, both languages).

## [0.4.0] - 2026-08-15

### Added

- Optional eight-frame chibi runner thumb, disabled by default.
- Dedicated persistent switch under General Settings.
- Transparent, tightly packed sprite assets with top-row then bottom-row playback order.

### Changed

- Replace the initial runner frames with the refined transparent run cycle.
- Increase animation speed from 720 ms to 420 ms while dragging.
- Keep the character fully visible at both slider endpoints by applying a thumb-only inset.
- Preserve the original white thumb whenever the Big Fat Fish option is disabled.

## [0.3.0] - 2026-08-15

### Added

- Combined model and reasoning-effort control for the DSH composer.
- Three snapping levels: `off`, `high`, and `max`.
- Dark blue-violet-black and light blue-white visual themes.
- Left-clipped waves, shock pulses, pixel radiation, particles, and trails.
- Persistent enable switch under General Settings, directly below Appearance.
- English and Simplified Chinese documentation.

### Fixed

- Use direct pointer-position rendering during drag to keep the thumb synchronized with the cursor.
- Add window-level pointer release fallback for reliable completion outside the track.
- Remove thumb position transitions during active dragging.
- Restrict all trailing effects to the left side of the thumb.

### Changed

- Renamed the public package from `@dsh-external/dsh-reasoning-effort` to the unscoped `dsh-reasoning-effort`.
- Migrate the legacy browser enable preference automatically.

[0.3.0]: https://github.com/HanaAyane/dsh-reasoning-effort/releases/tag/v0.3.0
