import { TemplateResult } from 'lit-element';
import { KatLitElement } from '../../shared/base';
/**
 * @component {kat-data-grid} KatDataGrid A data table that supports hooks for sorting, filtering, and pagination.
 * @guideline Do This is something you should do.
 * @guideline Dont This is something you should not do.
 * @event change An example of how to document an event.
 * @status Production
 * @theme flo
 * @example Default {"label": "hello"}
 */
export interface ActionBarHandler {
    renderBarContent(container: KatDataGridActionBar): TemplateResult;
    firstUpdated(container: HTMLElement): void;
}
export declare class KatDataGridActionBar extends KatLitElement {
    handler?: ActionBarHandler;
    createRenderRoot(): this;
    firstUpdated(): void;
    render(): TemplateResult;
}
