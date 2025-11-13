import { KatLitElement } from '../shared/base';
/**
 * @component {kat-selection-list-item} KatalSelectionListItem Child component of selection-list-item
 * @slot default Default slot for list items - must use kat-selection-list-item to work properly
 */
export declare class KatSelectionListItem extends KatLitElement {
    /** Whether the list item is selected */
    selected?: boolean;
    /** Associated value. Used by parent selection list when selected */
    value?: string;
    /**
     * Role attribute.
     */
    role: string;
    /**
     * Text to appear within the default slot. Is overridden if slot content exists.
     *
     */
    name?: string;
    firstUpdated(): void;
    render(): import("lit-html").TemplateResult;
}
