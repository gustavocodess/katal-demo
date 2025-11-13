import { KatLitElement } from '../shared/base';
/**
 * @component {kat-option} KatalOption An option that can be selected inside a <kat-dropdown>.
 * @status Production
 * @theme flo
 * @slot default The inner HTML of the option in the option list of the dropdown.
 */
export declare class KatOption extends KatLitElement {
    /** The value of the option. Will be the value of the dropdown when this option is selected. */
    value?: string;
    /**
     * The search key used to override the search behavior of this option. When the dropdown
     * is searchable and this field is present it will be used instead of the textContent for searching.
     */
    searchkey?: string;
    /** Whether the option is selected or not. */
    selected?: boolean;
    /** A disabled option displays in dimmed text and can't be selected. */
    disabled?: boolean;
    /** Indicates whether the dropdown should allow multiple selections. */
    multiple?: boolean;
    /**
     * Internal property, indicates whether the checkbox in multiple mode shall be checked fully or partially.
     * Used for Select All option.
     */
    indeterminate?: boolean;
    /**
     * Role attribute, used in place of HTML semantics.
     */
    role: string;
    static get styles(): import("lit-element").CSSResult[];
    firstUpdated(): void;
    renderSelectBox(): {};
    render(): import("lit-element").TemplateResult;
}
