import { KatDataGrid } from './data-grid';
declare class GridFilterModule {
    grid: KatDataGrid;
    externalFilterStore: Record<string, any>;
    constructor(grid: KatDataGrid);
    applyCurrentFilterInStore(): void;
    clearCustomFilters: (filterNames: string[]) => void;
    clearCustomFilter: (name: string) => void;
    handleSearch: (e: any) => void;
    handleClearAllFilterAndSearch: () => void;
    isFilterApplied(): boolean;
    handleAllFilterButtonClicked: () => void;
    handleAdvancedFilterVisual: (grid: KatDataGrid) => void;
    appendAdvancedFilterComponents: (parent: HTMLElement, filterClass?: string) => void;
    appendFiltersInSideBar(): void;
    isFilterBarEmpty(grid: KatDataGrid): boolean;
    clearAllCustomFilters: () => void;
}
export { GridFilterModule };
