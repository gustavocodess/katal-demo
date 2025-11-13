import { RowNode, SelectionChangedEvent } from 'ag-grid-community';
import { KatDataGrid } from './data-grid';
declare class GridSelectionModule {
    grid: KatDataGrid;
    previousSelectionKeys?: string[];
    constructor(grid: KatDataGrid);
    getGroupHtmlCheckbox(node: RowNode): Element;
    handleNewRowsSelectionServerside(): void;
    getSelectedGroups(): RowNode<any>[];
    onRowSelected: () => void;
    selectDisplayedRows: () => void;
    deselectAllRows: () => void;
    selectionHasChanged(previousSelectionKeys: any, currSelection: any): boolean;
    onSelectionChanged: (event: SelectionChangedEvent) => void;
}
export { GridSelectionModule };
