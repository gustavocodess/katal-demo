import { EventEmitter, KatLitElement } from '../../shared/base';
import { AdvancedFilterRendererProps } from '../shared-types';
export declare class DgSearch extends KatLitElement {
    showSearchDropDown: boolean;
    clientSideData: boolean;
    searchOptions: {
        name: string;
        value: string;
    }[];
    searchTerm: string;
    searchPlaceholder?: string;
    selectedDropDownOption?: string;
    isFilterApplied?: boolean;
    totalRowCount: number;
    totalRowCountAfterFilter: number;
    enableSearch: boolean;
    additionalFilter: boolean;
    advancedFilterRenderer?: AdvancedFilterRendererProps;
    appendAdvancedFilterComponents: (parent: Element) => void;
    katDataGrid: any;
    /** Emitted when search dropdown is changed */
    _searchDropdownChange: EventEmitter<{
        value: string;
    }>;
    createRenderRoot(): this;
    private _handleFormSubmit;
    private _handleClearAllFilterSearch;
    private _handleSearchDropdownChange;
    private camelize;
    updated(_changedProperties: Map<string | number | symbol, unknown>): void;
    clearFilterEl(): {};
    render(): import("lit-element").TemplateResult;
}
