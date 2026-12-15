window.__ModuleLoader__.load({
  id: "@missher/dsh-reasoning-effort",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react4 = require("react");

// src/client/locales.ts
var NS = "reasoning-effort";
var zh = {
  "settings.palette.label": "\u914D\u8272",
  "settings.palette.close": "\u6536\u8D77\u914D\u8272",
  "team.short": "\u56E2\u961F",
  "nav.prev": "\u4E0A\u4E00\u9875",
  "nav.next": "\u4E0B\u4E00\u9875",
  "nav.back": "\u8FD4\u56DE",
  "model.search": "\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u65B9",
  "model.empty": "\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B",
  "level.off": "Off",
  "level.minimal": "Minimal",
  "level.low": "Low",
  "level.medium": "Medium",
  "level.high": "High",
  "level.xhigh": "XHigh",
  "level.ultra": "Ultra",
  "level.none": "None",
  "palette.upstream": "\u9ED8\u8BA4\u84DD",
  "palette.violet": "\u7D2B",
  "palette.ice": "\u51B0\u84DD",
  "palette.cyan": "\u9752\u78A7",
  "palette.green": "\u7FE0\u7EFF",
  "palette.amber": "\u6A59\u91D1",
  "palette.rose": "\u54C1\u7EA2",
  "effort.invalid": "{effort}\uFF08\u5DF2\u5931\u6548\uFF09",
  "effort.reselect": "\u5F53\u524D\u6863\u4F4D {effort} \u5DF2\u4E0D\u53D7\u652F\u6301\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\uFF1B\u539F\u9009\u62E9\u5C1A\u672A\u66F4\u6539\u3002",
  "effort.use": "\u9009\u62E9 {effort}",
  "effort.label": "\u601D\u8003\u6DF1\u5EA6",
  "team.toggle": "\u542F\u7528\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C",
  "team.help": "\u901A\u8FC7\u5171\u4EAB\u4EFB\u52A1\u677F\u534F\u8C03\u591A\u4E2A\u667A\u80FD\u4F53\uFF0C\u53EF\u80FD\u589E\u52A0 token \u7528\u91CF\u3002",
  "team.failed": "\u56E2\u961F\u534F\u4F5C\u8BBE\u7F6E\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002{message}",
  "team.disableTitle": "\u786E\u8BA4\u505C\u7528\u667A\u80FD\u4F53\u56E2\u961F\u534F\u4F5C\uFF1F",
  "team.disableNotice": "\u505C\u7528\u540E\u5C06\u505C\u6B62\u5171\u4EAB\u4EFB\u52A1\u5DE5\u5177\u548C\u56E2\u961F\u534F\u8C03\uFF0C\u53EF\u80FD\u5F71\u54CD\u5F53\u524D\u4EFB\u52A1\u548C\u7F13\u5B58\u590D\u7528\uFF0C\u5E76\u589E\u52A0\u540E\u7EED token \u5F00\u9500\u3002",
  "team.disable": "\u786E\u8BA4\u505C\u7528",
  "team.cancel": "\u53D6\u6D88",
  "team.close": "\u5173\u95ED",
  "budget.label": "\u4E0A\u4E0B\u6587\u9884\u7B97",
  "budget.auto": "\u81EA\u52A8",
  "budget.max": "\u6700\u5927",
  "budget.limited": "\u5F53\u524D\u4E0A\u9650 {tokens}",
  "budget.back": "\u8FD4\u56DE\u6A21\u578B\u83DC\u5355",
  "budget.effective": "\u5B9E\u9645\u9608\u503C\u4E3A {tokens} Token\u3002",
  "budget.unknown": "\u5BB9\u91CF\u5F85\u786E\u8BA4",
  "budget.failed": "\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",
  "budget.help": "\u81EA\u52A8\u8DDF\u968F\u4E0A\u4E0B\u6587\u7BA1\u7406\u8BBE\u7F6E\u3002\u6700\u5927\u4F1A\u6263\u9664\u56DE\u7B54\u548C\u5B89\u5168\u9884\u7559\u3002\u5F53\u524D\u4F1A\u8BDD\u6309\u6A21\u578B\u5206\u522B\u8BB0\u4F4F\u9009\u62E9\u3002",
  "effort.actual": "\u5B9E\u9645 {effort}",
  "effort.faster": "Faster",
  "effort.smarter": "Smarter",
  "settings.palette.custom": "\u81EA\u5B9A\u4E49\u989C\u8272",
  "effort.choicesChanged": "\u6A21\u578B\u6216\u53EF\u7528\u6863\u4F4D\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002",
  "effort.title": "\u63A8\u7406\u5F3A\u5EA6 \xB7 {effort}",
  "effort.failed": "\u63A8\u7406\u5F3A\u5EA6\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",
  "effort.unavailable": "\u5F53\u524D\u6A21\u578B\u672A\u63D0\u4F9B\u63A8\u7406\u5F3A\u5EA6\u6863\u4F4D",
  "model.defaultEffort": "\u9ED8\u8BA4",
  "model.select": "\u9009\u62E9\u6A21\u578B",
  "model.aria": "\u6A21\u578B {model}\uFF0C\u63A8\u7406\u5F3A\u5EA6 {effort}",
  "model.menuAria": "\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",
  "model.loading": "\u6B63\u5728\u52A0\u8F7D\u6A21\u578B\u2026",
  "model.none": "\u6CA1\u6709\u53EF\u7528\u6A21\u578B",
  "guidance.noLevels": "\u6682\u65E0\u6863\u4F4D",
  "guidance.levelMismatch": "\u6863\u4F4D\u4E0D\u7B26",
  "guidance.mismatch": "\u6863\u4F4D\u58F0\u660E\u4E0E\u77E5\u8BC6\u5E93\u4E0D\u4E00\u81F4",
  "guidance.matched": "\u77E5\u8BC6\u5E93\u8BB0\u5F55\u8BE5\u6A21\u578B\u652F\u6301 {expected}\uFF0C\u76EE\u5F55\u5F53\u524D\u4E3A {current}\u3002{note}",
  "guidance.unmatched": "\u76EE\u5F55\u5F53\u524D\u4E3A {current}\u3002{note}",
  "guidance.paste": "\u8981\u7C98\u8D34\u7684\u5185\u5BB9",
  "guidance.step1.open": "1. \u6253\u5F00 ",
  "guidance.step1.path": "\uFF08{path}\uFF09",
  "guidance.step1.find": "\uFF0C\u5728 ",
  "guidance.step1.list": " \u5217\u8868\u91CC\u627E\u5230 ",
  "guidance.step1.end": "\uFF1B",
  "guidance.step2.replacePrefix": "2. \u628A\u539F\u6709 ",
  "guidance.step2.replaceSuffix": " \u6761\u76EE\u6574\u4F53\u66FF\u6362\u4E3A\u590D\u5236\u7684\u5185\u5BB9\uFF0C\u4FDD\u7559\u5176\u4ED6\u914D\u7F6E\uFF1B",
  "guidance.step2.insertPrefix": "2. \u8BE5\u884C\u672B\u5C3E\u56DE\u8F66\uFF0C\u7C98\u8D34\u4E0A\u9762\u590D\u5236\u7684\u5185\u5BB9\uFF08\u7F29\u8FDB\u4E0E ",
  "guidance.step2.insertSuffix": " \u5DEE 2 \u4E2A\u7A7A\u683C\uFF09\uFF1B",
  "guidance.step3": "3. \u4FDD\u5B58\u540E\u81EA\u52A8\u751F\u6548\uFF1B\u6ED1\u5757\u672A\u51FA\u73B0\u5219\u91CD\u542F Web Host \u5E76\u5237\u65B0\u9875\u9762\u3002",
  "guidance.copied": "\u5DF2\u590D\u5236 \u2713",
  "guidance.copyFailed": "\u5931\u8D25\uFF0C\u91CD\u8BD5",
  "guidance.copy": "\u590D\u5236\u5B57\u6BB5",
  "guidance.collapse": "\u6536\u8D77",
  "guidance.checking": "\u68C0\u6D4B\u4E2D\u2026",
  "guidance.open": "\u67E5\u770B\u6307\u5F15",
  "guidance.unavailable": "\u6863\u4F4D\u6307\u5F15\u4E0D\u53EF\u7528\uFF1A\u4E0E Host \u7684 RPC \u901A\u9053\u6CA1\u6709\u5EFA\u7ACB\uFF0C\u65E0\u6CD5\u8BCA\u65AD\u5F53\u524D\u6A21\u578B\uFF08Host \u534A\u672A\u6CE8\u518C\u901A\u9053\u6216\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF09\u3002",
  "guidance.howto": "\u6309\u7AEF\u70B9\u7684\u5B9E\u9645\u60C5\u51B5\u586B\uFF1A\u952E\u662F DSH \u6863\u4F4D\uFF08off / minimal / low / medium / high / xhigh / max\uFF09\uFF0C\u503C\u662F\u7AEF\u70B9\u81EA\u5DF1\u63A5\u53D7\u7684\u5199\u6CD5\uFF1B\u6CA1\u5199\u7684\u6863\u4F4D\u89C6\u4E3A\u4E0D\u652F\u6301\u3002\u7AEF\u70B9\u6587\u6863\u6216\u5B83\u7684\u6A21\u578B\u5217\u8868\u901A\u5E38\u4F1A\u5217\u51FA\u63A5\u53D7\u7684\u53D6\u503C\u3002",
  "guidance.switch.intro": "\u53EA\u5728\u7AEF\u70B9\u9700\u8981\u65F6\u624D\u5199 compat\uFF08\u4E0E reasoningEfforts \u5E73\u7EA7\uFF09\uFF1A",
  "guidance.switch.thinkingFormat": '\u7AEF\u70B9\u8981\u5148\u5F00\u601D\u8003\u5F00\u5173\u624D\u8BA4\u5F3A\u5EA6 \u2192 thinkingFormat: "qwen"\uFF08\u53D1 enable_thinking\uFF09/ "zai" / "deepseek"',
  "guidance.switch.reasoningEffort": "\u7AEF\u70B9\u4E0D\u63A5\u53D7 reasoning_effort \u2192 supportsReasoningEffort: false",
  "guidance.switch.developerRole": "\u8BF7\u6C42\u8FD4\u56DE 400 invalid_parameter_error \u2192 supportsDeveloperRole: false",
  "guidance.switch.replay": "\u56DE\u653E\u5386\u53F2\u6D88\u606F\u62A5\u9519 \u2192 requiresReasoningContentOnAssistantMessages: true",
  "agent.copy": "\u590D\u5236\u7ED9 Agent",
  "agent.intro": "\u8BF7\u8865\u5168\u8FD9\u4E2A\u6A21\u578B\u7684\u63A8\u7406\u6863\u4F4D\u58F0\u660E\u3002",
  "agent.factsHeading": "## \u76EE\u6807",
  "agent.facts": "- \u6A21\u578B\uFF1A{provider} / {model}\n- \u914D\u7F6E\uFF1A{path}\n- \u4F4D\u7F6E\uFF1A{entryPath}\uFF08{entryLine}\uFF09\n- \u5F53\u524D\u6863\u4F4D\uFF1A{current}\n- \u53C2\u8003\u6863\u4F4D\uFF1A{expected}",
  "agent.warningLine": "- \u7AEF\u70B9\u63D0\u793A\uFF1A{warning}",
  "agent.snippetHeading": "\u5EFA\u8BAE\u7247\u6BB5\uFF08\u53D6\u503C\u9700\u6838\u5B9E\uFF09",
  "knowledge.glm52": "GLM-5.2 \u539F\u751F\u6863\u4F4D minimal / low / medium / high\uFF08\u667A\u8C31 z.ai \u6DF1\u5EA6\u601D\u8003\u6587\u6863\uFF09\uFF1B\u963F\u91CC\u4E91\u767E\u70BC OpenAI \u517C\u5BB9\u7AEF\u70B9\u5B9E\u6D4B\u63A5\u53D7\u8FD9\u4E9B\u53D6\u503C\u3002",
  "knowledge.kimiK3": "Kimi K3 \u5B98\u65B9\u6863\u4F4D low / high / max\uFF08Moonshot \u601D\u8003\u529B\u5EA6\u6587\u6863\uFF09\uFF0C\u4E0E pi-ai \u76EE\u5F55 moonshotai \u6761\u76EE\u4E00\u81F4\u3002",
  "knowledge.unknown": "\u77E5\u8BC6\u5E93\u6CA1\u6709\u6536\u5F55\u8FD9\u4E2A\u6A21\u578B\uFF0C\u4E0B\u9762\u662F\u53EF\u76F4\u63A5\u4FEE\u6539\u7684\u901A\u7528\u6A21\u677F\u3002",
  "warning.developerRole": "\u8FD9\u4E2A\u8DEF\u7531\u7684\u7AEF\u70B9\u662F OpenAI \u517C\u5BB9\u7F51\u5173\uFF1Api-ai \u4F1A\u628A\u5B83\u5F53\u6210\u6807\u51C6 OpenAI\uFF0C\u5BF9\u542F\u7528\u4E86\u63A8\u7406\u7684\u6A21\u578B\u7528 developer \u89D2\u8272\u53D1\u9001\u7CFB\u7EDF\u63D0\u793A\uFF0C\u90E8\u5206\u7F51\u5173\u4F1A\u4EE5 400\uFF08invalid_parameter_error\uFF09\u62D2\u7EDD\u3002\u7ED9\u8BE5\u8DEF\u7531\u52A0 compat.supportsDeveloperRole: false \u5373\u53EF\u6539\u53D1 system\u3002",
  "yaml.keyComment": "\u952E = DSH \u6863\u4F4D\u4F53\u7CFB\uFF08off/minimal/low/medium/high/xhigh/max\uFF09",
  "yaml.valueComment": "\u503C = \u7AEF\u70B9\u81EA\u5DF1\u7684\u5199\u6CD5\uFF1B\u6CA1\u5199\u7684\u6863\u4F4D\u89C6\u4E3A\u4E0D\u652F\u6301",
  "models.automatic": "\u81EA\u52A8\u8BC6\u522B",
  "models.title": "\u601D\u8003\u8BBE\u7F6E",
  "models.mode": "\u601D\u8003\u7B49\u7EA7",
  "models.inherit": "\u81EA\u52A8",
  "models.disabled": "\u5173\u95ED",
  "models.custom": "\u81EA\u5B9A\u4E49",
  "models.maximum": "\u6700\u9AD8\u6863\u4F4D",
  "models.invalid": "\u6A21\u578B\u6863\u4F4D\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6\u6A21\u578B\u76EE\u5F55\u3002",
  "settings.effort.title": "\u63A8\u7406\u5F3A\u5EA6\u6ED1\u5757",
  "settings.effort.description": "\u6863\u4F4D\u968F\u5F53\u524D\u6A21\u578B\u81EA\u52A8\u8C03\u6574",
  "settings.effort.aria": "\u542F\u7528\u63A8\u7406\u5F3A\u5EA6\u6ED1\u5757",
  "settings.palette.title": "\u6ED1\u5757\u5916\u89C2",
  "settings.palette.description": "\u7528\u4E8E\u6ED1\u8F68\u548C\u70B9\u9635\u3002",
  "settings.palette.aria": "\u9009\u62E9\u6ED1\u5757\u914D\u8272",
  "settings.enabled": "\u542F\u7528",
  "settings.disabled": "\u505C\u7528"
};
var en = {
  "effort.invalid": "{effort} (unavailable)",
  "effort.reselect": "Effort {effort} is no longer supported. Choose again; the saved selection has not changed.",
  "effort.use": "Select {effort}",
  /* English uses the same labels; only the surrounding copy differs. */
  "settings.palette.label": "Colour",
  "settings.palette.close": "Close colours",
  "team.short": "Team",
  "nav.prev": "Previous page",
  "nav.next": "Next page",
  "nav.back": "Back",
  "model.search": "Find model or provider",
  "model.empty": "No matching models",
  "level.off": "Off",
  "level.minimal": "Minimal",
  "level.low": "Low",
  "level.medium": "Medium",
  "level.high": "High",
  "level.xhigh": "XHigh",
  "level.ultra": "Ultra",
  "level.none": "None",
  "palette.upstream": "Default blue",
  "palette.violet": "Violet",
  "palette.ice": "Ice blue",
  "palette.cyan": "Teal",
  "palette.green": "Green",
  "palette.amber": "Amber",
  "palette.rose": "Rose",
  "effort.label": "Thinking depth",
  "team.toggle": "Enable agent teamwork",
  "team.help": "Coordinate agents through a shared task board. This can increase token usage.",
  "team.failed": "Could not change agent teamwork. Try again. {message}",
  "team.disableTitle": "Disable agent teamwork?",
  "team.disableNotice": "Turning this off stops shared task tools and team coordination. It can affect the current task and cache reuse and increase token usage.",
  "team.disable": "Disable teamwork",
  "team.cancel": "Cancel",
  "team.close": "Close",
  "budget.label": "Context budget",
  "budget.auto": "Auto",
  "budget.max": "Max",
  "budget.limited": "Limited to {tokens}",
  "budget.back": "Back to model menu",
  "budget.effective": "Effective threshold is {tokens} tokens.",
  "budget.unknown": "Capacity unavailable",
  "budget.failed": "Save failed. Try again.",
  "budget.help": "Auto follows Context Manager. Max leaves room for output and a safety margin. This session remembers a separate choice for each model.",
  "effort.actual": "Actual {effort}",
  "effort.faster": "Faster",
  "effort.smarter": "Smarter",
  "settings.palette.custom": "Custom colour",
  "effort.choicesChanged": "The model or its available levels changed. Choose a level again.",
  "effort.title": "Reasoning effort \xB7 {effort}",
  "effort.failed": "Failed to set reasoning effort: {error}",
  "effort.unavailable": "The current model does not provide reasoning-effort levels",
  "model.defaultEffort": "Default",
  "model.select": "Select model",
  "model.aria": "Model {model}, reasoning effort {effort}",
  "model.menuAria": "Model and reasoning effort",
  "model.loading": "Loading models\u2026",
  "model.none": "No models available",
  "guidance.noLevels": "No levels",
  "guidance.levelMismatch": "Mismatch",
  "guidance.mismatch": "Level declaration does not match the knowledge base",
  "guidance.matched": "The knowledge base records this model as supporting {expected}, but the directory currently shows {current}. {note}",
  "guidance.unmatched": "The directory currently shows {current}. {note}",
  "guidance.paste": "Content to paste",
  "guidance.step1.open": "1. Open ",
  "guidance.step1.path": " ({path})",
  "guidance.step1.find": "; in ",
  "guidance.step1.list": ", find ",
  "guidance.step1.end": ".",
  "guidance.step2.replacePrefix": "2. Replace the existing ",
  "guidance.step2.replaceSuffix": " entry with the copied content; preserve other configuration.",
  "guidance.step2.insertPrefix": "2. Press Enter at the end of that line and paste the copied content (indent the pasted block 2 spaces beyond ",
  "guidance.step2.insertSuffix": ").",
  "guidance.step3": "3. Takes effect automatically after saving; if the slider does not appear, restart the Web Host and refresh the page.",
  "guidance.copied": "Copied \u2713",
  "guidance.copyFailed": "Failed. Retry",
  "guidance.copy": "Copy fields",
  "guidance.collapse": "Collapse",
  "guidance.checking": "Checking\u2026",
  "guidance.open": "View guide",
  "guidance.unavailable": "Level guidance is unavailable: no RPC channel to the Host, so this model cannot be diagnosed (the Host half registered no channel, or the connection dropped).",
  "guidance.howto": "Fill this in from what the endpoint actually accepts: each key is a DSH level (off / minimal / low / medium / high / xhigh / max) and each value is the spelling that endpoint uses; a level you leave out counts as unsupported. The endpoint documentation or its model listing usually names the values it takes.",
  "guidance.switch.intro": "Write compat (beside reasoningEfforts) only when the endpoint needs it:",
  "guidance.switch.thinkingFormat": 'the endpoint needs its thinking switch turned on before it accepts an effort \u2192 thinkingFormat: "qwen" (sends enable_thinking) / "zai" / "deepseek"',
  "guidance.switch.reasoningEffort": "the endpoint does not accept reasoning_effort \u2192 supportsReasoningEffort: false",
  "guidance.switch.developerRole": "a request fails with 400 invalid_parameter_error \u2192 supportsDeveloperRole: false",
  "guidance.switch.replay": "replaying history fails \u2192 requiresReasoningContentOnAssistantMessages: true",
  "agent.copy": "Copy to agent",
  "agent.intro": "Complete the reasoning-effort declaration for this model.",
  "agent.factsHeading": "## Target",
  "agent.facts": "- Model: {provider} / {model}\n- Config: {path}\n- Location: {entryPath} ({entryLine})\n- Current levels: {current}\n- Reference levels: {expected}",
  "agent.warningLine": "- endpoint caveat: {warning}",
  "agent.snippetHeading": "Suggested snippet (verify values)",
  "knowledge.glm52": "GLM-5.2 native levels minimal / low / medium / high (Zhipu z.ai deep-thinking docs); the Aliyun Bailian OpenAI-compatible endpoint accepts these values in practice.",
  "knowledge.kimiK3": "Kimi K3 official levels low / high / max (Moonshot thinking-effort docs), consistent with the pi-ai catalog moonshotai entry.",
  "knowledge.unknown": "The knowledge base does not list this model; the template below is ready to edit.",
  "warning.developerRole": "This route is an OpenAI-compatible gateway: pi-ai treats it as standard OpenAI and sends the system prompt with the developer role for models with reasoning enabled, which some gateways reject with a 400 (invalid_parameter_error). Add compat.supportsDeveloperRole: false to the route to send system instead.",
  "yaml.keyComment": "key = DSH level system (off/minimal/low/medium/high/xhigh/max)",
  "yaml.valueComment": "value = the spelling that endpoint uses; a level you leave out counts as unsupported",
  "models.automatic": "Auto",
  "models.title": "Reasoning settings",
  "models.mode": "Reasoning",
  "models.inherit": "Auto",
  "models.disabled": "Off",
  "models.custom": "Custom",
  "models.maximum": "Maximum level",
  "models.invalid": "Model reasoning levels are unavailable. Refresh the model catalog.",
  "settings.effort.title": "Reasoning effort slider",
  "settings.effort.description": "Levels follow the current model.",
  "settings.effort.aria": "Enable reasoning effort slider",
  "settings.palette.title": "Slider style",
  "settings.palette.description": "Applies to the track and pixel field.",
  "settings.palette.aria": "Choose the thinking slider colour",
  "settings.enabled": "Enabled",
  "settings.disabled": "Disabled"
};

// src/client/styles.ts
var CSS = `
:is(.re-settings, .re-model-reasoning, .re-model-root) {
  --sz-16: 16px;
  --sz-24: 24px;
  --sz-32: 32px;
  --sz-40: 40px;
  --sp-0: 0px;
  --sp-4: 4px;
  --sp-8: 8px;
  --sp-12: 12px;
  --sp-16: 16px;
  --sp-24: 24px;
  --sp-32: 32px;
  --r-seg: calc(var(--sz-32) / 2);
  --r-inner: max(0px, calc(var(--r-seg) - var(--sp-4)));
  --ico-first-label: calc((var(--sz-24) - var(--sz-16)) / 2);
  --re-ink: var(--dsw-alias-label-primary);
  --re-muted: var(--dsw-alias-label-secondary);
  --re-quiet: var(--dsw-alias-label-tertiary);
  --re-line: var(--dsw-alias-border-l1);
  --re-base: var(--dsw-alias-bg-layer-1);
  --re-group-bg: color-mix(in srgb, var(--dsw-alias-bg-module-platform, var(--dsw-alias-fill-tertiary)) 45%, var(--re-base));
  --re-fill: color-mix(in srgb, var(--re-ink) 6%, transparent);
  --re-hairline: color-mix(in srgb, var(--re-ink) 5%, transparent);
  box-sizing: border-box;
  min-width: 0;
  color: var(--re-ink);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: start;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) * { box-sizing: border-box; }
:is(.re-settings, .re-model-reasoning, .re-model-root) :where(button) {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: var(--sp-4);
  height: var(--sz-32);
  min-width: 0;
  margin: 0;
  padding: 0 var(--sp-8);
  border: 0;
  border-radius: var(--sp-8);
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) :where(button:enabled:hover) { background-color: var(--re-fill); }
:is(.re-settings, .re-model-reasoning, .re-model-root) :is(button, input):focus-visible {
  outline: 2px solid var(--re-ink);
  outline-offset: 1px;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) :is(button:disabled, [aria-disabled=true]) {
  opacity: .5;
  cursor: default;
}
.re-settings, .re-model-reasoning { width: 100%; container-type: inline-size; }
.re-settings { padding-block: var(--sp-12); }
/* DSH defaults to a superellipse, including generated content. Scope true circles to this slot. */
.re-segment, .re-segment .re-segment-item, .re-palette-trigger, .re-palette-picker,
.re-palette-picker button, .re-palette-swatch::after, .re-custom-palette::after,
:is(.re-setting-control, .re-team-row) [role=switch],
:is(.re-setting-control, .re-team-row) [role=switch] > span { corner-shape: round; }
.re-model-reasoning { margin: 0; padding: 0; border: 0; }
.re-model-heading { padding: var(--sp-24) 0 var(--sp-8); font: inherit; font-weight: 600; }
.re-group {
  border-radius: var(--r-seg);
  padding: var(--sp-4);
  background: var(--re-group-bg);
  border: 1px solid var(--re-line);
}
.re-setting-row {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-16);
  padding: var(--sp-8) var(--sp-12);
  min-width: 0;
  min-height: calc(var(--sz-32) + var(--sp-16));
  border-radius: var(--r-inner);
}
.re-setting-row + .re-setting-row::before {
  content: "";
  position: absolute;
  inset: 0 var(--sp-12) auto;
  border-top: 1px solid var(--re-line);
}
.re-setting-copy, .re-setting-title { min-width: 0; overflow-wrap: anywhere; }
.re-setting-title { font-size: 14px; font-weight: 500; line-height: var(--sz-24); }
.re-setting-description { font-size: 12px; line-height: var(--sz-16); color: var(--re-quiet); }
.re-setting-control { display: flex; flex: none; align-items: center; }
.re-setting-control [role=switch], .re-team-row [role=switch] {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex: none;
  width: var(--sz-40);
  height: var(--sz-24);
  padding: var(--sp-4);
  border: 0;
  border-radius: var(--r-inner);
  background-color: var(--dsw-alias-fill-secondary, var(--re-fill));
}
.re-setting-control [role=switch][aria-checked=true], .re-team-row [role=switch][aria-checked=true] { background-color: var(--re-ink); }
:is(.re-setting-control, .re-team-row) [role=switch] > span {
  display: block;
  width: var(--sz-16);
  height: var(--sz-16);
  border-radius: calc(var(--r-inner) - var(--sp-4));
  background: var(--re-base);
  transform: translateX(0);
}
:is(.re-setting-control, .re-team-row) [role=switch][aria-checked=true] > span { transform: translateX(var(--sz-16)); }

.re-colours { justify-content: flex-start; gap: var(--sp-8); }
.re-palette { display: flex; align-items: center; height: var(--sz-32); min-width: 0; }
.re-palette .re-palette-trigger {
  height: var(--sz-24);
  gap: var(--sp-8);
  border-radius: var(--r-inner);
  color: var(--re-quiet);
  font-size: 12px;
  white-space: nowrap;
}
.re-palette-trigger[aria-expanded=true], .re-palette-picker[hidden] { display: none; }
.re-bars { display: inline-flex; gap: 2px; }
.re-bars i { background: var(--re-colour); width: 3px; height: var(--sp-12); border-radius: 2px; }
.re-bars i:first-child { opacity: .28; }
.re-bars i:nth-child(2) { opacity: .62; }
.re-segment, .re-palette-picker {
  display: inline-flex;
  align-items: center;
  padding: var(--sp-4);
  border-radius: var(--r-seg);
  height: var(--sz-32);
  background: var(--re-fill);
}
.re-palette-picker, .re-palette-picker [role=radiogroup] { display: flex; gap: var(--sp-4); align-items: center; }
.re-palette-picker svg, .re-chevron { width: var(--sz-16); height: var(--sz-16); flex: none; }
.re-palette-picker button, .re-segment .re-segment-item {
  height: var(--sz-24);
  border-radius: var(--r-inner);
  border: 1px solid transparent;
  color: var(--re-muted);
}
.re-segment { min-width: 0; flex: none; }
.re-segment .re-segment-item { flex: 1 0 auto; padding: 0 var(--sp-8); white-space: nowrap; }
.re-palette-picker button { flex: none; width: var(--sz-24); padding: 0; }
:is(.re-palette-picker,.re-segment) button[aria-checked=true] {
  color: var(--re-ink);
  background-color: var(--re-base);
  border-color: var(--re-hairline);
}
.re-tray-divider { height: var(--sp-12); width: 1px; background: var(--re-line); }
.re-palette-swatch::after, .re-custom-palette[aria-checked=true]::after {
  content: "";
  width: var(--sp-12);
  height: var(--sp-12);
  border-radius: 50%;
  background: var(--re-dot, var(--re-colour));
}
@container (max-width: 400px) {
  .re-colours { padding-inline: var(--sp-8); gap: var(--sp-4); }
  .re-segment .re-segment-item { padding-inline: var(--sp-4); font-size: 12px; }
}
@container (max-width: 380px) {
  .re-colours .re-setting-title { font-size: 13px; }
  .re-palette-picker, .re-palette-picker [role=radiogroup] { gap: 0; }
}
@container (max-width: 320px) {
  .re-colours[data-open=true] .re-setting-title { display: none; }
  .re-colours[data-open=true] { padding-inline: 0; }
  .re-model-reasoning .re-setting-row { gap: var(--sp-4); padding-inline: var(--sp-4); }
}

.re-model-root { position: relative; display: inline-flex; }
.re-model-trigger { max-width: min(224px, 40vw); font-size: 12px; }
.re-model-trigger[aria-expanded=true] { background: var(--re-fill); }
.re-model-trigger .re-chevron { color: var(--re-muted); transform: rotate(90deg); }
.re-model-trigger[aria-expanded=true] .re-chevron { transform: rotate(-90deg); }
.re-model-name, .re-model-row-name, .re-model-option-name, .re-model-provider, .re-model-row-effort, .re-model-effort {
  display: block;
  min-width: 0;
  overflow: clip;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.re-model-effort, .re-model-row-effort { flex-shrink: 0; max-width: 42%; color: var(--re-muted); }
.re-model-menu {
  position: absolute;
  right: 0;
  bottom: calc(100% + var(--sp-8));
  z-index: 1200;
  width: min(216px, var(--re-menu-width, calc(100vw - var(--sp-24))));
  translate: var(--re-menu-x, 0px) var(--re-menu-y, 0px);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--r-seg);
  padding: var(--sp-4);
  background: var(--dsw-alias-bg-layer-2, var(--re-base));
  color: var(--re-ink);
}
.re-model-pane, .re-model-content, .re-model-body { min-width: 0; }
.re-model-back, .re-cap-open, .re-model-row { line-height: var(--sz-24); }
.re-model-row, .re-model-option, .re-subhead, .re-guide-nav, .re-team-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-8);
  width: 100%;
}
.re-model-row {
  padding: var(--sp-4) var(--sp-8);
  gap: var(--sp-4);
  border-radius: var(--r-inner);
  position: relative;
}
.re-model-row::before {
  content: "";
  position: absolute;
  inset: 0 var(--sp-8) auto;
  border-top: 1px solid var(--re-line);
}
.re-model-row-name { flex: 1; text-align: start; }
.re-model-row-effort, .re-model-provider, .re-model-status, .re-model-error, .re-model-reasoning [role=alert] {
  font-size: 12px;
  line-height: var(--sz-16);
}
.re-model-status, .re-model-error, .re-model-reasoning [role=alert] {
  color: var(--re-muted);
  margin: 0;
  padding: var(--sp-8);
  white-space: normal;
  overflow-wrap: anywhere;
}
.re-model-error, .re-model-reasoning [role=alert], .re-adapt-warning {
  color: var(--dsw-alias-state-danger-primary, var(--dsw-alias-label-primary));
}
.re-model-back { padding: 0; color: var(--re-muted); gap: 0; }
.re-subhead { padding-inline-end: var(--sp-8); font-weight: 500; }
.re-model-option { padding: var(--sp-4) var(--sp-8); border-radius: var(--r-inner); text-align: start; }
.re-model-list .re-model-option { height: auto; min-height: var(--sz-40); }
.re-model-option-copy { display: block; min-width: 0; }
.re-model-provider { color: var(--re-muted); }
.re-model-check { flex: none; width: var(--sz-16); text-align: center; }
.re-model-option[aria-checked=true] { background: var(--re-fill); font-weight: 500; }
.re-search {
  width: 100%;
  height: var(--sz-32);
  border: 1px solid var(--re-line);
  border-radius: var(--sp-8);
  margin-bottom: var(--sp-4);
  padding: 0 var(--sp-8);
  text-align: center;
  color: inherit;
  background: var(--re-base);
  font: inherit;
}
.re-pager { display: flex; align-items: center; justify-content: center; gap: var(--sp-4); font-size: 12px; color: var(--re-muted); font-variant-numeric: tabular-nums; }
.re-pager button { width: var(--sz-24); height: var(--sz-24); padding: 0; }
.re-pager span { min-width: var(--sz-40); text-align: center; }
.re-team-row {
  padding: var(--sp-8);
  line-height: var(--sz-24);
  white-space: normal;
}
.re-team-short { display: none; }
.re-model-menu .re-budget-trigger {
  display: flex;
  float: right;
  height: var(--sz-24);
  position: relative;
  z-index: 1;
  padding: 0 var(--sp-4);
  margin: var(--sp-4) var(--sp-4) 0 0;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.re-budget-current { white-space: nowrap; color: var(--re-muted); }
.re-budget-trigger ~ .re-model-content .re-depth-header { flex-wrap: wrap; min-height: var(--sz-24); }
.re-budget-trigger ~ .re-model-content .re-depth-header .re-depth-label { display: none; }
.re-budget-trigger ~ .re-model-content .re-model-body > .re-model-status:first-child { display: flow-root; }

.re-model-menu[data-guidance-card]:not(:has(.re-budget-pane, .re-model-error)) {
  height: 128px;
  display: flex;
  flex-direction: column;
}
.re-model-menu[data-guidance-card] > .re-budget-trigger { position: absolute; top: 0; right: var(--sp-4); }
.re-adapt-heading { padding-inline: var(--sp-8); line-height: var(--sz-24); font-weight: 600; }
.re-model-menu[data-guidance-card] .re-model-content { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.re-model-menu[data-guidance-card] .re-model-body {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
  min-height: var(--sz-24);
  padding-inline: var(--sp-8);
}
.re-model-menu[data-guidance-card] .re-model-body:has(.re-model-error) { flex-wrap: wrap; }
.re-model-menu[data-guidance-card] .re-team-row { padding: 0; font-size: 12px; line-height: var(--sz-16); }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row { width: auto; flex: none; gap: var(--sp-4); }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row .re-team-full { display: none; }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row .re-team-short { display: inline; }
.re-model-menu[data-guidance-expanded]:not(:has(.re-budget-pane, .re-model-error)) { height: 280px; }
.re-adapt-open-row, .re-adapt-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--sp-8);
  padding-inline: var(--sp-4);
}
.re-model-menu :is(.re-adapt-actions,.re-adapt-open-row) > button {
  width: 100%;
  min-width: 0;
  height: var(--sz-32);
  padding: 0 var(--sp-4);
  border-radius: var(--sp-8);
  font-size: 12px;
  white-space: nowrap;
}
.re-model-menu [data-re-variant=primary] { background: var(--re-ink); color: var(--re-base); }
.re-model-menu [data-re-variant=outline] { border: 1px solid var(--dsw-alias-border-l2); }
.re-guide { padding-inline: var(--sp-8); }
.re-guide-page { margin-top: var(--sp-4); overflow: clip; }
.re-guide-text {
  height: 192px;
  column-count: 1;
  column-gap: 0;
  column-fill: auto;
  white-space: normal;
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: var(--sz-16);
  color: var(--re-muted);
}
.re-adapt > * { margin: 0 0 var(--sp-8); }
.re-adapt-switches { padding-inline-start: var(--sp-16); list-style: disc; }
.re-adapt-steps span { display: block; }
.re-adapt-yaml, .re-adapt-steps code { font-size: inherit; line-height: inherit; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--re-ink); }
.re-adapt-panel-line, .re-adapt-label { color: var(--re-ink); font-weight: 600; }
.re-adapt-arrow { margin-inline-end: var(--sp-4); }
@media (prefers-reduced-motion: no-preference) {
  :is(.re-setting-control, .re-team-row) [role=switch] > span { transition: transform 150ms ease; }
  .re-palette-picker:not([hidden]) { animation: re-reveal 140ms ease-out; transform-origin: left center; }
  @keyframes re-reveal { from { opacity: 0; transform: scaleX(.92); } }
}
`;

// src/client/palettes.ts
var DEFAULT_PALETTE_ID = "upstream";
var PALETTES = [
  {
    id: "upstream",
    labelKey: "palette.upstream",
    swatch: "#4d70ff",
    hue: null,
    dark: [],
    lightBg: "",
    lightFill: [],
    topFill: [],
    rot: 0,
    glow: "",
    accent: "#4d70ff"
  },
  {
    id: "violet",
    labelKey: "palette.violet",
    swatch: "#7a2ec4",
    hue: "hsl(275 100% 55%)",
    dark: ["#0a0514", "#160a2b", "#2c1152", "#4a1c86", "#7a2ec4"],
    lightBg: "#f3e8ff",
    lightFill: ["#ffffff", "#f0e4ff", "#c9a3f5", "#8b46d9"],
    topFill: ["#ffffff", "#e6d4ff", "#a877e8", "#5c1fa8"],
    rot: 40,
    glow: "122, 46, 196",
    accent: "#7a2ec4"
  },
  {
    id: "ice",
    labelKey: "palette.ice",
    swatch: "#1f8fc7",
    hue: "hsl(202 100% 50%)",
    dark: ["#02080f", "#06182b", "#0b2f56", "#155a91", "#1f8fc7"],
    lightBg: "#e5f2ff",
    lightFill: ["#ffffff", "#e4f4ff", "#a9d8f7", "#3f97d6"],
    topFill: ["#ffffff", "#d9efff", "#79c0ea", "#0760ad"],
    rot: -33,
    glow: "31, 143, 199",
    accent: "#1f8fc7"
  },
  {
    id: "cyan",
    labelKey: "palette.cyan",
    swatch: "#1aa392",
    hue: "hsl(172 100% 45%)",
    dark: ["#020c0b", "#06201f", "#0b3d3a", "#137066", "#1aa392"],
    lightBg: "#e2fbf7",
    lightFill: ["#ffffff", "#e2fbf7", "#a4ecdf", "#38b8a6"],
    topFill: ["#ffffff", "#d6f7f1", "#6fd3c4", "#057a6b"],
    rot: -63,
    glow: "26, 163, 146",
    accent: "#1aa392"
  },
  {
    id: "green",
    labelKey: "palette.green",
    swatch: "#1fa055",
    hue: "hsl(140 100% 45%)",
    dark: ["#030a05", "#071a0e", "#0c3a20", "#146b3a", "#1fa055"],
    lightBg: "#e4fbea",
    lightFill: ["#ffffff", "#e4fbea", "#a8f0c1", "#3fbe76"],
    topFill: ["#ffffff", "#d8f7e2", "#77d69c", "#087a41"],
    rot: -95,
    glow: "31, 160, 85",
    accent: "#1fa055"
  },
  {
    id: "amber",
    labelKey: "palette.amber",
    swatch: "#cc8420",
    hue: "hsl(38 100% 52%)",
    dark: ["#0d0702", "#241405", "#4d2a0a", "#8f5212", "#cc8420"],
    lightBg: "#fff4e2",
    lightFill: ["#ffffff", "#fff4e2", "#f7dba9", "#d69a3f"],
    topFill: ["#ffffff", "#fff0d4", "#eac179", "#ad6a07"],
    rot: 163,
    glow: "204, 132, 32",
    accent: "#cc8420"
  },
  {
    id: "rose",
    labelKey: "palette.rose",
    swatch: "#cc1f78",
    hue: "hsl(325 100% 50%)",
    dark: ["#0d0209", "#240618", "#4d0b30", "#911456", "#cc1f78"],
    lightBg: "#ffe4f1",
    lightFill: ["#ffffff", "#ffe4f1", "#f7a9d0", "#d63f8f"],
    topFill: ["#ffffff", "#ffd9ea", "#ea79b3", "#ad0763"],
    rot: 90,
    glow: "204, 31, 120",
    accent: "#cc1f78"
  }
];
var BY_ID = new Map(PALETTES.map((palette) => [palette.id, palette]));
function paletteOrDefault(id) {
  return BY_ID.get(id) ?? BY_ID.get(DEFAULT_PALETTE_ID);
}
function paletteCss() {
  return PALETTES.filter((palette) => palette.hue !== null).map((palette) => '.re-effort[data-palette="' + palette.id + '"] { --re-accent: ' + palette.accent + "; }").join("\n");
}

// src/client/pixel-styles.ts
var PIXEL_CSS = paletteCss() + `
.re-depth-slider, .re-depth-track, .re-depth-canvas, .re-depth-thumb { corner-shape: round; }
.re-depth { min-width: 0; padding: var(--sp-4) var(--sp-8); }
.re-depth-header, .re-depth-speed { display: flex; align-items: center; gap: var(--sp-4); }
.re-depth-header { line-height: var(--sz-24); }
.re-depth-label, .re-depth-mapping { color: var(--re-muted); }
.re-depth-value { font-weight: 600; }
.re-depth-speed { justify-content: space-between; margin-block: var(--sp-4) var(--sp-8); font-size: 12px; line-height: var(--sz-16); color: var(--re-quiet); }
.re-depth-slider { position: relative; height: var(--sz-24); border-radius: var(--r-inner); isolation: isolate; }
.re-depth-track, .re-depth-canvas { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: inherit; pointer-events: none; }
.re-depth-track { background-color: var(--re-accent); outline: 1px solid var(--re-line); outline-offset: -1px; }
.re-depth-canvas[hidden] { display: none; }
.re-depth-thumb {
  position: absolute;
  z-index: 2;
  top: var(--sp-4);
  left: var(--re-progress);
  width: var(--sz-16);
  height: var(--sz-16);
  transform: translateX(calc(var(--sp-4) - var(--re-progress) * 1.5));
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: calc(var(--r-inner) - var(--sp-4));
  background: var(--re-base);
  pointer-events: none;
}
.re-depth-input {
  position: absolute;
  z-index: 3;
  inset: calc(-1 * var(--sp-4)) 0;
  width: 100%;
  height: var(--sz-32);
  padding: 0;
  margin: 0;
  opacity: 0;
  cursor: grab;
  touch-action: pan-y;
}
.re-depth-input:active { cursor: grabbing; }
.re-depth-input:disabled { cursor: wait; }
.re-depth-slider:has(.re-depth-input:focus-visible) { outline: 2px solid var(--re-ink); outline-offset: 1px; }
.re-effort-sr { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: clip; }
.re-model-menu[data-guidance-card] .re-depth { padding: 0; flex: 1; }
.re-model-menu[data-guidance-card] :is(.re-depth-header, .re-depth-speed) { display: none; }
.re-model-menu[data-guidance-card] .re-depth-input { inset-block: 0; height: var(--sz-24); }
@media (prefers-reduced-motion: no-preference) {
  .re-depth:not(.is-dragging) .re-depth-thumb { transition: left 160ms ease, transform 160ms ease; }
}
`;

// src/client/controls.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function Chevron({ back = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "re-chevron", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: back ? "M10 3.5L5.5 8 10 12.5" : "M6 3.5L10.5 8 6 12.5" }) });
}
function Back({ t, onClick, label, title, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "re-model-back " + className, "aria-label": label, title, onClick, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chevron, { back: true }),
    t("nav.back")
  ] });
}
function Pager({ page, total, go, t }) {
  if (total < 2) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "re-pager", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        "aria-label": t("nav.prev"),
        "aria-disabled": page === 0,
        onClick: () => page > 0 && go(page - 1),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chevron, { back: true })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { "aria-live": "polite", children: [
      page + 1,
      " / ",
      total
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        "aria-label": t("nav.next"),
        "aria-disabled": page === total - 1,
        onClick: () => page < total - 1 && go(page + 1),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chevron, {})
      }
    )
  ] });
}
function Choices({ items, t, label, className, busy, search, empty, segmented = false }) {
  const [filter, setFilter] = (0, import_react.useState)("");
  const [start, setStart] = (0, import_react.useState)(() => Math.max(0, items.findIndex((item) => item.selected)));
  const group = (0, import_react.useRef)(null);
  const pendingFocus = (0, import_react.useRef)(null);
  const searchable = search && items.length > 12;
  const term = searchable ? filter.trim().toLowerCase() : "";
  const options = term ? items.filter((item) => [item.label, item.detail, item.id].some((value) => value?.toLowerCase().includes(term))) : items;
  const size = 5;
  const total = Math.ceil(options.length / size);
  const page = Math.max(0, Math.min(Math.floor(start / size), total - 1));
  const offset = page * size;
  const visible = options.slice(offset, offset + size);
  const active = visible.find((item) => item.selected && !item.disabled) ?? visible.find((item) => !item.disabled);
  (0, import_react.useLayoutEffect)(() => {
    if (pendingFocus.current === null) return;
    group.current?.querySelectorAll("[role=radio]")[pendingFocus.current]?.focus();
    pendingFocus.current = null;
  });
  const navigate = (event, index) => {
    if (!["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    if (!segmented && event.key === "ArrowLeft") return;
    event.preventDefault();
    event.stopPropagation();
    if (busy || !options.some((item) => !item.disabled)) return;
    const step = ["ArrowUp", "ArrowLeft", "End"].includes(event.key) ? -1 : 1;
    let next = event.key === "Home" ? -1 : event.key === "End" ? 0 : index;
    do {
      next = (next + step + options.length) % options.length;
    } while (options[next].disabled);
    if (Math.floor(next / size) === page) {
      group.current?.querySelectorAll("[role=radio]")[next % size]?.focus();
    } else pendingFocus.current = next % size;
    setStart(next);
    if (segmented && !options[next].selected) options[next].onChoose();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    searchable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "input",
      {
        className: "re-search",
        "aria-label": search,
        placeholder: search,
        value: filter,
        onChange: (e) => {
          setFilter(e.target.value);
          setStart(0);
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: group, className: segmented ? "re-segment" : className, role: "radiogroup", "aria-label": label, children: visible.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        className: segmented ? "re-segment-item" : "re-model-option",
        role: "radio",
        title: item.title ?? item.label,
        "aria-checked": item.selected,
        tabIndex: item === active ? 0 : -1,
        disabled: busy || item.disabled,
        onKeyDown: (event) => navigate(event, offset + i),
        onClick: () => {
          if (!segmented || !item.selected) item.onChoose();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "re-model-option-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "re-model-option-name", children: item.label }),
            item.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "re-model-provider", children: item.detail })
          ] }),
          !segmented && item.selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "re-model-check", "aria-hidden": "true", children: "\u2713" })
        ]
      },
      item.id
    )) }),
    !visible.length && empty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", className: "re-model-status", children: empty }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, { page, total, go: (n) => setStart(n * size), t })
  ] });
}
function GuidePages({ t, children, back }) {
  const text = (0, import_react.useRef)(null);
  const [page, setPage] = (0, import_react.useState)(0);
  const [total, setTotal] = (0, import_react.useState)(1);
  (0, import_react.useLayoutEffect)(() => {
    const node = text.current;
    if (!node) return;
    const measure = () => {
      const count = Math.max(1, Math.round(node.scrollWidth / Math.max(1, node.clientWidth)));
      setTotal(count);
      setPage((p) => Math.min(p, count - 1));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [children]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "re-guide", onKeyDown: (event) => {
    const step = ["ArrowRight", "PageDown"].includes(event.key) ? 1 : ["ArrowLeft", "PageUp"].includes(event.key) ? -1 : 0;
    if (step) {
      event.preventDefault();
      event.stopPropagation();
      setPage((p) => Math.max(0, Math.min(total - 1, p + step)));
    }
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "re-guide-nav", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { t, onClick: back, className: "re-adapt-cancel", label: t("guidance.collapse") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, { t, page, total, go: setPage })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "re-guide-page", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "re-guide-text", ref: text, style: { transform: "translateX(" + -100 * page + "%)" }, children }) })
  ] });
}

