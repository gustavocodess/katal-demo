import { KatLitElement } from '../shared/base';
/**
 * @component {kat-summary} KatSummary The summary component allows builders to summarize information collected and decisions made through a workflow, and provide a place for actions, if relevant.
 * @slot default Content for the summary.
 * @slot actions Optional actions for the summary.
 * @status Production
 * @example Default {"header": "Example Header", "subheader": "Example Subheader", "content": "<div slot=\"actions\"><kat-button>Action</kat-button></div>"}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatSummary extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Header that will be displayed. */
    header?: string;
    /** Subheader that will be displayed. */
    subheader?: string;
    render(): import("lit-element").TemplateResult;
}
