import { KatLitElement } from '../shared/base';
/**
 * @component {kat-selection-card} KatSelectionCard Selection Cards allow users to select either a single option from several others (Single select card: Radio button) or allow users to evaluate each option independently and select one, multiple, or none (Multi-select card: Checkbox). They are collected into groups by the Selection Card Group component.
 * @guideline Do Use radio button card when there are more than 2 options, but the user may only select one.
 * @guideline Do When using radio button card, have one option selected by default, preferably the recommended or best option. This default must be safe from the user’s perspective.
 * @guideline Do Use checkbox card when the user may choose one or more options from a limited number of cards.
 * @guideline Don't use radio button cards for multi-select. Use checkbox cards instead.
 * @guideline Don’t use checkbox cards when a user needs to select only one option. Use radio button cards instead.
 * @guideline Don’t use selection cards to perform any actions, as they already have a toggle (checkbox/radio button) control.
 * @guideline Don't use a single selection card. They should always appear as a group.
 * @guideline Don’t use overflow menus or buttons in selection cards.
 * @status Production
 * @theme flo
 * @example Basic {"multiple": "true", "header": "Selection Card", "subheader": "Select a Kat", "body": "Selecting a kat informs us which kind of kat you like.", "footer": "Please select a kat. We would really like that.", "value": "kat", "imageSrc": "https://m.media-amazon.com/images/G/01/katal/internal/SquareCat1.jpg"}
 * @example BasicRadio {"multiple": "false", "header": "Selection Card", "subheader": "Select a Kat", "body": "Selecting a kat informs us which kind of kat you like.", "footer": "Please select a kat. We would really like that.", "value": "kat", "imageSrc": "https://m.media-amazon.com/images/G/01/katal/internal/SquareCat1.jpg"}
 * @example Slotted { "content": "<img slot=\"image\" src=\"https://m.media-amazon.com/images/G/01/katal/internal/SquareCat1.jpg\" alt=\"kitty kat\" /><span>Select a Kat</span><span slot=\"subheader\">Subheader text</span><span slot=\"body\">Body text</span><span slot=\"footer\">Footer text</span>"}
 * @slot default Elements without a named slot attribute appear in the header.
 * @slot subheader Subheader element
 * @slot body Body element
 * @slot footer Footer element
 * @slot image Image element
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatSelectionCard extends KatLitElement {
    /**
     * Title text that will be displayed to the user.
     * A title must be provided by either the header attribute or the default (unnamed) slot.
     */
    header?: string;
    /** Additional subheader text to be displayed. */
    subheader?: string;
    /** The primary text of the selection card. */
    body?: string;
    /** Footer text of the selection card. */
    footer?: string;
    /** Value of the option. */
    value: string;
    /** If `true`, styled as a checkbox for multi selection. Otherwise, styled as a radiobutton. */
    multiple?: boolean;
    /** Relative or absolute location from which to retrieve an image. */
    imageSrc?: string;
    /** Alt text to include with the image. Does nothing if imageSrc is not provided. */
    imageAlt?: string;
    /** Controls element interactivity. */
    disabled?: boolean;
    /** Whether the Selection Card is selected or not. */
    checked?: boolean;
    /** Emits when a Selection Card is selected or unselected. */
    private _change;
    static get styles(): import("lit-element").CSSResult[];
    updated(changedProperties: Map<string, any>): void;
    private handleRadioSelection;
    private handleCheckSelection;
    private onKeyDown;
    private onClick;
    private renderSelectable;
    private renderImage;
    render(): import("lit-element").TemplateResult;
}
