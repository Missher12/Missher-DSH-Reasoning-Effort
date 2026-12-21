import { type ReactNode } from 'react';
import type { ReasoningEffortTranslate as Translate } from './locales.js';
export declare function Chevron({ back }: {
    back?: boolean;
}): import("react").JSX.Element;
export declare function Back({ t, onClick, label, title, className }: {
    t: Translate;
    onClick: () => void;
    label?: string;
    title?: string;
    className?: string;
}): import("react").JSX.Element;
interface ChoiceItem {
    id: string;
    label: string;
    detail?: string;
    title?: string;
    selected: boolean;
    disabled?: boolean;
    onChoose: () => void;
}
/** Only the composer model picker uses a continuous list. Settings retain their existing paging. */
export declare function Choices({ items, t, label, className, busy, search, empty, segmented, continuous }: {
    items: ChoiceItem[];
    t: Translate;
    label: string;
    className?: string;
    busy?: boolean;
    search?: string;
    empty?: string;
    segmented?: boolean;
    continuous?: boolean;
}): import("react").JSX.Element;
/** The browser breaks the text at line boundaries. All copy actions use the original source. */
export declare function GuidePages({ t, children, back }: {
    t: Translate;
    children: ReactNode;
    back: () => void;
}): import("react").JSX.Element;
export {};
