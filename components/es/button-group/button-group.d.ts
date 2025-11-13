import { KatLitElement } from '../shared/base';
/**
 * @component {kat-button-group} KatalButtongroup Button groups display multiple selectable options adjacent to one another.
 * @status production
 * @theme flo
 * @slot default Should be filled with `kat-button` elements, of which only one can be selected at a time. Each `kat-button` should have a `value` attribute.
 * @guideline Do Each button provided is a separate option.
 * @example SentimentChoice {"value": "", "disabled": false, "content": "<kat-button label='Strongly Agree' value=\"strong_agree\"><\/kat-button>\r\n<kat-button label='Agree' value=\"agree\"><\/kat-button>\r\n<kat-button label='Neutral' value=\"neutral\"><\/kat-button>\r\n<kat-button label='Disagree' value=\"disagree\"><\/kat-button>\r\n<kat-button label='Strongly Disagree' value=\"strong_disagree\"><\/kat-button>"}
 * @example SentimentChoicePreselected {"value": "neutral", "disabled": false, "content": "<kat-button label='Strongly Agree' value=\"strong_agree\"><\/kat-button>\r\n<kat-button label='Agree' value=\"agree\"><\/kat-button>\r\n<kat-button label='Neutral' value=\"neutral\"><\/kat-button>\r\n<kat-button label='Disagree' value=\"disagree\"><\/kat-button>\r\n<kat-button label='Strongly Disagree' value=\"strong_disagree\"><\/kat-button>"}
 * @example SentimentChoicePreselectedDisabled {"value": "neutral", "disabled": true, "content": "<kat-button label='Strongly Agree' value=\"strong_agree\"><\/kat-button>\r\n<kat-button label='Agree' value=\"agree\"><\/kat-button>\r\n<kat-button label='Neutral' value=\"neutral\"><\/kat-button>\r\n<kat-button label='Disagree' value=\"disagree\"><\/kat-button>\r\n<kat-button label='Strongly Disagree' value=\"strong_disagree\"><\/kat-button>"}
 * @example SentimentChoiceOverflow {"value": "", "disabled": false, "content": "<kat-button label='Strongly Agree' value=\"strong_agree\"><\/kat-button>\r\n<kat-button label='Agree' value=\"agree\"><\/kat-button>\r\n<kat-button label='Neutral' value=\"neutral\"><\/kat-button>\r\n<kat-button label='Disagree' value=\"disagree\"><\/kat-button>\r\n<kat-button label='Strongly Disagree' value=\"strong_disagree\"><\/kat-button>\r\n<kat-button slot=\"overflow\" label='No Answer' value=\"no_answer\"><\/kat-button>\r\n<kat-button slot=\"overflow\" label='Skipping' value=\"skipping\"><\/kat-button>"}
 * @a11y {keyboard}
 * @a11y {contrast}
 */
export declare class KatButtonGroup extends KatLitElement {
    /**
     * Whether group is disabled.
     * @type {boolean}
     */
    disabled?: boolean;
    /**
     * When true, buttons are automatically moved into the overflow slot. Default false.
     * @type {boolean}
     */
    responsive?: boolean;
    /**
     * Current value based on selected button.
     * @type {string}
     */
    value?: string;
    /**
     * Whether element overflow is expanded.
     * @type {boolean}
     */
    get expanded(): boolean;
    set expanded(val: boolean);
    /**
     * Locale to identify the language used in fixed labels.
     * Use this property/attribute to override the automatic language detection.
     * @type {string}
     */
    locale?: string;
    /**
     * Triggers when a user chooses an option.
     */
    private _change;
    /**
     * Fires whenever dropdown expands.
     */
    private _expand;
    /**
     * Fires when dropdown collapses.
     */
    private _collapse;
    private _isExpanded;
    private _triggerClickIsBubbling;
    private _defaultSlotButtons?;
    private _overflowSlot?;
    static get styles(): import("lit-element").CSSResult[];
    constructor();
    firstUpdated(): void;
    /**
     * Click events are allowed to bubble up through user provided buttons and our trigger.
     * It eventually reaches here where _triggerLastClicked will be reset OR collapsed if expanded.
     */
    private _handleWindowClick;
    /**
     * Handles window resize event with 150ms debounce.
     */
    private _handleWindowResizeDebounced;
    /**
     * Supports single wrapper with KatButtons OR multiple KatButtons with slot="overflow"
     */
    private _getOverflowButtons;
    /**
     * Currently only called by window resize and limited to `responsive`.
     * Default `responsive` behavior may be adjusted in future major version.
     */
    private _adjustButtonSlots;
    private get _overflowTriggerLabel();
    private _handleSlotChange;
    private _handleFocusOut;
    private _handleToggleClick;
    private _handleClick;
    private _setAndReturnButtonSelected;
    private _getHtml;
    render(): import("lit-element").TemplateResult;
}
