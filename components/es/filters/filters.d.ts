import { KatLitElement } from '../shared/base';
export declare enum KatFiltersAction {
    APPLY = "apply",
    CLEAR = "clear",
    FILTERS = "filters",
    SEARCH = "search",
    SETTINGS = "settings",
    SORT = "sort"
}
/**
 * @component {kat-filters} KatFilters Filters component
 */
export declare class KatFilters extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /**
     * @classprop {enum} KatFiltersAction @hidden
     * @enum {value} apply Apply action.
     * @enum {value} clear Clear action.
     * @enum {value} filters Filters action.
     * @enum {value} search Search action.
     * @enum {value} settings Settings action.
     * @private
     */
    /** Enables the search button */
    showActionSearch: boolean;
    /** Enables the Apply action */
    showActionApply: boolean;
    /** Enables the Clear action */
    showActionClear: boolean;
    /** Enables the Filters action */
    showActionFilters: boolean;
    /** Enables the Settings action */
    showActionSettings: boolean;
    /** Enables the Sort action */
    showActionSort: boolean;
    /**
     * Triggers when an action is clicked.
     */
    private _actionEvent;
    private _getRenderedSearch;
    private _getRenderedClear;
    private _getRenderedApply;
    private _getRenderedFilters;
    private _getRenderedSettings;
    private _getRenderedSort;
    render(): import("lit-element").TemplateResult;
}
