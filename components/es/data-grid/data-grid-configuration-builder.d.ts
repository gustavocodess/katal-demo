import { GridOptions, RowNode } from 'ag-grid-community';
import { DataGridColumn, DataGridServer, KatDataGrid } from './data-grid';
export interface RowEditOptions {
    isRowEditableCondition?: (row: any) => boolean;
    saveOnExit: boolean;
}
interface SubBuilder {
    actionColumnRenderer?: (actionColumnRenderer: KatDataGrid['actionColumnRenderer']) => SubBuilder;
    enableRowEditing?: (rowEditOptions?: RowEditOptions) => SubBuilder;
    disabledRows?: (isRowDisabledCondition: (row: any) => boolean) => SubBuilder;
    agGridOptionValues?: (options: GridOptions) => {
        apply: () => void;
    };
    apply: () => void;
}
export interface BuilderConfig {
    primaryKeyField: string | undefined;
    columns: DataGridColumn[] | undefined;
    isRowEditableCondition?: (row: any) => boolean;
    server: DataGridServer | undefined;
    enableRowEdit: boolean;
    saveOnExit: boolean;
    actionColumnRenderer: KatDataGrid['actionColumnRenderer'];
    isRowDisabledCondition?: (row: RowNode) => boolean;
    agGridOptionValues?: GridOptions;
}
export declare class DataGridConfigurationBuilder {
    private dataGrid;
    private columns;
    private server?;
    private agGridOptionValues?;
    private isRowEditableCondition?;
    private actionColumnRenderer;
    private saveOnExit;
    private primaryKeyField?;
    private enableRowEdit;
    private isRowDisabledCondition?;
    constructor(dataGrid: KatDataGrid);
    configure(required?: {
        primaryKeyField?: string;
        columns: DataGridColumn[] | null;
        server?: DataGridServer;
    }): SubBuilder;
}
export {};
