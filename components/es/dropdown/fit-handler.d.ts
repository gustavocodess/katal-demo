interface FitHandlerProps {
    element: HTMLElement & {
        maxHeight?: string;
    };
    innerContainer: HTMLElement;
    flipUppable: boolean;
    additionalOptions?: {
        additionalPaddingBelow: number;
    };
}
export declare function fitHandler(element: FitHandlerProps['element'], innerContainer: FitHandlerProps['innerContainer'], flipUppable: FitHandlerProps['flipUppable'], additionalOptions?: FitHandlerProps['additionalOptions']): FitHandler;
declare class FitHandler {
    private flipUppable;
    private element;
    private innerContainer;
    private availableSpaceAbove;
    private availableSpaceBelow;
    constructor(element: FitHandlerProps['element'], innerContainer: FitHandlerProps['innerContainer'], flipUppable: FitHandlerProps['flipUppable'], additionalOptions?: FitHandlerProps['additionalOptions']);
    dropUp(): void;
    removeDropUp(): void;
    isDroppedUp(): boolean;
    setMaxHeight(maxHeight: any): void;
    getOverflowParent(element: any): any;
    scrollToHighlightedOption(): void;
    fit(): void;
}
export {};