// src/client/model-settings.tsx
var import_react2 = require("react");

// src/client/model-capabilities.ts
var capabilityLevels = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
function settingsObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function capabilityMap(value) {
  return Object.fromEntries(Object.entries(settingsObject(value) ?? {}).filter(
    (entry) => typeof entry[1] === "string" || entry[1] === null
  ));
}
function validCapability(value) {
  if (value === void 0 || value === false) return true;
  const object = settingsObject(value);
  if (object === void 0) return false;
  const entries = Object.entries(object);
  return entries.some(([level]) => level !== "off") && entries.every(([level, wire]) => capabilityLevels.some((item) => item === level) && (typeof wire === "string" ? wire.trim().length > 0 : level === "off" && wire === null));
}
function withCapability(model, value) {
  const next = { ...model };
  if (value === void 0) delete next.reasoningEfforts;
  else next.reasoningEfforts = value;
  return next;
}

// src/client/model-settings.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function registerModelSettings(ctx) {
  ctx.slots.inject("settings.models.model-fields", () => ctx.slots.register({
    name: "settings.models.model-fields",
    key: "llm-pi-ai",
    locale: NS
  }, ModelReasoningSettings));
}
function ModelReasoningSettings({ model, inherited, position, disabled, onChange, t }) {
  const value = model.reasoningEfforts;
  const mode = value === void 0 ? "inherit" : value === false ? "disabled" : "custom";
  const map = capabilityMap(value);
  const [confirmed, setConfirmed] = (0, import_react2.useState)(() => capabilityMap(value));
  const lastCustom = (0, import_react2.useRef)(void 0);
  const supported = { ...capabilityMap(inherited.reasoningEfforts), ...confirmed, ...map };
  const canCustomize = validCapability(supported);
  const maximum = capabilityLevels.filter((level) => level !== "off" && Object.hasOwn(map, level)).at(-1) ?? "";
  const change = (next) => onChange(withCapability(model, next));
  const changeSupported = (next, cap = maximum) => {
    setConfirmed(next);
    const index = cap === "" ? capabilityLevels.length : capabilityLevels.indexOf(cap);
    change(Object.fromEntries(Object.entries(next).filter(([level]) => capabilityLevels.indexOf(level) <= index)));
  };
  const [open, setOpen] = (0, import_react2.useState)(false);
  const root = (0, import_react2.useRef)(null);
  const wasOpen = (0, import_react2.useRef)(false);
  const editing = open && mode === "custom" && !disabled;
  (0, import_react2.useLayoutEffect)(() => {
    if (editing) root.current?.querySelector('[role=radio][tabindex="0"]')?.focus();
    else if (wasOpen.current) root.current?.querySelector(".re-cap-open")?.focus();
    wasOpen.current = editing;
  }, [editing]);
  const modes = ["inherit", "disabled", "custom"].map((next) => ({
    id: next,
    selected: mode === next,
    disabled: next === "custom" && !canCustomize,
    label: t(next === "inherit" ? "models.inherit" : next === "disabled" ? "models.disabled" : "models.custom"),
    onChoose: () => {
      if (mode === "custom") lastCustom.current = map;
      if (next === "custom") {
        const restored = capabilityMap(lastCustom.current ?? inherited.reasoningEfforts);
        if (!validCapability(restored)) return;
        setConfirmed(restored);
        change(restored);
      } else change(next === "inherit" ? void 0 : false);
    }
  }));
  const caps = capabilityLevels.filter((level) => level !== "off" && Object.hasOwn(supported, level)).map((level) => ({
    id: level,
    label: level,
    selected: maximum === level,
    onChoose: () => {
      changeSupported(supported, level);
      setOpen(false);
    }
  }));
  const capLabel = t("models.maximum") + " " + position;
  const modeLabel = t("models.mode") + " " + position;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "fieldset",
    {
      ref: root,
      className: "re-model-reasoning",
      disabled,
      "aria-label": modeLabel,
      onKeyDown: (event) => {
        if (editing && event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("legend", { className: "re-model-heading", children: t("models.title") }),
        editing ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Back, { t, onClick: () => setOpen(false) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "re-group", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Choices, { items: caps, t, label: capLabel, className: "re-cap-list" }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "re-group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "re-setting-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "re-setting-title", children: t("models.mode") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Choices, { t, items: modes, label: modeLabel, segmented: true })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "re-setting-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "re-setting-title", children: t("models.maximum") }),
            mode === "custom" && maximum && caps.length > 1 && caps.length <= 4 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Choices, { t, items: caps, label: capLabel, segmented: true }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                className: "re-cap-open",
                "aria-label": capLabel,
                disabled: mode !== "custom" || !caps.length || caps.length === 1 && !!maximum,
                onClick: () => setOpen(true),
                children: [
                  mode === "disabled" ? "\u2014" : maximum || t("models.automatic"),
                  mode === "custom" && caps.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Chevron, {})
                ]
              }
            )
          ] })
        ] }),
        !validCapability(value) ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { role: "alert", children: t("models.invalid") }) : null
      ]
    }
  );
}

