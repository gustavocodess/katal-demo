import { TemplateResult } from 'lit-element';
import { ActionBarHandler, KatDataGridActionBar } from './action-bar';
export declare class SelectionActionBarHandler implements ActionBarHandler {
    private selectedRowCount;
    constructor(rowsLength: number);
    renderBarContent(container: KatDataGridActionBar): TemplateResult;
    firstUpdated(container: Element): void;
    dropDownToDropUp(container: Element): void;
}
