import { KatLitMobileElement } from '../shared/base';
/**
 * @component {kat-tab-overflow} KatTabOverflow A tab element used to display overflow kat-tab elements.
 */
export declare class KatTabOverflow extends KatLitMobileElement {
    /** The ID of the tab. Should be unique among the set of tabs. The `selected` attribute of the parent `kat-tabs` element will update to this value when this tab is selected. */
    tabId: string;
    /** The contents of the tab's label. */
    label?: string;
    /** An additional label to mark a tab with special significance. */
    status?: string;
    /** A read-only attribute, whether this tab is selected. To programmatically set the selected tab, use the parent kat-tabs' `selected` property instead. */
    selected?: boolean;
    /** whether overflow is visible. */
    isOverflowVisible?: boolean;
    /** What tab in the dropdown is selected. */
    overflowSelected?: number;
    preventNextClose: boolean;
    private _select;
    /** @private */
    private _overflowBlur;
    static get styles(): import("lit-element").CSSResult[];
    _uniqueId: string;
    private _content;
    constructor();
    firstUpdated(): void;
    _positionOverflow(): void;
    focusContent(): void;
    _handleBlur(e: any): void;
    _overflowChildBlur(e: any): void;
    _focus(): void;
    _keydown(e: any): void;
    _focusOut(): void;
    _mousedown(): boolean;
    render(): import("lit-element").TemplateResult;
}
