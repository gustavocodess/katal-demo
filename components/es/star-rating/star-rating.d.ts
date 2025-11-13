import { KatLitElement } from '../shared/base';
/**
 * @component {kat-star-rating} KatStarRating Stars can display a rating value or allow users to input a rating on a scale of 1-5 stars.
 * @guideline Do Star ratings can be filled in half-star or full-star increments.
 * @guideline Dont Don't use gradients or change the fill colors.
 * @guideline Do Don't let the input variant allow users to select a rating.
 * @guideline Do Do use the default variant to display a rating.
 * @guideline Dont StarRating and StarRatingWithLink variants are to be used for display purposes only. StarRatingInput and StarRatingInputWithError are to be used only as inputs (not for display).
 * @example StarRating {"value": "4.5","review":"236"}
 * @example StarRatingWithLink {"value": "2","review":"236","href":"https://www.amazon.com"}
 * @example StarRatingInput {"variant": "input", "name": "starExample", "label": "Rate this product"}
 * @example StarRatingInputWithError {"value": "2","variant": "input", "label": "Rate this product", "error-label": "Please choose a rating", "name": "starErrorExample"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatStarRating extends KatLitElement {
    private uniqueId;
    private _uniqueGradientId;
    /**
     * The score that will be displayed as full stars and half-stars as averaged from all ratings.
     * Note that semantically this number should not be less than 0 or more than the rendered star count.
     * However we will not throw errors for values out of range.
     * @required
     * @type {string | number}
     */
    get value(): number;
    set value(value: number);
    /** The star rating label */
    label?: string;
    /** The review text */
    review?: string;
    /** The text to show if there is an error. */
    errorLabel?: string;
    /** This will make the star rating component a clickable link */
    href?: string;
    /**
     * The number of stars to display. Defaults to 5. Minimum amount of stars rendered is 1 and max is 10.
     * @type {string | number}
     */
    get stars(): number;
    set stars(value: number);
    /**
     * Defines if the component can be used to display or set a rating.
     * @enum {value} default Component is display only.
     * @enum {value} input Component is used to select star rating.
     */
    variant?: string;
    /** The name of this as an input inside a form. */
    name?: string;
    /** Locale for katal provided strings */
    locale?: string;
    /**
     * @deprecated
     * These will both be removed in 1.3 in favor of requiring these values to
     * be set as numbers.
     */
    _value: number;
    _stars: number;
    /** Fires when the user selects a different rating. */
    private _change;
    static get styles(): import("lit-element").CSSResult[];
    constructor();
    updated(changedProps: any): void;
    setupFormInput(input: HTMLInputElement): void;
    private _processNumericUpdates;
    private _handleEvent;
    private _onClick;
    private _onKeyPress;
    private _starLabelText;
    createRenderRoot(): ShadowRoot;
    render(): import("lit-element").TemplateResult;
    _createStarsElement(): import("lit-element").TemplateResult;
    _createGradientDefinition(): import("lit-element").SVGTemplateResult;
    _createStar(type: any, index: any): import("lit-element").TemplateResult;
    _getRatingFromStarEvent(evt: any): number;
}
