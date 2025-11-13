import { ICellRendererParams } from 'ag-grid-community';
export interface BaseCellRendererParams extends Partial<ICellRendererParams> {
    renderCustomContent: (rootDiv: HTMLDivElement, rowNode: any, rowIndex: number) => void;
}
declare class BaseCellRenderer {
    private eGui;
    init(params: BaseCellRendererParams): void;
    getGui(): any;
    refresh(): boolean;
}
export { BaseCellRenderer };
