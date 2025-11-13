import { CellEditingStartedEvent, CellEditRequestEvent, RowEditingStoppedEvent, RowValueChangedEvent } from 'ag-grid-community';
import { KatDataGrid } from './data-grid';
export declare enum EditState {
    INACTIVE = "INACTIVE",
    BULK_EDITING = "BULK_EDITING",
    BULK_CANCELLING = "BULK_CANCELLING",
    BULK_SAVING = "BULK_SAVING",
    SINGLE_ROW_EDITING = "SINGLE_ROW_EDITING",
    SINGLE_ROW_CANCELLING = "SINGLE_ROW_CANCELLING",
    SINGLE_ROW_SAVING = "SINGLE_ROW_SAVING"
}
declare class GridEditorModule {
    grid: KatDataGrid;
    editingRowId: string;
    editChangeTracker: Record<string, {
        original: Record<string, any>;
        changed: Record<string, any>;
    }>;
    constructor(grid: KatDataGrid);
    onRowValueChanged(e: RowValueChangedEvent): void;
    onCellEditingStarted(e: CellEditingStartedEvent): void;
    startEditingRow(rowIndex: any): void;
    startEditingCell(rowIndex: any, colKey: any): void;
    handleBulkEditClick(): void;
    onSaveBulkEditingClicked(): void;
    saveBulkEditing(): void;
    onCancelBulkEditingClicked(): void;
    cancelBulkEditing(): void;
    rollbackBulkEdit(): void;
    exitEditing(): void;
    updateBulkChangeTracker(id: string, field: keyof any & string, newValue: any, original?: any): void;
    onStartEditRowClicked(rowNode: any, rowAlreadyEditing?: boolean): void;
    onCancelRowEditClicked(): void;
    cancelSingleRowEdit(): void;
    rollbackSingleRowEdit(): void;
    onSaveRowEditClicked(): void;
    saveSingleRowEdit(newData: any): void;
    onCellEditingStopped(): void;
    onRowEditingStopped(event: RowEditingStoppedEvent): void;
    onCellEditRequest: (event: CellEditRequestEvent<any>) => void;
}
export { GridEditorModule };
