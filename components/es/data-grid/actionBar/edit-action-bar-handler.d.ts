import { TemplateResult } from 'lit-element';
import { ActionBarHandler, KatDataGridActionBar } from './action-bar';
export declare class EditActionBarHandler implements ActionBarHandler {
    renderBarContent(container: KatDataGridActionBar): TemplateResult;
    firstUpdated(): void;
}
