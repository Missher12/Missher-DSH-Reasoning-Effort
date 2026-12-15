import { type ReactNode } from 'react';
import type { ReasoningEffortTranslate } from './locales.js';
export interface ContextBudgetRpc {
    call(channel: string, endpoint: string, payload: unknown): Promise<unknown>;
}
interface Route {
    sessionId: string;
    provider: string;
    model: string;
}
/** Reuse the model popover so no nested floating panel can clip at a window edge. */
export declare function ContextBudgetMenu({ rpc, route, locked, t, children, hideTrigger }: {
    rpc?: ContextBudgetRpc;
    route?: Route;
    locked: boolean;
    hideTrigger?: boolean;
    t: ReasoningEffortTranslate;
    children: ReactNode;
}): import("react").JSX.Element;
export {};
