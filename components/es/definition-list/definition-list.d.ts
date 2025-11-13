import { KatLitElement } from '../shared/base';
/**
 * @component {kat-definition-list} KatDefinitionList Definition List description.
 */
export declare class KatDefinitionList extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Display the definition list vertically. */
    vertical?: boolean;
    render(): import("lit-element").TemplateResult;
}
