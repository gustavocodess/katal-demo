import { ICellRendererParams } from 'ag-grid-community';
interface SlotRendererParams extends Partial<ICellRendererParams> {
    cellSlotNameGenerator: (data: any, index: number) => string;
}
declare class SlotRenderer {
    el: HTMLSlotElement;
    init(params: SlotRendererParams): void;
    getGui(): HTMLSlotElement;
    refresh(): boolean;
}
export { SlotRenderer };
