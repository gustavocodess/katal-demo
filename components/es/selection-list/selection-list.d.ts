import { KatLitElement } from '../shared/base';
/**
 * @component {kat-selection-list} KatalSelectionList A control to allow users to choose between a vertical list of items.
 * @slot title Contents will be used as the selection list title.
 * @slot default Default slot for list items - must use kat-selection-list-item to work properly
 * @example Basic {"title": "Basic", "items":[ { "name":"First item", "value":"1" }, { "name":"Second item", "value":"2" }, { "name":"Third item", "value":"3" } ]}
 * @example Slots { "content": "<span slot=\"title\">Title</span><kat-selection-list-item value=\"basic\">Basic Item</kat-selection-list-item><kat-selection-list-item value=\"emoji\"><span>Emoji Item 😎</span></kat-selection-list-item><kat-selection-list-item><p>Selection list item with a badge!</p><kat-badge label=\"a kat-badge\" type=\"default\" variant=\"angled\"></kat-badge></kat-selection-list-item>"}
 * @status Production
 * @subcomponent ./selection-list-item.ts
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatSelectionList extends KatLitElement {
    /**
     * The text to display for the selection list
     * @required false
     */
    title: string;
    /** Value of currently-selected list item */
    selected?: string;
    /**
     * An array of list item objects to be displayed.
     * Items must be objects with name and value properties, e.g.: { name: "name", value: "value"}.
     * Attribute: requires stringified JSON
     * Property: requires an array
     */
    items?: {
        name: string;
        value: string;
    }[];
    /**
     * Role attribute.
     */
    role: string;
    /** Fires when one of the categories have been selected. */
    private _change;
    static get styles(): import("lit-element").CSSResult[];
    _handleClick(event: any): void;
    /**
     * Call to toggle the "selected" kat-selection-list-item with a provided value.
     * Fires the 'change' event.
     *
     * @katalmethod
     */
    select(value: any): Promise<void>;
    firstUpdated(): void;
    _handleKeyDown(event: any): void;
    _handleSelection(): void;
    _childrenChanged(): void;
    updated(values: any): void;
    render(): import("lit-html").TemplateResult;
}
