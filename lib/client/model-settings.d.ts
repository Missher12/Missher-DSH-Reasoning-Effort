import type { Context } from '@deepseek-ai/cordis';
import type { ModelFieldsOwnerProps } from './model-fields-slot.js';
import type { ReasoningEffortTranslate } from './locales.js';
/** Register when the Models module declares the row extension; disposal follows that module. */
export declare function registerModelSettings(ctx: Context): void;
/** Edit one model; only its owner writes settings and enforces the revision. */
export declare function ModelReasoningSettings({ model, inherited, position, disabled, onChange, t }: ModelFieldsOwnerProps & {
    t: ReasoningEffortTranslate;
}): import("react").JSX.Element;
