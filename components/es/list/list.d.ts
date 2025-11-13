import { KatalComponent } from '../shared/base';
/**
 * @component {kat-list} KatalList Lists consist of related content grouped together.
 * @slot default Should be filled with `li` elements.
 * @example Ordered {"variant":"ordered","content":"<li>test<\/li> <li>test<\/li> <li>test<\/li>"}
 * @example Unordered {"variant":"unordered","content":"<li>test<\/li> <li>test<\/li> <li>test<\/li>"}
 * @example Bullet {"variant":"bullet","content":"<li>test<\/li> <li>test<\/li> <li>test<\/li>"}
 * @example Checkmark {"variant":"checkmark","content":"<li>test<\/li> <li>test<\/li> <li>test<\/li>"}
 * @status Production
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatList extends KatalComponent {
    static get observedAttributes(): string[];
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    /**
     * @required
     * @classprop {enum} variant This is the type of list - Default is unordered
     * @enum {value} ordered Ordered List
     * @enum {value} unordered Unordered List - Default
     * @enum {value} bullet Bulleted list
     * @enum {value} checkmark Checked list
     */
    get variant(): string;
    set variant(value: string);
    render(): void;
    attributeChangedCallback(): void;
}
