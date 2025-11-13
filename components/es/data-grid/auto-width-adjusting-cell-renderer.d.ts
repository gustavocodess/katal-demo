import { ICellRendererComp, ICellRendererParams, ColDef } from 'ag-grid-community';
interface AutoWidthAdjustingCellRendererParams<TData = any, TValue = any> extends ICellRendererParams<TData, TValue> {
    renderer: ColDef['cellRenderer'];
}
export declare class AutoWidthAdjustingCellRenderer<TData = any, TValue = any> implements ICellRendererComp<TData> {
    root: HTMLSpanElement;
    renderer: ICellRendererComp | undefined;
    resizeObserver: ResizeObserver | undefined;
    intervalId: ReturnType<typeof setInterval> | undefined;
    constructor();
    /**
     * Fallback to wrapped renderer if property is not defined directly in this class.
     */
    get(target: this, prop: string): any;
    getGui(): HTMLSpanElement;
    init(params: AutoWidthAdjustingCellRendererParams<TData, TValue>): void;
    destroy(): void;
    refresh(params: ICellRendererParams<any, any>): boolean;
    isClassBasedRenderer(renderer: AutoWidthAdjustingCellRendererParams['renderer']): any;
}
export {};