// src/client/pixel-theme.js
var DEFAULT_COLOR = "#9864db";
var parseHex = (hex) => [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16));
function rgbToHsl(rgb) {
  const [r, g, b] = rgb.map((value) => value / 255);
  const high = Math.max(r, g, b), low = Math.min(r, g, b);
  const delta = high - low, lightness = (high + low) / 2;
  if (!delta) return [0, 0, lightness];
  const saturation = delta / (1 - Math.abs(2 * lightness - 1));
  const hue = high === r ? ((g - b) / delta + 6) % 6 : high === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return [hue * 60, saturation, lightness];
}
function hslToRgb([h, s, l]) {
  const hue = (h % 360 + 360) % 360 / 60;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const x = chroma * (1 - Math.abs(hue % 2 - 1));
  const m = l - chroma / 2;
  const components = hue < 1 ? [chroma, x, 0] : hue < 2 ? [x, chroma, 0] : hue < 3 ? [0, chroma, x] : hue < 4 ? [0, x, chroma] : hue < 5 ? [x, 0, chroma] : [chroma, 0, x];
  return components.map((value) => Math.round((value + m) * 255));
}
function makePixelPalette(hex) {
  const [hue, saturation, lightness] = rgbToHsl(parseHex(hex));
  const chroma = Math.min(0.9, saturation * 1.08);
  const deep = Math.max(0.3, Math.min(0.48, lightness * 0.86));
  const tone = (light, strength = 1) => hslToRgb([hue, chroma * strength, light]);
  return {
    leftColor: tone(0.83, 0.84),
    deepViolet: tone(deep),
    deepMid: tone(deep + 0.055),
    midPurple: tone(deep + 0.11),
    softMid: tone(deep + 0.16),
    softLilac: tone(0.71, 0.9),
    paleCool: tone(0.77, 0.86),
    highlightColor: tone(0.82, 0.8),
    peakColor: tone(0.91, 0.76)
  };
}

