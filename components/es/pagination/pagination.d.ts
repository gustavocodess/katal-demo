import { KatLitElement } from '../shared/base';
/**
 * @component {kat-pagination} KatalPagination Pagination breaks large amounts of data into separate pages and allows the user to navigate between those pages.
 * @example Default {"total-items": "1000", "items-per-page": "10", "page":"4"}
 * @example OpenEnded {"open-ended": "true", "total-items": "10", "items-per-page": "10", "page": "1", "script": "
 *   const openEnded = document.querySelector(\"#preview kat-pagination\");
 *   openEnded.addEventListener('change', event => {
 *     if (event.detail.page > openEnded.totalPages) {
 *       openEnded.totalItems += 10;
 *     }
 *   });
 * "}
 * @example Footer {"variant": "footer", "total-items": "97", "items-per-page": "10", "page": "1"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatPagination extends KatLitElement {
    private __totalItems;
    private __itemsPerPage;
    private __page;
    /** Deprecated - use `change` instead. Fired when the selected page changes via user interaction. */
    private _pagechanged;
    /** Fires when the selected page changes via user interaction. */
    private _change;
    /** Fires when the items per page changes via user interaction. */
    private _itemsPerPageChange;
    /**
     * The total number of items available for pagination.
     * @required
     */
    get totalItems(): number;
    set totalItems(val: number);
    /**
     * The number of items that will be displayed on a single page.
     * Used to calculate total pages. Defaults to 10.
     */
    get itemsPerPage(): number;
    set itemsPerPage(val: number);
    /**
     * Defines the options available to change itemsPerPage to.
     * Only used when variant is 'footer'. Defaults to [10, 25, 50].
     */
    itemsPerPageOptions?: number[];
    /**
     * The currently selected page.
     * @required
     */
    get page(): number;
    set page(val: number);
    /**
     * When set, adds an ellipsis after the last page. Used for data sets with an indeterminate number of pages.
     */
    openEnded?: boolean;
    /**
     * The display mode of the pagination. Defaults to 'base'.
     * @enum {value} base A single pagination nav is displayed
     * @enum {value} footer a\A "current items" info span and an "items per page" selector are displayed as well.
     */
    variant?: 'base' | 'footer';
    /**
     * Currently active locale, used to localize labels.
     */
    locale?: string;
    static get styles(): import("lit-element").CSSResult[];
    /**
     * The total number of pages, calculated from `totalItems` and `itemsPerPage`. Readonly.
     */
    get totalPages(): number;
    handleKeydown(e: any): void;
    handleNavClick(e: any): void;
    handlePageClick(e: any): void;
    _pageChanged(): void;
    _generatePages(): any[];
    renderPagination(): import("lit-element").TemplateResult;
    renderCurrentItemsInfo(): import("lit-element").TemplateResult;
    renderPerPageSelector(): import("lit-element").TemplateResult;
    render(): import("lit-element").TemplateResult;
}
