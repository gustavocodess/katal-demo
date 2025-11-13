import { KatLitElement } from '../shared/base';
/**
 * @component {kat-selection-card-group} KatSelectionCardGroup A selection card group collects multiple selection cards under a single element to enable single- and multi-select across a set of cards.
 * @guideline Do Ensure kat-selection-cards have "radio" selection-type.
 * @status Production
 * @theme flo
 * @example Basic {"multiple": "true", "options": [{"header": "Please select this kat", "subheader": "This is a very good kat.", "body": "His name is Felix and he likes belly rubs", "footer": "He would be really disappointed if you didn't select him.", "value": "felix", "imageSrc": "https://m.media-amazon.com/images/G/01/katal/internal/SquareCat1.jpg"}, {"header": "Don't select this kat", "subheader": "This is not a good kat.", "body": "His name is Kyle and he scratches", "footer": "He would still be disappointed if you didn't select him though.", "value": "kyle", "imageSrc": "https://m.media-amazon.com/images/G/01/katal/internal/example_cat1._CB467620335_.png", "disabled": "true"}]}
 * @example SlottedWithKatGrid {"multiple": "false", "content": "
 *   <style>
 *     kat-selection-card {
 *       margin-bottom: 16px;
 *     }
 *   </style>
 *   <div class=\"kat-row\">
 *     <kat-selection-card class=\"kat-col-md-6\" value=\"1\">
 *       <span>Option 1</span>
 *     </kat-selection-card>
 *     <kat-selection-card class=\"kat-col-md-6\" value=\"2\">
 *       <span>Option 2</span>
 *     </kat-selection-card>
 *     <kat-selection-card class=\"kat-col-md-6\" value=\"3\">
 *       <span>Option 3</span>
 *     </kat-selection-card>
 *     <kat-selection-card class=\"kat-col-md-6\" value=\"4\">
 *       <span>Option 4</span>
 *     </kat-selection-card>
 *   </div>
 * "}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatSelectionCardGroup extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /**
     * The value or values of the currently selected Selection Card(s).
     */
    value?: string[];
    /** Controls whether or not multiple cards can be selected. */
    multiple?: boolean;
    /** An array of options used to populate the group with Selection Cards. Slotted Selection Cards will take precedence. */
    options?: {
        header: string;
        subheader?: string;
        body?: string;
        footer?: string;
        value: string;
        imageSrc?: string;
        imageAlt?: string;
        disabled?: boolean;
        checked?: boolean;
    }[];
    /** Emits when a child Selection Card is selected or unselected. */
    private _change;
    updated(changedProperties: any): void;
    private setCheckedBasedOnValue;
    private getSlottedChildren;
    private getShadowedChildren;
    private getChildren;
    private renderSelectionCards;
    private handleChange;
    render(): import("lit-html").TemplateResult;
}