// src/client/pixel-field.js
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var smoothstep = (edge0, edge1, value) => {
  const x = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return x * x * (3 - 2 * x);
};
var mix = (from, to, amount) => from + (to - from) * amount;
var mixColor = (from, to, amount) => `rgb(${Math.round(mix(from[0], to[0], amount))} ${Math.round(mix(from[1], to[1], amount))} ${Math.round(mix(from[2], to[2], amount))})`;
var PixelField = class {
  constructor(canvas, reducedMotion) {
    this._canvas = canvas;
    this._reducedMotion = reducedMotion;
    this._palette = makePixelPalette(DEFAULT_COLOR);
    this._isMax = false;
    this._frame = null;
    this._reveal = 0;
    this._maxStartedAt = 0;
    this._lastFrame = 0;
    this._seed = Math.random() * 1e4;
    this._tick = (time) => {
      this._frame = null;
      if (!this._isMax || document.hidden || this._reducedMotion.matches) return;
      this._lastFrame = time;
      this._reveal = smoothstep(0, 1, (Date.now() - this._maxStartedAt) / 1e3);
      this._drawPixelField(Date.now());
      this._frame = requestAnimationFrame(this._tick);
    };
    this.resize();
  }
  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this._canvas.width = Math.round((this._canvas.parentElement?.clientWidth || 0) * ratio);
    this._canvas.height = Math.round((this._canvas.parentElement?.clientHeight || 0) * ratio);
    this._buildPixelGrid();
    this._drawPixelField(Date.now());
  }
  setColor(hex) {
    this._palette = makePixelPalette(hex);
    this._drawPixelField(Date.now());
  }
  setActive(active) {
    if (active === this._isMax) return;
    this._isMax = active;
    this._maxStartedAt = Date.now();
    this._reveal = this._reducedMotion.matches ? 1 : 0;
    this.sync();
  }
  sync() {
    if (this._frame !== null) cancelAnimationFrame(this._frame);
    this._frame = null;
    this._canvas.hidden = !this._isMax;
    this._canvas.dataset.animation = "stopped";
    this._drawPixelField(Date.now());
    if (!this._isMax || document.hidden) return;
    if (this._reducedMotion.matches) {
      this._reveal = 1;
      this._drawPixelField(Date.now());
      this._canvas.dataset.animation = "reduced-motion";
      return;
    }
    this._canvas.dataset.animation = "running";
    this._frame = requestAnimationFrame(this._tick);
  }
  _buildPixelGrid() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = this._canvas.width / ratio;
    const height = this._canvas.height / ratio;
    if (width <= 0 || height <= 0) {
      this._pixelGrid = [];
      return;
    }
    const rows = 8;
    const cell = height / rows;
    const gap = 0.18;
    const columns = Math.ceil(width / cell);
    const cells = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const x = column * cell;
        const y = row * cell;
        const nX = (x + cell * 0.5) / width;
        cells.push({
          x,
          y,
          row,
          column,
          nX,
          base: Math.abs(Math.sin(column * 12.9898 + row * 78.233 + this._seed) * 43758.5453) % 1,
          tempo: Math.abs(Math.sin(column * 7.13 + row * 19.41 + this._seed) * 19341.731) % 1,
          phase: Math.abs(Math.sin(column * 31.17 + row * 11.93 + this._seed) * 28437.123) % 1,
          chroma: Math.abs(Math.sin(column * 9.47 + row * 67.13 + this._seed) * 15823.917) % 1,
          purple: 0.72,
          intensity: 0.82,
          depth: 0.5
        });
      }
    }
    this._pixelGrid = cells;
    this._pixelCell = cell;
    this._pixelGap = gap;
    this._pixelRows = rows;
  }
  _drawPixelField(time) {
    const context = this._canvas.getContext("2d");
    if (!context || !this._canvas.width || !this._canvas.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = this._canvas.width / ratio;
    const height = this._canvas.height / ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    if (!this._isMax) return;
    const reveal = this._reducedMotion.matches ? 1 : this._reveal;
    const frontier = 1 - reveal;
    const cells = this._pixelGrid || [];
    const cell = this._pixelCell || height / 8;
    const gap = this._pixelGap ?? 0.18;
    const elapsed = this._reducedMotion.matches ? 1600 : Math.max(0, time - this._maxStartedAt);
    const leftColor = this._palette.leftColor;
    const deepViolet = this._palette.deepViolet;
    const deepMid = this._palette.deepMid;
    const midPurple = this._palette.midPurple;
    const softMid = this._palette.softMid;
    const softLilac = this._palette.softLilac;
    const paleCool = this._palette.paleCool;
    const highlightColor = this._palette.highlightColor;
    const peakColor = this._palette.peakColor;
    const tones = [
      deepViolet,
      deepViolet,
      deepMid,
      deepMid,
      midPurple,
      midPurple,
      midPurple,
      softMid,
      softMid,
      softLilac,
      paleCool
    ];
    const flowDuration = 4e3;
    const rawFlow = elapsed / flowDuration;
    const flowCycle = Math.floor(rawFlow);
    const easedFlow = flowCycle + smoothstep(0, 1, rawFlow - flowCycle);
    context.save();
    context.beginPath();
    if (typeof context.roundRect === "function") {
      context.roundRect(0, 0, width, height, height / 2);
    } else {
      context.rect(0, 0, width, height);
    }
    context.clip();
    for (const c of cells) {
      const { x, y, row, nX, base, tempo, phase, chroma, purple, intensity, depth } = c;
      const revealAlpha = smoothstep(frontier - 0.1, frontier + 0.07, nX);
      if (revealAlpha <= 2e-3) continue;
      const period = 650 + tempo * 1150;
      const localTime = elapsed + phase * period;
      const cycle = Math.floor(localTime / period);
      const cycleProgress = localTime % period / period;
      const cycleHash = Math.abs(
        Math.sin(c.column * 17.17 + row * 41.73 + cycle * 13.11 + this._seed) * 24634.6345
      ) % 1;
      const widthHash = Math.abs(
        Math.sin(c.column * 5.37 + row * 29.11 + cycle * 7.43 + this._seed) * 17391.443
      ) % 1;
      const pulseCenter = 0.2 + cycleHash * 0.55;
      const pulseWidth = 0.12 + widthHash * 0.11;
      const pulseDistance = (cycleProgress - pulseCenter) / pulseWidth;
      const pulseEnvelope = Math.exp(-pulseDistance * pulseDistance * 1.45);
      const activeCycle = cycleHash > 0.04 ? 1 : 0.5;
      const irregularFlicker = pulseEnvelope * activeCycle;
      const flowCoordinate = (nX + easedFlow) * 9;
      const flowIndex = Math.floor(flowCoordinate);
      const flowProgress = smoothstep(0, 1, flowCoordinate - flowIndex);
      const flowHashA = Math.abs(
        Math.sin(flowIndex * 18.31 + row * 37.17) * 19283.173
      ) % 1;
      const flowHashB = Math.abs(
        Math.sin((flowIndex + 1) * 18.31 + row * 37.17) * 19283.173
      ) % 1;
      const clusterGate = smoothstep(0.46, 0.84, mix(flowHashA, flowHashB, flowProgress));
      const wavePhase = (nX + easedFlow + row * 0.06 + base * 0.02) * Math.PI * 2;
      const directionalWave = Math.pow(0.5 + 0.5 * Math.cos(wavePhase), 5);
      const directionalFlow = Math.max(clusterGate, directionalWave * 0.62);
      const flowingFlicker = Math.max(
        irregularFlicker * (0.72 + directionalFlow * 0.38),
        directionalFlow * (0.38 + base * 0.28)
      );
      let lightAmount = flowingFlicker;
      const revealGlow = reveal < 0.995 ? Math.exp(-((nX - frontier) ** 2) / 0.012) * (1 - smoothstep(0.7, 1, reveal)) : 0;
      lightAmount = Math.max(lightAmount, revealGlow * (0.4 + base * 0.4));
      const peakHighlight = lightAmount > 0.32 && irregularFlicker > 0.12 && cycleHash > 0.26;
      const hottestHighlight = lightAmount > 0.68 && irregularFlicker > 0.3 && cycleHash > 0.48;
      const highlightAmount = peakHighlight ? 0.74 : clamp(lightAmount * (0.44 + cycleHash * 0.3), 0, 0.64);
      const toneDrift = base * 0.28 + depth * 0.28 + cycleProgress * 0.38 + easedFlow * 0.18 + cycleHash * 0.2 + Math.sin(elapsed * 135e-5 + phase * Math.PI * 2) * 0.14;
      const tonePosition = (toneDrift % 1 + 1) % 1 * tones.length;
      const toneIndex = Math.floor(tonePosition);
      const toneMix = tonePosition - toneIndex;
      const toneA = tones[toneIndex];
      const toneB = tones[(toneIndex + 1) % tones.length];
      const cellTone = [
        mix(toneA[0], toneB[0], toneMix),
        mix(toneA[1], toneB[1], toneMix),
        mix(toneA[2], toneB[2], toneMix)
      ];
      const variedPurple = cellTone.map((channel, index) => mix(deepViolet[index], channel, 0.18 + (1 - depth) * 0.42));
      const colourWeight = clamp(purple + (base - 0.5) * 0.14, 0.14, 1);
      const baseColor = [
        mix(leftColor[0], variedPurple[0], colourWeight),
        mix(leftColor[1], variedPurple[1], colourWeight),
        mix(leftColor[2], variedPurple[2], colourWeight)
      ];
      const color = hottestHighlight ? mixColor(baseColor, peakColor, 0.8) : mixColor(baseColor, highlightColor, highlightAmount);
      const baseOpacity = 0.86 + base * 0.12;
      context.globalAlpha = peakHighlight || hottestHighlight ? revealAlpha * intensity : revealAlpha * intensity * clamp(baseOpacity + flowingFlicker * 0.12, 0, 1);
      context.fillStyle = color;
      context.fillRect(x + gap * 0.5, y + gap * 0.5, cell - gap, cell - gap);
    }
    context.restore();
    context.globalAlpha = 1;
  }
};

