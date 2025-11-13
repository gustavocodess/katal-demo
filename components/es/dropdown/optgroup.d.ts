import { KatLitElement } from '../shared/base';
/**
 * @component {kat-optgroup} KatalOptgroup A grouping of <kat-option>'s that can be selected inside a <kat-dropdown>.
 * @status Production
 * @theme flo
 * @slot label The inner HTML of a label representing the grouping of options.
 * @slot default A kat-option. See kat-option slots for more details.
 */
export declare class KatOptgroup extends KatLitElement {
    /** The label of the option group. If searched for, will reveal itself and all children. */
    label: string;
    /** The icon of the option group. */
    icon?: string;
    /**
     * The search key used to override the search behavior of this option. When the dropdown
     * is searchable and this field is present it will be used instead of the label for searching.
     */
    searchkey?: string;
    /** A disabled option group displays in dimmed text and neither itself nor its children can be selected. */
    disabled?: boolean;
    /** Indicates whether the dropdown should allow multiple selections. */
    multiple?: boolean;
    /**
     * Internal property. Indicates whether the checkbox in multiple mode shall be checked fully or partially.
     * True when some, but not all, options within the group are selected.
     * Used for Select All option.
     */
    indeterminate?: boolean;
    /**
     * Internal property. Indicates whether the checkbox in multiple mode is selected when all child options are selected.
     * Used for Select All option.
     */
    selected?: boolean;
    static get styles(): import("lit-element").CSSResult[];
    firstUpdated(): void;
    renderSelectBox(): {};
    renderGroupLabel(): {};
    render(): import("lit-element").TemplateResult;
}
