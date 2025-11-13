import { KatLitElement } from '../../shared/base';
export declare class DgPagination extends KatLitElement {
    currentPage?: number;
    pageSize?: number;
    totalItems?: number;
    resultsPerPageOptions: number[];
    totalPageNum: number;
    displayedRowCount: number;
    indefiniteResultsSize: boolean;
    static get styles(): import("lit-element").CSSResult[];
    private _handleResultsPerPageChange;
    private _handlePaginationChange;
    render(): import("lit-element").TemplateResult;
}