// src/client/levels.ts
var RUNGS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
function effortStops(offered) {
  const ids = [...new Set(offered)];
  if (ids.length < 2) return [];
  if (ids.some((id) => !RUNGS.includes(id))) return ids.map((id) => ({ rung: id, send: id }));
  const supported = RUNGS.map((id, index) => ids.includes(id) ? index : -1).filter((index) => index >= 0);
  return RUNGS.map((rung, index) => {
    const closest = supported.reduce((best, next) => Math.abs(next - index) <= Math.abs(best - index) ? next : best);
    return { rung, send: RUNGS[closest] };
  });
}
var LEVEL_NAME_KEYS = /* @__PURE__ */ new Map([
  ["off", "level.off"],
  ["minimal", "level.minimal"],
  ["low", "level.low"],
  ["medium", "level.medium"],
  ["high", "level.high"],
  ["xhigh", "level.xhigh"],
  ["max", "level.ultra"]
]);
function displayLevelName(id, t) {
  const key = LEVEL_NAME_KEYS.get(id);
  return key === void 0 ? id : t(key);
}
function levelsText(ids, t) {
  return ids.length ? ids.map((id) => displayLevelName(id, t)).join(" / ") : t("level.none");
}

// src/client/menu-position.ts
var SETTLE_FRAMES = 20;
var MAX_CHASE_FRAMES = 600;
var CLIPPING_OVERFLOW = /* @__PURE__ */ new Set(["hidden", "auto", "scroll", "clip"]);
function clientBox(el) {
  const rect = el.getBoundingClientRect();
  const left = rect.left + el.clientLeft;
  const top = rect.top + el.clientTop;
  return { left, top, right: left + el.clientWidth, bottom: top + el.clientHeight };
}
function collectClipAncestors(menu) {
  const ancestors = [];
  for (let el = menu.parentElement; el !== null; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (style.display === "contents") continue;
    const x = CLIPPING_OVERFLOW.has(style.overflowX);
    const y = CLIPPING_OVERFLOW.has(style.overflowY);
    if (x || y) ancestors.push({ el, x, y });
  }
  return ancestors;
}
function positionModelMenu(root, menu) {
  const viewport = window.visualViewport;
  let frame = 0;
  let chaseFrames = 0;
  let stableFrames = 0;
  let appliedKey = "";
  let clips = [];
  const viewportBox = () => {
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? document.documentElement.clientWidth;
    const height = viewport?.height ?? window.innerHeight;
    return { left, top, right: left + width, bottom: top + height };
  };
  const visibleBox = () => {
    const box = viewportBox();
    for (const { el, x, y } of clips) {
      const client = clientBox(el);
      if (x && client.right > client.left) {
        box.left = Math.max(box.left, client.left);
        box.right = Math.min(box.right, client.right);
      }
      if (y && client.bottom > client.top) {
        box.top = Math.max(box.top, client.top);
        box.bottom = Math.min(box.bottom, client.bottom);
      }
    }
    return box;
  };
  const geometry = () => {
    const anchor = root.getBoundingClientRect();
    const box = visibleBox();
    const key = `${Math.round(anchor.left)},${Math.round(anchor.top)},${Math.round(anchor.right)},${Math.round(anchor.bottom)},${Math.round(box.left)},${Math.round(box.top)},${Math.round(box.right)},${Math.round(box.bottom)}`;
    return { anchor, box, key };
  };
  const apply2 = ({ anchor, box, key }) => {
    const margin = 12;
    const left = box.left + margin;
    const top = box.top + margin;
    const usableWidth = Math.max(0, box.right - box.left - margin * 2);
    const usableHeight = Math.max(0, box.bottom - box.top - margin * 2);
    const bottom = anchor.top - 8;
    const above = bottom - top;
    menu.style.setProperty("--re-menu-width", `${usableWidth}px`);
    const below = Math.max(0, top + usableHeight - anchor.bottom - 8);
    const placeBelow = menu.offsetHeight > above && below > above;
    const baseLeft = anchor.right - menu.offsetWidth;
    const baseTop = bottom - menu.offsetHeight;
    const x = Math.max(left, Math.min(baseLeft, left + usableWidth - menu.offsetWidth));
    const desiredTop = placeBelow ? anchor.bottom + 8 : baseTop;
    const y = Math.max(top, Math.min(desiredTop, top + usableHeight - menu.offsetHeight));
    menu.style.setProperty("--re-menu-x", `${x - baseLeft}px`);
    menu.style.setProperty("--re-menu-y", `${y - baseTop}px`);
    appliedKey = key;
  };
  const update = () => {
    apply2(geometry());
  };
  const chase = () => {
    frame = 0;
    const current = geometry();
    if (current.key !== appliedKey) {
      apply2(current);
      stableFrames = 0;
    } else {
      stableFrames += 1;
    }
    chaseFrames += 1;
    if (stableFrames >= SETTLE_FRAMES || chaseFrames >= MAX_CHASE_FRAMES) return;
    frame = requestAnimationFrame(chase);
  };
  const startChase = () => {
    stableFrames = 0;
    if (frame !== 0) return;
    chaseFrames = 0;
    frame = requestAnimationFrame(chase);
  };
  const observed = /* @__PURE__ */ new Set();
  const observeOnce = (el) => {
    if (observed.has(el)) return;
    observed.add(el);
    observer.observe(el);
  };
  function onLayoutChange() {
    clips = collectClipAncestors(menu);
    observeOnce(root);
    observeOnce(menu);
    for (const { el } of clips) observeOnce(el);
    update();
    startChase();
  }
  const observer = new ResizeObserver(onLayoutChange);
  onLayoutChange();
  window.addEventListener("resize", onLayoutChange);
  window.addEventListener("scroll", update, true);
  viewport?.addEventListener("resize", onLayoutChange);
  viewport?.addEventListener("scroll", update);
  return () => {
    if (frame !== 0) cancelAnimationFrame(frame);
    frame = 0;
    observer.disconnect();
    observed.clear();
    window.removeEventListener("resize", onLayoutChange);
    window.removeEventListener("scroll", update, true);
    viewport?.removeEventListener("resize", onLayoutChange);
    viewport?.removeEventListener("scroll", update);
  };
}

// src/client/selection.ts
function requireAcceptedSelection(result) {
  if (result !== void 0 && !result.ok) throw new Error(result.error?.message ?? "Model selection was rejected");
}
function unsupportedEffort(current, offered) {
  return current !== void 0 && !offered?.some((level) => level.id === current) ? current : void 0;
}

// src/client/context-budget.tsx
var import_react3 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var legacyPresets = [262144, 512e3];
var validCount = (n) => n === null || Number.isSafeInteger(n) && n >= 0;
async function configure(rpc, route, tokens) {
  const query = tokens === void 0 ? route : { ...route, tokens };
  const result = await rpc.call("/api", "contextBudget/configure", { args: { query } });
  const view = result?.value;
  const presets = view?.presets ?? legacyPresets;
  if (!result?.ok || !view || typeof view.available !== "boolean" || !Array.isArray(presets) || presets.length > 10 || view.supportsMax !== void 0 && typeof view.supportsMax !== "boolean" || !presets.every((n, i) => Number.isSafeInteger(n) && n > (presets[i - 1] ?? 0)) || (view.selected === "max" ? !view.supportsMax : !validCount(view.selected) || view.selected === 0) || !validCount(view.effective) || !validCount(view.maximum ?? null) || !validCount(view.automatic ?? null)) {
    throw new Error("Invalid session context budget response");
  }
  return view;
}
var pending = /* @__PURE__ */ new Map();
function request(rpc, route, tokens) {
  const previous = pending.get(route.sessionId);
  const run = () => configure(rpc, route, tokens);
  const task = previous ? previous.then(run, run) : run();
  if (tokens !== void 0) {
    pending.set(route.sessionId, task);
    const done = () => {
      if (pending.get(route.sessionId) === task) pending.delete(route.sessionId);
    };
    void task.then(done, done);
  }
  return task;
}
var compact = (tokens) => tokens < 1e3 ? String(tokens) : `${(tokens / 1e3).toLocaleString(void 0, { maximumFractionDigits: 1 })}K`;
function ContextBudgetMenu({ rpc, route, locked, t, children, hideTrigger }) {
  const { sessionId, provider, model } = route ?? {};
  const [view, setView] = (0, import_react3.useState)(null);
  const [open, setOpen] = (0, import_react3.useState)(false);
  const [saving, setSaving] = (0, import_react3.useState)(false);
  const [failed, setFailed] = (0, import_react3.useState)(false);
  const trigger = (0, import_react3.useRef)(null);
  const list = (0, import_react3.useRef)(null);
  const wasOpen = (0, import_react3.useRef)(false);
  (0, import_react3.useEffect)(() => {
    if (!rpc || !sessionId || !provider || !model) return;
    let current = true;
    void request(rpc, { sessionId, provider, model }).then((value) => {
      if (current) setView(value);
    }).catch(() => {
      if (current) setView(null);
    });
    return () => {
      current = false;
    };
  }, [rpc, sessionId, provider, model]);
  (0, import_react3.useLayoutEffect)(() => {
    if (open) {
      const selected = list.current?.querySelector('[aria-checked="true"]:enabled');
      const target = selected ?? list.current?.querySelector("[role=radio]:enabled");
      target?.focus();
    } else if (wasOpen.current) {
      trigger.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);
  const label = (tokens) => tokens === null ? t("budget.auto") : tokens === "max" ? t("budget.max") : `${Math.round(tokens / 1e3)}K`;
  const describe = (tokens, actual) => {
    const value = label(tokens);
    if (actual === null) return `${value} \xB7 ${t("budget.unknown")}`;
    return actual !== void 0 && actual !== tokens ? `${value} \u2192 ${compact(actual)}` : value;
  };
  if (!open || !view?.available) {
    const mode = view && typeof view.selected !== "number" ? label(view.selected) : "";
    const amount = view?.effective == null ? "\u2014" : view.selected === view.effective ? label(view.selected) : compact(view.effective);
    const title = view?.available ? `${t("budget.label")} \xB7 ${describe(view.selected, view.effective)}` : "";
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      !hideTrigger && view?.available && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          type: "button",
          className: "re-budget-trigger",
          ref: trigger,
          "data-extended": mode || amount.length > 5 ? true : void 0,
          title,
          "aria-label": title,
          disabled: locked,
          onClick: () => {
            setFailed(false);
            setOpen(true);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "re-budget-current", "aria-hidden": "true", children: [
              mode && `${mode} `,
              amount
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "svg",
              {
                width: "16",
                height: "16",
                viewBox: "0 0 20 20",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                "aria-hidden": "true",
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3 5h14M3 10h14M3 15h14" })
              }
            )
          ]
        }
      ),
      children
    ] });
  }
  const canSet = (view.maximum ?? view.effective ?? 0) > 0;
  const manual = (view.presets ?? legacyPresets).filter((n) => view.maximum == null || n <= view.maximum);
  const choices = [null, ...manual];
  if (view.supportsMax && canSet) choices.push("max");
  const limited = !choices.includes(view.selected);
  const change = async (tokens) => {
    if (locked || saving || !rpc || !route || tokens !== null && !canSet) return;
    if (tokens === view.selected) {
      setOpen(false);
      return;
    }
    setSaving(true);
    setFailed(false);
    try {
      const updated = await request(rpc, route, tokens);
      if (!updated.available || updated.selected !== tokens) throw new Error("Budget was not applied");
      setView(updated);
      setOpen(false);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };
  const items = choices.map((tokens) => {
    const selected = tokens === view.selected;
    const actual = selected ? view.effective : tokens === null ? view.automatic : tokens === "max" ? view.maximum : tokens;
    return {
      id: String(tokens),
      label: describe(tokens, actual),
      selected,
      disabled: tokens !== null && !canSet,
      onChoose: () => void change(tokens),
      title: actual == null ? t("budget.help") : t("budget.effective", { tokens: actual.toLocaleString() })
    };
  });
  if (limited) items.unshift({
    id: "limited",
    selected: true,
    disabled: true,
    title: t("budget.help"),
    onChoose: () => {
    },
    label: view.effective === null ? t("budget.unknown") : t("budget.limited", { tokens: compact(view.effective) })
  });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      className: "re-model-pane re-budget-pane",
      ref: list,
      "aria-busy": saving,
      onKeyDown: (event) => {
        if (event.key !== "Escape" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "re-subhead", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Back, { t, onClick: () => setOpen(false), label: t("budget.back"), title: t("budget.help") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("budget.label") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Choices, { items, className: "re-budget-list", label: t("budget.label"), t, busy: saving || locked }),
        failed && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "re-model-error", role: "alert", children: t("budget.failed") })
      ]
    }
  );
}

// src/client/compat.ts
var MODEL_FIELDS_SLOT = "settings.models.model-fields";
var SLOTS_MEMBERS = ["inject", "register"];
var DIRECTORY_MEMBERS = ["directoryFor"];
var LOCALE_MEMBERS = ["register", "getLocale"];
function memberOf(value, member) {
  if (typeof value !== "object" || value === null) return void 0;
  return value[member];
}
function missingMembers(service, value, members) {
  return members.filter((member) => typeof memberOf(value, member) !== "function").map((member) => `${service}.${member}`);
}
function slotDeclaration(slots, name) {
  const spec = memberOf(slots, "spec");
  const dynamic = memberOf(slots, "specDynamic");
  const lookup = typeof spec === "function" ? spec : dynamic;
  if (typeof lookup !== "function") return "unknown";
  try {
    return lookup.call(slots, name) === void 0 ? "undeclared" : "declared";
  } catch {
    return "unknown";
  }
}
function guidanceAvailable(connection) {
  const rpc = memberOf(connection, "rpc");
  return typeof memberOf(rpc, "call") === "function";
}
function modelRowMessage(state) {
  if (state === "declared") return null;
  if (state === "undeclared") {
    return `${MODEL_FIELDS_SLOT} is not declared, so the inline per-model row cannot be contributed to. The slider, model selection and guidance panels are unaffected`;
  }
  return `this host exposes no slot-declaration lookup, so ${MODEL_FIELDS_SLOT} cannot be confirmed: the inline row registers only if the slot is declared. The slider, model selection and guidance panels are unaffected`;
}
function guidanceMessage(available) {
  return available ? null : "connection.rpc.call is unavailable: the guidance panel cannot fetch a diagnosis from the host half and reports the failure itself. The slider and model selection are unaffected";
}
function clientCapabilities(surface) {
  const missing = [
    ...missingMembers("slots", surface.slots, SLOTS_MEMBERS),
    ...missingMembers("modelDirectories", surface.modelDirectories, DIRECTORY_MEMBERS),
    ...missingMembers("locale", surface.locale, LOCALE_MEMBERS)
  ];
  const modelRow = slotDeclaration(surface.slots, MODEL_FIELDS_SLOT);
  const guidance = guidanceAvailable(surface.connection);
  const degraded = [modelRowMessage(modelRow), guidanceMessage(guidance)].filter((message) => message !== null);
  return { seat: missing.length === 0, guidance, modelRow, missing, degraded };
}
function unsupportedMessage(report) {
  return `dsh-reasoning-effort: client interface incomplete (${report.missing.join(", ")}). These are the members the model seat calls; the row is not registered, and the composer keeps the shipped model selector.`;
}
var LOG_PREFIX = "[dsh-reasoning-effort]";

