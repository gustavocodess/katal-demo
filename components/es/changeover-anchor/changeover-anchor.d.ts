import { KatLitElement } from '../shared/base';
/**
 * @component {kat-changeover-anchor} KatalChangeover The changeover can be used when no page reload is necessary, but it is important to provide immediate feedback to the user about the action they've taken. They're an alternative to more traditional inline notifications such as a <a href="/components/statusindicator/">Status Indicator</a> or an <a href="/components/alert/">Alert</a>.
 * @guideline Do Use when you must provide immediate feedback to the user, but it doesn’t make sense, or you don't have enough room, to provide that feedback inline.
 * @guideline Do The feedback should be lightweight and simple in nature.
 * @guideline Do Connect the message in the changeover to the action that spawned it.
 * @guideline Dont Don't include interaction (buttons, hyperlinks, etc.,) or images in a changeover.
 * @guideline Dont Don't use for complex decision making or dwell experiences. They appear and disappear too quickly.
 * @guideline Dont Don't create a multi-step changeover. With the exception of a loading state, a changeover is, by definition, only one step.
 * @guideline Do If populating the CTA slot with an action, use a single link (kat-link). In the rare case where there are multiple potential actions (such as snoozing a changeover for one of several predetermined time periods) use a dropdown button, or text links within the content.
 * @status Production
 * @theme flo
 * @slot default Content that the changeover will display
 * @slot cta Contents will appear on the right of the text in the changeover. See guidelines for how this should be used.

 * @example Simple {
 * "align-x": "left",
 * "align-y": "center",
 * "content": "
 *   <p>Example content that the changeover will overlap!</p>
 *   <kat-button id=\"kat-changeover-anchor-trigger\" label=\"Trigger (show)\" variant=\"primary\"></kat-button>
 * ",
 * "script": "
 *   var anchor = document.querySelector(\"#preview kat-changeover-anchor\");
 *   var trigger = document.querySelector(\"#preview #kat-changeover-anchor-trigger\");
 *   trigger.addEventListener(\"click\", function () {
 *       anchor.show({
 *          icon: \"success\",
 *          label: \"You did it\",
 *       });
 *   });
 * "}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatChangeoverAnchor extends KatLitElement {
    /**
     * Defines how the changeover is aligned horizontally inside the anchor.
     * @enum {value} left Align to the left side.
     * @enum {value} center Align to the center. This is the default.
     * @enum {value} right Align to the right side.
     */
    alignX: string;
    /**
     * Defines how the changeover is aligned vertically inside the anchor.
     * @enum {value} top Align to the top side.
     * @enum {value} center Align to the center. This is the default.
     * @enum {value} bottom Align to the bottom side.
     */
    alignY: string;
    /** Determines whether to show or hide the changeover's close icon */
    dismissable?: boolean;
    /**
     * Specifies how many milliseconds the changeover displays for until it is automatically hidden. This attribute is the
     * fallback value, the dismissDelay specified when calling the "show" method take precedence. Defaults to 5000.
     */
    dismissDelay: number;
    /** Locale for the dismissable button label string */
    locale?: string;
    private _childrenChanged;
    _changeoverVisible: boolean;
    _config: any;
    _autoDismissTimeout: any;
    /** Fires when changeover appears the first time. */
    private _show;
    /** Fires when changeover state changes while visible. */
    private _change;
    /** Fires when the changeover is hidden. */
    private _hide;
    static get styles(): import("lit-element").CSSResult[];
    firstUpdated(): void;
    /**
     * Contains the configuration of the changeover.
     * @typedef {Object} ChangeOverConfig
     * @property {string} icon The type of icon to display (shown on the left side).
     * @property {string} label The label to display (shown on the right side). Truncates with an ellipsis if larger than the container.
     * @property {string} ariaLabel The label read to screenreader users. Should be used to describe both the icon and context.
     * @property {boolean} sticky If true, then the changeover displays until it's changed or hidden. Takes precedence over dismissDelay. Defaults to false.
     * @property {number} dismissDelay Specifies how many milliseconds the changeover will display for until it is automatically hidden.
     */
    /**
     * Shows the changeover and changes it's state based on the config object passed.
     * @katalmethod
     * @param {ChangeOverConfig} config
     */
    show(config: any): void;
    /**
     * Hides the changeover or does nothing if the changeover is already hidden.
     * @katalmethod
     */
    hide(): void;
    _alignToFlex(alignValue: any): "center" | "flex-start" | "flex-end";
    render(): import("lit-element").TemplateResult;
}
