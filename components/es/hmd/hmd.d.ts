import { KatLitElement } from '../shared/base';
/**
 * @component {kat-hmd} KatalHmd How’s My Driving (HMD) is a pop-up user satisfaction survey built on the modal component. It may open in a modal or be triggered by the "Feedback" tab in the lower-left corner.
 * @guideline Do Use to collect customer opinions on experiences or services.
 * @guideline Do Listen to the submit event to handle HMD submissions. Use the error attribute to communicate submission errors to the user.
 * @guideline Dont Modify question prompts or HTML inside of the component.
 * @guideline Dont Listen to the cancel button for click events. This button has been pre-wired to close the component.
 * @example Sample {"visible": false, "locale":"en-US", "rating":"0", "comment":"", "error":""}
 * @example Localized {"visible": false, "locale": "ja-JP", "rating":"0", "comment":"", "error":""}
 * @example Error {"visible": false, "locale":"en-US", "error": "Failed to submit your feedback. Please try again.", "rating":"3", "comment":"Your website is average."}
 * @example WithStarRating {"visible": false, "locale": "en-US", "rating":"0", "comment":"", "error":"", "rating-style":"stars"}
 * @example WithNumericalRating {"visible": false, "locale": "en-US", "rating":"0", "comment":"", "error":"", "rating-style":"numerical"}
 * @status Production
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatHmd extends KatLitElement {
    /** Determines if the HMD is visible to the user */
    visible: boolean;
    /** Error text to display */
    error: string;
    /** Warning text to display */
    warning?: string;
    /** Feedback provided by the user */
    comment: string;
    /**
     * The title of the form. Defaults to "Rate This Page"
     * @required false
     */
    title: string;
    /**
     * Numeric HMD sentiment rating (0-5), defaults to 0 for unselected
     * @type {string | number}
     */
    rating: number;
    /** Locale for the prompt text */
    locale: string;
    /**
     * Show success message instead of form
     * @enum {value} normal Shows the HMD form
     * @enum {value} busy Shows the HMD form, covered by a loading spinner to show that submission is in progress
     * @enum {value} success Shows a thank you message.
     */
    state: string;
    /** Subject provided by the user */
    subject: string;
    /**
     * The mode of the HMD - Default is modal
     * @enum {value} modal HMD will load as a modal - Default
     * @enum {value} inline HMD will load as an inline form
     */
    mode: string;
    /**
     * The style of the HMD rating- Default is emoji
     * @enum {value} emoji rating use emoji to rate - Default
     * @enum {value} stars rating use stars to rate
     * @enum {value} numerical rating use numbers to rate
     */
    ratingStyle: string;
    private _remaining;
    /** Fires when the user submits the HMD. */
    private _submit;
    /** Fires when the HMD is cancelled or otherwise hidden. */
    private _close;
    /** Fires when the HMD modal dialog opens. */
    private _open;
    connectedCallback(): void;
    disconnectedCallback(): void;
    createRenderRoot(): this;
    updated(changedProperties: any): void;
    handleRemaining(value: any): void;
    close(): Promise<void>;
    open(): Promise<void>;
    reset(): void;
    succeed(): void;
    render(): import("lit-element").TemplateResult;
    getContent(): import("lit-element").TemplateResult;
    getKatModalBody(state: any): import("lit-element").TemplateResult;
    getTextarea(): import("lit-element").TemplateResult;
    getDropDown(): import("lit-element").TemplateResult;
    getSatisfactionRatingOptions(rating: any): import("lit-element").TemplateResult;
    getStarRating(rating: any): import("lit-element").TemplateResult;
    getEmojiRatingIcons(rating: string | number): import("lit-element").TemplateResult[];
    getEmojiRating(rating: string | number): import("lit-element").TemplateResult;
    getNumRating(rating: any): import("lit-element").TemplateResult;
    cancelBtnClick(): void;
    submitBtnClick(): void;
    handleTextareaChange(event: any): void;
    handleTextareaInput(event: any): void;
    handleDropdownChange(event: any): void;
    handleStarRatingChange(event: any): void;
    handleRatingChangeEvents(event: any): void;
}