// src/client/agent-tutorial.en.md
var agent_tutorial_en_default = "# Edit rules\n\n- Read the target model and its route's `api` and `baseURL`. Confirm supported levels and values in the endpoint documentation. Reference levels and snippets are suggestions, not endpoint guarantees; do not guess.\n- Edit only that model's `reasoningEfforts`. Preserve other fields, routes and settings; do not duplicate the provider.\n- Keys: `off`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`. Values must match the endpoint; omitted levels are unavailable. `off: null` omits the parameter when off. `false` declares no selectable levels, not necessarily no internal reasoning. Never use an empty object.\n- Add `compat` only for `api: openai-completions` with endpoint documentation or a specific error as evidence. A generic 400 error does not justify guessing switches.\n- Save and refresh the model directory; the slider needs at least two levels. Report changes and actual verification. A visible slider proves the declaration was read, not that a real request succeeded.\n";

// src/client/agent-tutorial.zh.md
var agent_tutorial_zh_default = "# \u4FEE\u6539\u8981\u6C42\n\n- \u5148\u8BFB\u76EE\u6807\u6A21\u578B\u53CA\u8DEF\u7531\u7684 `api`\u3001`baseURL`\uFF0C\u6309\u7AEF\u70B9\u6587\u6863\u786E\u8BA4\u5B9E\u9645\u652F\u6301\u7684\u6863\u4F4D\u548C\u503C\u3002\u53C2\u8003\u6863\u4F4D\u4E0E\u5EFA\u8BAE\u7247\u6BB5\u4E0D\u662F\u7AEF\u70B9\u627F\u8BFA\uFF0C\u4E0D\u786E\u5B9A\u65F6\u4E0D\u8981\u731C\u3002\n- \u53EA\u4FEE\u6539\u76EE\u6807\u6A21\u578B\u7684 `reasoningEfforts`\uFF0C\u4FDD\u7559\u5176\u5B83\u5B57\u6BB5\u3001\u8DEF\u7531\u548C\u914D\u7F6E\uFF1B\u4E0D\u8981\u91CD\u590D\u6DFB\u52A0 provider\u3002\n- \u952E\u9650 `off`\u3001`minimal`\u3001`low`\u3001`medium`\u3001`high`\u3001`xhigh`\u3001`max`\uFF0C\u503C\u987B\u4E3A\u7AEF\u70B9\u5B9E\u9645\u53D6\u503C\uFF0C\u672A\u58F0\u660E\u7684\u6863\u4F4D\u4E0D\u53EF\u9009\u3002`off: null` \u8868\u793A\u5173\u95ED\u65F6\u7701\u7565\u53C2\u6570\uFF1B`false` \u8868\u793A\u6CA1\u6709\u53EF\u9009\u6863\u4F4D\uFF0C\u4E0D\u4FDD\u8BC1\u7AEF\u70B9\u5185\u90E8\u5B8C\u5168\u4E0D\u601D\u8003\u3002\u4E0D\u8981\u5199\u7A7A\u5BF9\u8C61\u3002\n- \u4EC5\u5728 `api: openai-completions` \u4E14\u6709\u7AEF\u70B9\u6587\u6863\u6216\u5177\u4F53\u9519\u8BEF\u4F9D\u636E\u65F6\u6DFB\u52A0 `compat`\uFF0C\u4E0D\u8981\u51ED\u901A\u7528 400 \u9519\u8BEF\u731C\u517C\u5BB9\u5F00\u5173\u3002\n- \u4FDD\u5B58\u540E\u5237\u65B0\u6A21\u578B\u76EE\u5F55\uFF0C\u81F3\u5C11\u4E24\u6863\u624D\u663E\u793A\u6ED1\u5757\u3002\u8BF4\u660E\u5B9E\u9645\u6539\u52A8\u4E0E\u9A8C\u8BC1\u7ED3\u679C\uFF1B\u6ED1\u5757\u51FA\u73B0\u53EA\u8BC1\u660E\u76EE\u5F55\u8BFB\u5230\u58F0\u660E\uFF0C\u4E0D\u80FD\u5192\u5145\u771F\u5B9E\u8BF7\u6C42\u9A8C\u6536\u3002\n";

