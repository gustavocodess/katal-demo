import { ICellRendererParams, RowNode } from 'ag-grid-community';
export interface ActionColumnRendererParams<TData = any, TValue = any> extends ICellRendererParams<TData, TValue> {
    isRowEditingEnabled: () => boolean;
    getOptions: () => {
        primaryKeyField: string;
        onEditRow: (node: RowNode<TData>) => unknown;
        onSaveRow: (rowId: string) => unknown;
        onCancelRow: (rowId: string) => unknown;
        customRenderer?: (data: TData) => unknown;
        isRowEditable?: (data: TData) => boolean;
        isRowDisabled?: (data: TData) => boolean;
    };
}
declare class ActionColumnRenderer<TData = any, TValue = any> {
    private eGui;
    private handleCancel?;
    private handleSave?;
    private handleEdit?;
    getGui(): HTMLDivElement;
    init({ getOptions, isRowEditingEnabled, ...params }: ActionColumnRendererParams<TData, TValue>): void;
    private _removeEventListeners;
    destroy(): void;
}
export { ActionColumnRenderer };
