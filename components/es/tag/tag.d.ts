import { KatLitElement } from '../shared/base';
/**
 * @component {kat-tag} KatTag Tags provide an interactive element that triggers events, filters content, or makes a selection.
 * @guideline Do Keep tag text to 2 or fewer words whenever possible. Use numerals when appropriate.
 * @guideline Do Position tags in an appropriate context, close to the content they interact with.
 * @guideline Do Use Selectable tags in a group of two or more.
 * @guideline Dont Don’t use more than 1 or 2 words of text per tag.
 * @guideline Dont Don’t include icons or images.
 * @guideline Dont Don’t use tag to replace Button. Unlike buttons, which are persistent, tags present dynamic options relevant to the specific context.
 * @guideline Dont Don’t use tag to indicate static attributes such as quantity, measurement, or status. Use Badge instead.
 * @status Production
 * @theme flo
 * @example Default {"label": "Clickable", "type": "clickable"}
 * @example Dismissible {"label": "Dismissible", "type": "dismissible"}
 * @example Selectable {"label": "Selectable", "type": "selectable"}
 * @slot default Contents will be used as the main tag content.
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatTag extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** The text that will be displayed to the user. */
    label: string;
    /**
     * The type of tag to display to the user
     * @enum {value} clickable Used to trigger an event.
     * @enum {value} dismissible Used to trigger an event. Dismissible tags should be removed from the page on click.
     * @enum {value} selectable Used in a group of two or more to make selections and/or filter content.
     */
    type: 'clickable' | 'dismissible' | 'selectable';
    /** Whether or not a tag is selected. Only available on tags with type of 'selectable'. Default is false. */
    selected?: boolean;
    /** Whether or not the tag is dismissed. Only available on tags with a type of 'dismissible'. Default is false. */
    dismissed?: boolean;
    /** Whether or not the tag is disabled. Only available for tags with a type of 'selectable'. Cannot be mixed with 'selected'. Default is false. */
    disabled?: boolean;
    /** Defines the label read to screen-reader users when they select the tag. On dismissible tags, kat-aria-label is placed on the dismiss button instead of the tag.*/
    katAriaLabel?: string;
    /** Emits when tag is dismissed. To prevent tag from becoming hidden on click, call the preventDefault() method on the event. Only available for dismissible tags. */
    private _dismiss;
    shouldUpdate(changingProperties: Map<string, any>): boolean;
    private getAriaRole;
    private getDismissAriaLabel;
    private getSelectAriaLabel;
    private getAriaSelected;
    private getAriaDisabled;
    /**
     * Call to dismiss the tag. Emits the dismiss event.
     *
     * @katalmethod
     */
    dismiss(): Promise<void>;
    private handleClick;
    private handleKeydown;
    private renderDismissIcon;
    render(): import("lit-html").TemplateResult;
}