// src/client/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function loadHostControls() {
  try {
    return require("@deepseek-ai/dsh-client-ui-primitives") ?? {};
  } catch {
    return {};
  }
}
var { Button: HostButton, Switch: HostSwitch, Modal: HostModal } = loadHostControls();
function GuidanceButton({ variant, ...props }) {
  return HostButton ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(HostButton, { type: "button", variant, ...props }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", "data-re-variant": variant, ...props });
}
var ADAPT_CHANNEL = "/dsh-reasoning-effort";
function templateSnippet(t, modelIndent) {
  const fieldPrefix = " ".repeat(modelIndent + 2);
  const valuePrefix = " ".repeat(modelIndent + 4);
  return [
    `${fieldPrefix}reasoningEfforts:`,
    `${valuePrefix}low: "low"        # ${t("yaml.keyComment")}`,
    `${valuePrefix}high: "high"      # ${t("yaml.valueComment")}`
  ].join("\n");
}
function configDocumentName(path) {
  return path?.split(/[\\/]/u).at(-1) || "settings.yaml";
}
function guidanceNote(guidance, t) {
  if (guidance.note !== null) return guidance.note;
  if (guidance.noteKey === "glm52") return t("knowledge.glm52");
  if (guidance.noteKey === "kimiK3") return t("knowledge.kimiK3");
  return t("knowledge.unknown");
}
function guidanceWarning(guidance, t) {
  return guidance.warning === "developerRole" ? t("warning.developerRole") : null;
}
function guidanceSnippet(guidance, t) {
  const block = guidance.fieldBlock ?? templateSnippet(t, guidance.modelIndent);
  return guidance.entryHead === null ? block : `${guidance.entryHead}
${block}`;
}
function agentBrief(guidance, snippet, tutorial, warning, t) {
  const facts = [
    t("agent.facts", {
      provider: guidance.provider,
      model: guidance.model,
      path: guidance.settingsPath ?? "-",
      entryPath: guidance.entryPath,
      entryLine: guidance.entryLine,
      current: levelsText(guidance.current, t),
      expected: guidance.matched ? levelsText(guidance.expected, t) : t("level.none")
    }),
    ...warning === null ? [] : [t("agent.warningLine", { warning })]
  ].join("\n");
  return [
    t("agent.intro"),
    "",
    t("agent.factsHeading"),
    facts,
    "",
    tutorial.trim(),
    "",
    `## ${t("agent.snippetHeading")}`,
    "",
    "```yaml",
    snippet,
    "```",
    ""
  ].join("\n");
}
function makeAdaptationService(rpc) {
  if (rpc === void 0) return null;
  const call = async (endpoint, payload) => {
    try {
      const result = await rpc.call(ADAPT_CHANNEL, endpoint, payload);
      return result.ok ? result.value : null;
    } catch {
      return null;
    }
  };
  return {
    diagnose: (provider, model) => call("diagnose", { provider, model })
  };
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const previous = document.activeElement;
    const textarea = document.createElement("textarea");
    try {
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      const restore = document.activeElement === textarea;
      textarea.remove();
      if (restore && previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    }
  }
}
var SLOT = "conversation.input.model";
var SETTINGS_SLOT = "settings.general.item";
var ENABLED_STORAGE_KEY = "dsh-reasoning-effort.enabled";
var LEGACY_ENABLED_STORAGE_KEY = "@dsh-external/dsh-reasoning-effort.enabled";
var PALETTE_STORAGE_KEY = "dsh-reasoning-effort.palette";
var inject = ["slots", "modelDirectories", "connection", "locale", "remote", "remote.session"];
function readEnabledPreference() {
  try {
    const current = window.localStorage.getItem(ENABLED_STORAGE_KEY);
    const stored = current ?? window.localStorage.getItem(LEGACY_ENABLED_STORAGE_KEY);
    return stored !== "false";
  } catch {
    return true;
  }
}
var enabledPreference = readEnabledPreference();
var enabledListeners = /* @__PURE__ */ new Set();
var enabledStore = {
  getSnapshot: () => enabledPreference,
  subscribe: (listener) => {
    enabledListeners.add(listener);
    return () => enabledListeners.delete(listener);
  },
  set: (enabled, persist = true) => {
    if (enabledPreference === enabled) return;
    enabledPreference = enabled;
    if (persist) {
      try {
        window.localStorage.setItem(ENABLED_STORAGE_KEY, String(enabled));
      } catch {
      }
    }
    enabledListeners.forEach((listener) => listener());
  }
};
function validPalette(id) {
  return /^#[0-9a-f]{6}$/i.test(id) || PALETTES.some((palette) => palette.id === id);
}
function paletteColor(id) {
  return /^#[0-9a-f]{6}$/i.test(id) ? id : paletteOrDefault(id).accent;
}
function readPalettePreference() {
  try {
    const stored = window.localStorage.getItem(PALETTE_STORAGE_KEY);
    return stored !== null && validPalette(stored) ? stored : DEFAULT_PALETTE_ID;
  } catch {
    return DEFAULT_PALETTE_ID;
  }
}
var palettePreference = readPalettePreference();
var paletteListeners = /* @__PURE__ */ new Set();
var paletteStore = {
  getSnapshot: () => palettePreference,
  subscribe: (listener) => {
    paletteListeners.add(listener);
    return () => paletteListeners.delete(listener);
  },
  set: (id, persist = true) => {
    const next = validPalette(id) ? id : DEFAULT_PALETTE_ID;
    if (palettePreference === next) return;
    palettePreference = next;
    if (persist) {
      try {
        window.localStorage.setItem(PALETTE_STORAGE_KEY, next);
      } catch {
      }
    }
    paletteListeners.forEach((listener) => listener());
  }
};
function currentModel(state) {
  if (state.current === null) return void 0;
  const group = state.groups.find((candidate) => candidate.id === state.current?.provider);
  return group?.models.find((candidate) => candidate.id === state.current?.model);
}
function clampIndex(value, count) {
  return Math.max(0, Math.min(count - 1, Math.round(value)));
}
function EffortSlider({ levels, selectedPosition, selectedName, mappedEffort, invalidEffort, busy, error, onSelect, t }) {
  const [dragPreview, setPreview] = (0, import_react4.useState)(selectedPosition);
  const [dragging, setDragging] = (0, import_react4.useState)(false);
  const palette = (0, import_react4.useSyncExternalStore)(paletteStore.subscribe, paletteStore.getSnapshot);
  const canvasRef = (0, import_react4.useRef)(null);
  const inputRef = (0, import_react4.useRef)(null);
  const previewFrameRef = (0, import_react4.useRef)(null);
  const previewRef = (0, import_react4.useRef)(selectedPosition);
  const lastPointerXRef = (0, import_react4.useRef)(0);
  const pointerActiveRef = (0, import_react4.useRef)(false);
  const activePointerIdRef = (0, import_react4.useRef)(null);
  const globalPointerMoveRef = (0, import_react4.useRef)(null);
  const globalPointerEndRef = (0, import_react4.useRef)(null);
  const globalPointerCancelRef = (0, import_react4.useRef)(null);
  const pixelsRef = (0, import_react4.useRef)(null);
  const preview = dragging ? dragPreview : selectedPosition;
  const count = levels.length;
  const isTop = invalidEffort === void 0 && clampIndex(preview, count) === count - 1;
  (0, import_react4.useEffect)(() => {
    const canvas = canvasRef.current;
    if (canvas === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pixels = new PixelField(canvas, reduced);
    pixelsRef.current = pixels;
    pixels.setColor(paletteColor(paletteStore.getSnapshot()));
    const resize = new ResizeObserver(() => pixels.resize());
    if (canvas.parentElement) resize.observe(canvas.parentElement);
    const sync = () => pixels.sync();
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      pixels.setActive(false);
      pixels.sync();
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      pixelsRef.current = null;
    };
  }, []);
  (0, import_react4.useEffect)(() => {
    pixelsRef.current?.setColor(paletteColor(palette));
  }, [palette]);
  (0, import_react4.useEffect)(() => {
    pixelsRef.current?.setActive(isTop);
  }, [isTop]);
  const commit = (raw) => {
    const stop = levels[clampIndex(raw, count)];
    if (!busy && stop !== void 0) onSelect(stop, raw);
  };
  const rawFromPointer = (input, clientX) => {
    const bounds = input.getBoundingClientRect();
    if (bounds.width <= 0 || levels.length < 2) return previewRef.current;
    return Math.max(
      0,
      Math.min(levels.length - 1, (clientX - bounds.left) / bounds.width * (levels.length - 1))
    );
  };
  const queuePointerPreview = (raw) => {
    previewRef.current = raw;
    if (previewFrameRef.current !== null) return;
    previewFrameRef.current = requestAnimationFrame(() => {
      previewFrameRef.current = null;
      setPreview(previewRef.current);
    });
  };
  const beginDragging = (input, pointerId, clientX) => {
    pointerActiveRef.current = true;
    activePointerIdRef.current = pointerId;
    setDragging(true);
    lastPointerXRef.current = clientX;
    previewRef.current = rawFromPointer(input, clientX);
    setPreview(previewRef.current);
    try {
      if (!input.hasPointerCapture(pointerId)) input.setPointerCapture(pointerId);
    } catch {
    }
  };
  const moveDragging = (input, pointerId, clientX) => {
    if (!pointerActiveRef.current || activePointerIdRef.current !== pointerId) return;
    lastPointerXRef.current = clientX;
    queuePointerPreview(rawFromPointer(input, clientX));
  };
  const endDrag = (input, pointerId) => {
    if (pointerId !== void 0 && activePointerIdRef.current !== pointerId) return;
    if (previewFrameRef.current !== null) cancelAnimationFrame(previewFrameRef.current);
    previewFrameRef.current = null;
    pointerActiveRef.current = false;
    activePointerIdRef.current = null;
    setDragging(false);
    if (input !== null && pointerId !== void 0 && input.hasPointerCapture(pointerId)) {
      input.releasePointerCapture(pointerId);
    }
  };
  const stopDragging = (input, pointerId, clientX) => {
    if (!pointerActiveRef.current) return;
    if (pointerId !== void 0 && activePointerIdRef.current !== pointerId) return;
    const raw = clientX === void 0 || clientX === lastPointerXRef.current ? previewRef.current : rawFromPointer(input, clientX);
    endDrag(input, pointerId);
    commit(raw);
  };
  globalPointerMoveRef.current = (event) => {
    const input = inputRef.current;
    if (input !== null) moveDragging(input, event.pointerId, event.clientX);
  };
  globalPointerEndRef.current = (event) => {
    const input = inputRef.current;
    if (input !== null) stopDragging(input, event.pointerId, event.clientX);
  };
  globalPointerCancelRef.current = (event) => {
    endDrag(inputRef.current, event.pointerId);
  };
  (0, import_react4.useEffect)(() => {
    const move = (event) => globalPointerMoveRef.current?.(event);
    const end = (event) => globalPointerEndRef.current?.(event);
    const cancel = (event) => globalPointerCancelRef.current?.(event);
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", end, true);
    window.addEventListener("pointercancel", cancel, true);
    return () => {
      if (previewFrameRef.current !== null) cancelAnimationFrame(previewFrameRef.current);
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", end, true);
      window.removeEventListener("pointercancel", cancel, true);
    };
  }, []);
  const onKeyDown = (event) => {
    const current = clampIndex(Number(event.currentTarget.value), levels.length);
    let target;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown" || event.key === "PageDown") {
      target = Math.max(0, current - 1);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "PageUp") {
      target = Math.min(levels.length - 1, current + 1);
    } else if (event.key === "Home") {
      target = 0;
    } else if (event.key === "End") {
      target = levels.length - 1;
    }
    if (target === void 0) return;
    event.preventDefault();
    commit(target);
  };
  const progress = preview / (count - 1) * 100;
  const style = { "--re-progress": `${progress}%`, "--re-strength": `${25 + progress * 0.75}%` };
  const previewStop = levels[clampIndex(preview, count)];
  const previewName = dragging ? displayLevelName(previewStop.rung, t) : selectedName;
  const mapped = dragging ? previewStop.send : mappedEffort;
  const actualLabel = mapped === void 0 ? void 0 : t("effort.actual", { effort: mapped });
  const valueText = actualLabel === void 0 ? previewName : `${previewName} \xB7 ${actualLabel}`;
  const title = error !== null ? t("effort.failed", { error }) : invalidEffort !== void 0 && !dragging ? t("effort.reselect", { effort: invalidEffort }) : t("effort.title", { effort: valueText });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "div",
    {
      className: `re-effort re-depth has-readout${dragging ? " is-dragging" : ""}${busy ? " is-busy" : ""}${error === null ? "" : " is-error"}`,
      "data-palette": palette,
      "data-top": isTop ? "true" : void 0,
      style: palette === DEFAULT_PALETTE_ID || palette.startsWith("#") ? { "--re-accent": paletteColor(palette) } : void 0,
      title,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-depth-header", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-depth-label", children: t("effort.label") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-depth-value", title: previewName, children: previewName }),
          mapped !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "re-depth-mapping", title: actualLabel, children: [
            "\u2192 ",
            mapped
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-depth-speed", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("effort.faster") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("effort.smarter") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "div",
          {
            className: "re-depth-slider",
            "data-top": isTop ? "true" : void 0,
            style,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-depth-track", "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("canvas", { ref: canvasRef, className: "re-depth-canvas", hidden: !isTop, "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "input",
                {
                  ref: inputRef,
                  className: "re-depth-input",
                  type: "range",
                  min: "0",
                  max: count - 1,
                  step: "0.01",
                  value: preview,
                  disabled: busy,
                  "aria-label": t("effort.label"),
                  "aria-valuetext": valueText,
                  onChange: (event) => {
                    if (!pointerActiveRef.current) commit(Number(event.currentTarget.value));
                  },
                  onPointerDown: (event) => {
                    event.preventDefault();
                    event.currentTarget.focus();
                    beginDragging(event.currentTarget, event.pointerId, event.clientX);
                  },
                  onBlur: (event) => {
                    stopDragging(event.currentTarget);
                  },
                  onKeyDown
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-depth-thumb", "aria-hidden": "true" })
            ]
          }
        ),
        error === null ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-effort-sr", role: "status", children: error })
      ]
    }
  );
}
function visualChoiceKey(sessionId, provider, model) {
  return "dsh-reasoning-effort.rung." + JSON.stringify([sessionId, provider, model]);
}
function readVisualChoice(key) {
  let raw = null;
  try {
    raw = window.localStorage.getItem(key);
    if (raw?.startsWith("{")) {
      const value = JSON.parse(raw);
      if (typeof value?.rung === "string") {
        return {
          rung: value.rung,
          position: Number.isFinite(value.position) ? value.position : void 0,
          effort: typeof value.effort === "string" ? value.effort : void 0
        };
      }
    }
  } catch {
  }
  return raw === null ? null : { rung: raw };
}
function ModelSeat(props) {
  const runtime = props;
  if (!props.setTeamEnabled || !HostSwitch || !HostModal || typeof runtime.useProjection !== "function" || typeof runtime.useSession !== "function" || typeof runtime.useSessions !== "function") {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AdvancedModelSelect, { ...props });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    ModelSeatWithTeam,
    {
      ...runtime,
      Switch: HostSwitch,
      Modal: HostModal,
      setTeamEnabled: props.setTeamEnabled
    },
    props.sessionId
  );
}
function ModelSeatWithTeam({
  useProjection,
  useSession,
  useSessions,
  setTeamEnabled,
  Switch,
  Modal,
  ...props
}) {
  const team = useProjection("agentTeam");
  const selection = useProjection("modelSelection");
  const addressedChild = useSession((snapshot) => Boolean(snapshot.subagent));
  const listedChild = useSessions((state) => state.byId[props.sessionId]?.origin === "subagent");
  const [pending2, setPending] = (0, import_react4.useState)(false);
  const [confirming, setConfirming] = (0, import_react4.useState)(false);
  const [failure, setFailure] = (0, import_react4.useState)(null);
  const { t } = props;
  if (typeof team?.enabled !== "boolean" || addressedChild || listedChild) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AdvancedModelSelect, { ...props });
  const save = async (enabled) => {
    if (pending2) return;
    setPending(true);
    setFailure(null);
    try {
      await setTeamEnabled(enabled);
      setConfirming(false);
    } catch (error) {
      setFailure(t("team.failed", { message: error instanceof Error ? error.message : String(error) }));
    } finally {
      setPending(false);
    }
  };
  const cancel = () => {
    if (pending2) return;
    setConfirming(false);
    setFailure(null);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AdvancedModelSelect, { ...props, teamOption: (locked, dismiss) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-team-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-team-full", children: t("team.toggle") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-team-short", title: t("team.toggle"), children: t("team.short") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          Switch,
          {
            checked: team.enabled,
            label: t("team.toggle"),
            title: t("team.help"),
            disabled: locked || pending2 || selection === void 0,
            onChange: (enabled) => {
              if (!enabled && selection?.lastUsed != null) {
                dismiss();
                setFailure(null);
                setConfirming(true);
              } else void save(enabled);
            }
          }
        )
      ] }),
      failure ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-model-error", role: "status", children: failure }) : null
    ] }) }),
    confirming ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      Modal,
      {
        open: true,
        tone: "warning",
        title: t("team.disableTitle"),
        closeLabel: t("team.close"),
        onClose: cancel,
        footer: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(GuidanceButton, { variant: "outline", disabled: pending2, "data-modal-autofocus": true, onClick: cancel, children: t("team.cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(GuidanceButton, { variant: "primary", disabled: pending2, onClick: () => void save(false), children: t("team.disable") })
        ] }),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("team.disableNotice") }),
          failure ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { role: "alert", className: "re-model-error", children: failure }) : null
        ]
      }
    ) : null
  ] });
}
function AdvancedModelSelect({
  sessionId,
  locked,
  available,
  controller,
  directory,
  load,
  select,
  adapt,
  agentTutorial,
  teamOption,
  contextBudgetRpc,
  t
}) {
  const state = (0, import_react4.useSyncExternalStore)(
    (notify) => directory.subscribe(notify),
    () => directory.getSnapshot()
  );
  const [open, setOpen] = (0, import_react4.useState)(false);
  const [modelsOpen, setModelsOpen] = (0, import_react4.useState)(false);
  const [guidanceResult, setGuidanceResult] = (0, import_react4.useState)(null);
  const [guidanceBusy, setGuidanceBusy] = (0, import_react4.useState)(false);
  const [guidanceFailed, setGuidanceFailed] = (0, import_react4.useState)(false);
  const [panelOpen, setPanelOpen] = (0, import_react4.useState)(false);
  const [effortRequest, setEffortRequest] = (0, import_react4.useState)(null);
  const activeRequest = effortRequest?.directory === controller && effortRequest.provider === state.current?.provider && effortRequest.model === state.current.model ? effortRequest : null;
  const busy = activeRequest?.saving === true || state.status === "loading" || state.status === "selecting";
  const guideWasOpen = (0, import_react4.useRef)(false);
  const listWasOpen = (0, import_react4.useRef)(false);
  const rootRef = (0, import_react4.useRef)(null);
  const triggerRef = (0, import_react4.useRef)(null);
  const menuRef = (0, import_react4.useRef)(null);
  (0, import_react4.useLayoutEffect)(() => {
    if (!open || rootRef.current === null || menuRef.current === null) return;
    return positionModelMenu(rootRef.current, menuRef.current);
  }, [open, modelsOpen]);
  (0, import_react4.useLayoutEffect)(() => {
    const menu = menuRef.current;
    if (open && menu) {
      if (panelOpen !== guideWasOpen.current) {
        menu.querySelector(panelOpen ? ".re-adapt-cancel" : ".re-adapt-open")?.focus();
      }
      const active = document.activeElement;
      const lostFocus = active === document.body || menu.contains(active) && active?.matches(":disabled");
      if (modelsOpen && (!listWasOpen.current || lostFocus)) {
        const selected = menu.querySelector('[role="radio"][aria-checked="true"]:enabled');
        const first = menu.querySelector('[role="radio"]:enabled');
        const target = selected ?? first ?? menu.querySelector(".re-model-back");
        target?.focus();
      } else if (!modelsOpen && listWasOpen.current) {
        const row = menu.querySelector(".re-model-row:enabled");
        const target = row ?? triggerRef.current;
        target?.focus();
      }
    }
    listWasOpen.current = open && modelsOpen;
    guideWasOpen.current = open && panelOpen;
  }, [open, modelsOpen, busy, panelOpen]);
  const choice = currentModel(state);
  const offered = choice?.reasoning?.efforts.map((level) => level.id) ?? [];
  const levels = effortStops(offered);
  const preferenceKey = visualChoiceKey(sessionId, state.current?.provider, state.current?.model);
  const visualPreference = (0, import_react4.useRef)(null);
  if (visualPreference.current?.key !== preferenceKey) {
    visualPreference.current = { key: preferenceKey, choice: readVisualChoice(preferenceKey) };
  }
  const projected = state.current?.reasoningEffort ?? choice?.reasoning?.defaultEffort;
  const awaitingProjection = activeRequest !== null && activeRequest.error === void 0 && state.status !== "error" && projected === activeRequest.previous && projected !== activeRequest.send && offered.includes(activeRequest.send);
  const selectedEffort = awaitingProjection ? activeRequest.send : state.current?.reasoningEffort;
  (0, import_react4.useEffect)(() => {
    if (effortRequest && (!activeRequest || !effortRequest.saving && !awaitingProjection && (effortRequest.error === void 0 || projected !== effortRequest.previous))) {
      setEffortRequest(null);
    }
  }, [effortRequest, activeRequest, awaitingProjection, projected]);
  const invalidEffort = choice === void 0 ? void 0 : unsupportedEffort(selectedEffort, choice.reasoning?.efforts);
  const effective = selectedEffort ?? choice?.reasoning?.defaultEffort;
  const preferredChoice = activeRequest && activeRequest.error === void 0 ? activeRequest.choice : visualPreference.current.choice;
  const preferred = levels.findIndex((stop) => stop.rung === preferredChoice?.rung && stop.send === effective && (preferredChoice.effort === void 0 || preferredChoice.effort === stop.send));
  const selectedIndex = preferred >= 0 ? preferred : Math.max(0, levels.findIndex((stop) => stop.rung === effective));
  const position = preferredChoice?.position;
  const selectedPosition = position !== void 0 && position >= 0 && position <= levels.length - 1 && Math.round(position) === preferred ? position : selectedIndex;
  const visualId = preferred >= 0 ? preferredChoice?.rung : effective;
  const effortName = invalidEffort !== void 0 ? t("effort.invalid", { effort: invalidEffort }) : visualId == null ? t("model.defaultEffort") : displayLevelName(visualId, t);
  const modelLabel = choice?.name ?? state.current?.model ?? t("model.select");
  const provider = state.current?.provider;
  const modelId = state.current?.model;
  const guidance = guidanceResult?.provider === provider && guidanceResult?.model === modelId ? guidanceResult : null;
  const localizedNote = guidance === null ? "" : guidanceNote(guidance, t);
  const localizedWarning = guidance === null ? null : guidanceWarning(guidance, t);
  const localizedSnippet = guidance === null ? "" : guidanceSnippet(guidance, t);
  (0, import_react4.useEffect)(() => {
    if (!available) return;
    load();
  }, [available, load]);
  (0, import_react4.useEffect)(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
        setPanelOpen(false);
        setModelsOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOutside);
    return () => document.removeEventListener("mousedown", closeOutside);
  }, [open]);
  (0, import_react4.useEffect)(() => {
    setGuidanceResult(null);
    setPanelOpen(false);
    if (provider === void 0 || modelId === void 0) {
      setGuidanceBusy(false);
      setGuidanceFailed(false);
      return;
    }
    if (adapt === null) {
      setGuidanceBusy(false);
      setGuidanceFailed(true);
      return;
    }
    let cancelled = false;
    setGuidanceBusy(true);
    setGuidanceFailed(false);
    adapt.diagnose(provider, modelId).then((result) => {
      if (cancelled) return;
      setGuidanceResult(result);
      setGuidanceFailed(result === null);
      setGuidanceBusy(false);
      if (result === null || !result.needsGuide) setPanelOpen(false);
    }, () => {
      if (cancelled) return;
      setGuidanceResult(null);
      setGuidanceFailed(true);
      setGuidanceBusy(false);
    });
    return () => {
      cancelled = true;
    };
  }, [adapt, provider, modelId]);
  if (!available) return null;
  const close = (restoreFocus = false) => {
    setOpen(false);
    setPanelOpen(false);
    setModelsOpen(false);
    if (restoreFocus) queueMicrotask(() => triggerRef.current?.focus());
  };
  const onKeyDown = (event) => {
    if (event.key !== "Escape" || !open) return;
    event.preventDefault();
    event.stopPropagation();
    if (modelsOpen) setModelsOpen(false);
    else if (panelOpen) setPanelOpen(false);
    else close(true);
  };
  const chooseEffort = async (stop, position2) => {
    const current = state.current;
    if (!current || busy || awaitingProjection) return;
    const request2 = {
      directory: controller,
      provider: current.provider,
      model: current.model,
      choice: { rung: stop.rung, position: position2, effort: stop.send },
      send: stop.send,
      previous: projected,
      saving: true
    };
    setEffortRequest(request2);
    try {
      const fresh = await controller.load();
      const freshStops = effortStops(currentModel(fresh)?.reasoning?.efforts.map((level) => level.id) ?? []);
      if (fresh.current?.provider !== request2.provider || fresh.current.model !== request2.model || !freshStops.some((candidate) => candidate.rung === stop.rung && candidate.send === stop.send)) {
        throw new Error(t("effort.choicesChanged"));
      }
      requireAcceptedSelection(await controller.select({
        provider: request2.provider,
        model: request2.model,
        reasoningEffort: stop.send
      }));
      if (visualPreference.current?.key === preferenceKey) visualPreference.current.choice = request2.choice;
      try {
        window.localStorage.setItem(preferenceKey, JSON.stringify(request2.choice));
      } catch {
      }
      setEffortRequest((latest) => latest === request2 ? { ...request2, saving: false } : latest);
    } catch (cause) {
      const error = cause instanceof Error ? cause.message : String(cause);
      setEffortRequest((latest) => latest === request2 ? { ...request2, saving: false, error } : latest);
    }
  };
  const chooseModel = async (provider2, model) => {
    if (state.current?.provider === provider2 && state.current.model === model.id) {
      setModelsOpen(false);
      return;
    }
    const saved = readVisualChoice(visualChoiceKey(sessionId, provider2, model.id));
    const restored = saved === null ? void 0 : effortStops(model.reasoning?.efforts.map((level) => level.id) ?? []).find((stop) => stop.rung === saved.rung && (saved.effort === void 0 || saved.effort === stop.send));
    const reasoningEffort = restored?.send ?? model.reasoning?.defaultEffort;
    const accepted = await select({
      provider: provider2,
      model: model.id,
      ...reasoningEffort === void 0 ? {} : { reasoningEffort }
    });
    if (accepted) setModelsOpen(false);
  };
  const recoveryEffort = choice?.reasoning?.defaultEffort ?? choice?.reasoning?.efforts[0]?.id;
  const invalidEffortNotice = invalidEffort === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-model-error", role: "alert", children: [
    t("effort.reselect", { effort: invalidEffort }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", disabled: busy, onClick: () => {
      if (state.current === null) return;
      void select({
        provider: state.current.provider,
        model: state.current.model,
        ...recoveryEffort === void 0 ? {} : { reasoningEffort: recoveryEffort }
      });
    }, children: t("effort.use", { effort: recoveryEffort ?? t("model.defaultEffort") }) })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { ref: rootRef, className: "re-model-root", onKeyDown, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "button",
      {
        ref: triggerRef,
        type: "button",
        className: "re-model-trigger",
        "aria-label": t("model.aria", { model: modelLabel, effort: effortName }),
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        title: `${modelLabel} \xB7 ${effortName}`,
        disabled: locked,
        onClick: () => {
          if (open) close();
          else {
            setOpen(true);
            setModelsOpen(false);
            load();
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-model-name", children: modelLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-model-effort", children: effortName }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Chevron, {})
        ]
      }
    ),
    open ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { ref: menuRef, className: "re-model-menu", "data-guidance-card": !modelsOpen && guidance?.needsGuide ? "true" : void 0, "data-guidance-expanded": !modelsOpen && guidance?.needsGuide && panelOpen ? "true" : void 0, "data-depth-card": !modelsOpen && levels.length >= 2 && !guidance?.needsGuide ? "true" : void 0, role: "dialog", "aria-label": t("model.menuAria"), "aria-busy": busy, children: modelsOpen ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-model-pane", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-subhead", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Back, { t, onClick: () => setModelsOpen(false) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("model.select") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        Choices,
        {
          label: t("model.select"),
          t,
          busy,
          className: "re-model-list",
          search: t("model.search"),
          empty: state.status === "loading" ? t("model.loading") : state.groups.some((g) => g.models.length) ? t("model.empty") : t("model.none"),
          items: state.groups.flatMap((group) => group.models.map((model) => ({
            id: JSON.stringify([group.id, model.id]),
            label: model.name,
            detail: group.name,
            title: [model.name, group.name, model.description].filter(Boolean).join("\n"),
            selected: state.current?.provider === group.id && state.current.model === model.id,
            onChoose: () => void chooseModel(group.id, model)
          })))
        }
      ),
      invalidEffortNotice,
      state.error === null ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-model-error", children: state.error })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      ContextBudgetMenu,
      {
        rpc: contextBudgetRpc,
        hideTrigger: panelOpen,
        route: provider && modelId ? { sessionId, provider, model: modelId } : void 0,
        locked: locked || busy || awaitingProjection,
        t,
        children: [
          guidance?.needsGuide && !panelOpen ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-heading", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-title", title: guidance.reason === "missing" ? t("effort.unavailable") : t("guidance.mismatch"), children: guidance.reason === "missing" ? t("guidance.noLevels") : t("guidance.levelMismatch") }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-model-content", children: [
            !panelOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-model-body", children: [
              levels.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                EffortSlider,
                {
                  levels,
                  selectedPosition,
                  selectedName: effortName,
                  mappedEffort: effective !== void 0 && offered.includes(effective) ? effective : void 0,
                  invalidEffort,
                  busy: busy || awaitingProjection,
                  error: activeRequest?.error ?? state.error,
                  onSelect: chooseEffort,
                  t
                },
                JSON.stringify([provider, modelId, ...offered])
              ) : !guidance?.needsGuide ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-model-status", children: t("effort.unavailable") }) : null,
              teamOption?.(locked || busy || awaitingProjection, () => {
                close();
                triggerRef.current?.focus();
              }),
              guidanceFailed ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-model-status", role: "status", children: t("guidance.unavailable") }) : null
            ] }),
            guidance?.needsGuide && panelOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(GuidePages, { t, back: () => setPanelOpen(false), children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-adapt", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-copy", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-desc", children: guidance.matched ? t("guidance.matched", {
                expected: levelsText(guidance.expected, t),
                current: levelsText(guidance.current, t),
                note: localizedNote
              }) : t("guidance.unmatched", {
                current: levelsText(guidance.current, t),
                note: localizedNote
              }) }) }),
              guidance.matched ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-adapt-panel-line", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-adapt-arrow", children: levelsText(guidance.current, t) }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: "\u2192" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-adapt-arrow", children: levelsText(guidance.expected, t) })
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-howto", children: t("guidance.howto") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-switch-intro", children: t("guidance.switch.intro") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { className: "re-adapt-switches", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: t("guidance.switch.thinkingFormat") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: t("guidance.switch.reasoningEffort") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: t("guidance.switch.developerRole") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: t("guidance.switch.replay") })
              ] }),
              localizedWarning === null ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-warning", children: localizedWarning }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-adapt-label", children: t("guidance.paste") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("pre", { className: "re-adapt-yaml", children: localizedSnippet }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-adapt-steps", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                  t("guidance.step1.open"),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: configDocumentName(guidance.settingsPath) }),
                  guidance.settingsPath === null ? "" : t("guidance.step1.path", { path: guidance.settingsPath }),
                  t("guidance.step1.find"),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: guidance.entryPath }),
                  t("guidance.step1.list"),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: guidance.entryLine }),
                  t("guidance.step1.end")
                ] }),
                guidance.mode === "replace" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                  t("guidance.step2.replacePrefix"),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: guidance.entryLine }),
                  t("guidance.step2.replaceSuffix")
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                  t("guidance.step2.insertPrefix"),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "id" }),
                  t("guidance.step2.insertSuffix")
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("guidance.step3") })
              ] })
            ] }) }),
            guidance?.needsGuide ? panelOpen ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-adapt-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                CopyButton,
                {
                  className: "re-adapt-apply",
                  variant: "primary",
                  label: t("guidance.copy"),
                  disabled: busy || guidanceBusy,
                  text: () => localizedSnippet,
                  t
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                CopyButton,
                {
                  className: "re-adapt-agent",
                  variant: "outline",
                  label: t("agent.copy"),
                  disabled: busy || guidanceBusy,
                  text: () => agentBrief(guidance, localizedSnippet, agentTutorial(), localizedWarning, t),
                  t
                }
              )
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-adapt-open-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(GuidanceButton, { variant: "primary", className: "re-adapt-open", onClick: () => setPanelOpen(true), children: guidanceBusy ? t("guidance.checking") : t("guidance.open") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                CopyButton,
                {
                  className: "re-adapt-agent",
                  variant: "outline",
                  label: t("agent.copy"),
                  disabled: busy || guidanceBusy,
                  text: () => agentBrief(guidance, localizedSnippet, agentTutorial(), localizedWarning, t),
                  t
                }
              )
            ] }) : null,
            !panelOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: "re-model-row",
                disabled: busy,
                onClick: () => setModelsOpen(true),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-model-row-name", children: modelLabel }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-model-row-effort", children: effortName }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Chevron, {})
                ]
              }
            ),
            invalidEffortNotice,
            state.error !== null ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-model-error", children: state.error }) : null
          ] })
        ]
      },
      preferenceKey
    ) }) : null
  ] });
}
function CopyButton({ text, label, t, ...button }) {
  const [feedback, setFeedback] = (0, import_react4.useState)(null);
  const attempt = (0, import_react4.useRef)(0);
  (0, import_react4.useEffect)(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 2400);
    return () => window.clearTimeout(timer);
  }, [feedback]);
  const copy = async () => {
    const current = ++attempt.current;
    const ok = await copyText(text());
    if (current === attempt.current) setFeedback({ ok });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(GuidanceButton, { ...button, "aria-label": label, onClick: () => void copy(), children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-live": "polite", "aria-atomic": "true", children: feedback === null ? label : t(feedback.ok ? "guidance.copied" : "guidance.copyFailed") }) });
}
function ReasoningEffortSetting({ t }) {
  const enabled = (0, import_react4.useSyncExternalStore)(enabledStore.subscribe, enabledStore.getSnapshot);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-setting-row", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-setting-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-setting-title", children: t("settings.effort.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-setting-description", children: t("settings.effort.description") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-setting-control", children: HostSwitch ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(HostSwitch, { checked: enabled, label: t("settings.effort.aria"), onChange: (value) => enabledStore.set(value) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-label": t("settings.effort.aria"),
        "aria-checked": enabled,
        className: `re-setting-switch${enabled ? " is-on" : ""}`,
        onClick: () => enabledStore.set(!enabled),
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-setting-switch-knob", "aria-hidden": "true" })
      }
    ) })
  ] });
}
function PaletteSetting({ t }) {
  const enabled = (0, import_react4.useSyncExternalStore)(enabledStore.subscribe, enabledStore.getSnapshot);
  const selected = (0, import_react4.useSyncExternalStore)(paletteStore.subscribe, paletteStore.getSnapshot);
  const [expanded, setExpanded] = (0, import_react4.useState)(false);
  const open = expanded && enabled;
  const trigger = (0, import_react4.useRef)(null);
  const tray = (0, import_react4.useRef)(null);
  const picker = (0, import_react4.useRef)(null);
  const custom = selected.startsWith("#");
  const restoreFocus = (0, import_react4.useRef)(false);
  const close = () => {
    restoreFocus.current = true;
    setExpanded(false);
  };
  (0, import_react4.useLayoutEffect)(() => {
    if (!open) {
      if (restoreFocus.current) trigger.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
      setExpanded(false);
      return;
    }
    const node = tray.current;
    const colour = picker.current;
    node.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
    const outside = (event) => {
      if (!node.contains(event.target)) setExpanded(false);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      close();
    };
    const commit = () => {
      paletteStore.set(colour.value.toLowerCase());
      close();
    };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    document.addEventListener("keydown", escape, true);
    colour.addEventListener("change", commit);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      document.removeEventListener("keydown", escape, true);
      colour.removeEventListener("change", commit);
    };
  }, [open]);
  const navigate = (event) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    const buttons = Array.from(tray.current.querySelectorAll("[role=radio]"));
    const current = buttons.indexOf(event.target);
    if (current < 0) return;
    event.preventDefault();
    const step = ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (current + step + buttons.length) % buttons.length;
    buttons[next].focus();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-setting-row re-colours", "data-open": open, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-setting-title", children: t("settings.palette.title") }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-palette", style: { "--re-colour": paletteColor(selected) }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          type: "button",
          ref: trigger,
          className: "re-palette-trigger",
          "aria-expanded": open,
          "aria-label": t("settings.palette.aria"),
          disabled: !enabled,
          onClick: () => setExpanded(true),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "re-bars", "aria-hidden": "true", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", {}),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", {}),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", {})
            ] }),
            t("settings.palette.label")
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-palette-picker", hidden: !open, ref: tray, onKeyDown: navigate, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { role: "radiogroup", "aria-label": t("settings.palette.aria"), children: [
          PALETTES.map((palette) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              role: "radio",
              className: "re-palette-swatch",
              "aria-checked": palette.id === selected,
              tabIndex: palette.id === selected ? 0 : -1,
              "aria-label": t(palette.labelKey),
              title: t(palette.labelKey),
              disabled: !enabled,
              style: { "--re-dot": palette.accent },
              onClick: () => {
                paletteStore.set(palette.id);
                close();
              }
            },
            palette.id
          )),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "re-tray-divider", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": custom,
              tabIndex: custom ? 0 : -1,
              className: "re-custom-palette",
              disabled: !enabled,
              "aria-label": t("settings.palette.custom"),
              title: t("settings.palette.custom"),
              onClick: () => picker.current?.click(),
              children: !custom && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 16 16", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M3 8h10M8 3v10" }) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "input",
          {
            ref: picker,
            type: "color",
            hidden: true,
            value: paletteColor(selected),
            readOnly: true,
            disabled: !enabled,
            "aria-label": t("settings.palette.custom")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "re-tray-close", "aria-label": t("settings.palette.close"), onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 16 16", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "m4 4 8 8m0-8-8 8" }) }) })
      ] })
    ] })
  ] });
}
var reportedCapabilities = /* @__PURE__ */ new Set();
function reportOnce(message, method) {
  if (reportedCapabilities.has(message)) return;
  reportedCapabilities.add(message);
  console[method](`${LOG_PREFIX} ${message}`);
}
function apply(ctx) {
  const slots = ctx.get("slots");
  const modelDirectories = ctx.get("modelDirectories");
  const connection = ctx.get("connection");
  const locale = ctx.get("locale");
  const capabilities = clientCapabilities({ slots, modelDirectories, locale, connection });
  if (!capabilities.seat || modelDirectories === void 0) {
    reportOnce(unsupportedMessage(capabilities), "error");
    return;
  }
  for (const note of capabilities.degraded) reportOnce(note, "info");
  const rpc = connection?.rpc;
  const adapt = makeAdaptationService(rpc);
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "reasoning-effort: dictionaries");
  ctx.effect(() => {
    const style = document.createElement("style");
    style.dataset.plugin = "@missher/dsh-reasoning-effort";
    style.textContent = CSS + PIXEL_CSS;
    document.head.appendChild(style);
    return () => style.remove();
  }, "reasoning-effort: styles");
  ctx.effect(() => {
    const syncStorage = (event) => {
      if (event.key === ENABLED_STORAGE_KEY) {
        enabledStore.set(event.newValue !== "false", false);
      } else if (event.key === PALETTE_STORAGE_KEY) {
        paletteStore.set(event.newValue ?? DEFAULT_PALETTE_ID, false);
      }
    };
    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, "reasoning-effort: preference sync");
  registerModelSettings(ctx);
  ctx.slots.inject(
    SETTINGS_SLOT,
    () => ctx.slots.register(
      { name: SETTINGS_SLOT, id: "reasoning-effort-enabled", order: 15, locale: NS },
      (props) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "re-settings", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "re-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ReasoningEffortSetting, { ...props }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PaletteSetting, { ...props })
      ] }) })
    )
  );
  ctx.slots.inject(SLOT, () => {
    let disposeModelSeat;
    const syncModelSeat = () => {
      if (!enabledStore.getSnapshot()) {
        disposeModelSeat?.();
        disposeModelSeat = void 0;
        return;
      }
      if (disposeModelSeat !== void 0) return;
      disposeModelSeat = ctx.slots.register(
        {
          name: SLOT,
          priority: -100,
          locale: NS,
          inject: (sessionId) => {
            const controller = modelDirectories.directoryFor(sessionId);
            return {
              sessionId,
              available: true,
              controller,
              directory: controller.store,
              load: () => controller.load().then(() => void 0, () => void 0),
              select: (selection) => controller.select(selection).then((result) => {
                requireAcceptedSelection(result);
                return true;
              }).catch(() => false),
              adapt,
              contextBudgetRpc: rpc,
              setTeamEnabled: typeof rpc?.call === "function" ? async (enabled) => {
                const result = await rpc.call("/api", "agentTeams/setEnabled", { args: { agentId: sessionId, enabled } });
                if (result?.ok !== true) throw new Error(result?.error?.message ?? "Invalid Host response");
              } : void 0,
              // Read at copy time: a language switch must change the next copy,
              // not require the seat to remount.
              agentTutorial: () => locale?.getLocale().active === "zh" ? agent_tutorial_zh_default : agent_tutorial_en_default
            };
          }
        },
        ModelSeat
      );
    };
    const unsubscribe = enabledStore.subscribe(syncModelSeat);
    syncModelSeat();
    return () => {
      unsubscribe();
      disposeModelSeat?.();
    };
  });
}

    return module.exports;
  },
});
