import { KatLitElement } from '../shared/base';
/**
 * @component {kat-alert} KatalAlert An alert is a component that conveys extra important information related to either the page as a whole, or a particular section on a page.
 * @guideline Do For readability, maximum line width: 50-75 characters
 * @guideline Do For accessibility, always give the message in at least two of these three ways: color, text, icon
 * @guideline Do Convey the severity and urgency within the context of activity.
 * @guideline Do The title should be specific and informative enough that the customer understands what the issue is before they read any text below the title.
 * @guideline Do If populating the CTA slot with an action, use a single link (kat-link). In the rare case where there are multiple potential actions (such as snoozing an alert for one of several predetermined time periods) use a dropdown button, or text links within the content.
 * @guideline Dont It is not recommended to use multiple alerts in one page. If your rare use case requires this, stack the alerts ordered by the urgency with which the customers need to pay attention: error, warning, information, then success.
 * @status Production
 * @theme flo
 * @slot default Contents will be used as the description section of the alert.
 * @slot header Contents will be used as the header section of the alert.
 * @slot cta Contents will appear in the top-right corner of the alert. See guidelines for how this should be used.
 * @example Info {"header": "Informational Alert", "description": "Used to give users context.", "variant":"info"}
 * @example InfoWithCTA {"header": "Informational Alert", "description": "Used to give users context.", "variant":"info", "content":"<kat-link slot=\"cta\" tabindex=\"0\">Click Me</kat-link>"}
 * @example Success {"header": "Success Alert", "description": "Used to let users know an action was successful.", "variant":"success"}
 * @example Danger {"header": "Danger Alert", "description": "Can be used to let users know an error has occurred.", "variant":"danger"}
 * @example Warning {"header": "Warning Alert", "description": "Used to let users know they should be careful with an action they are to perform", "variant":"warning"}
 * @example Slots {"content": "<span slot=\"header\">Header set via <i>slot</i></span>Description set with default slot, can contain <b>arbitrary</b> html, like <a href=\"http://www.amazon.com\">links</a>."}
 * @a11y {keyboard}
 * @a11y {contrast}
 * @a11y {sr}
 */
export declare class KatAlert extends KatLitElement {
    /** The main text that will be displayed. May also be set via the `header` slot. */
    header?: string;
    /** The secondary text that will be displayed. May also be set via the `default` slot. */
    description?: string;
    /** Whether or not the alert is dismissed - Default is false */
    dismissed?: boolean;
    /** Whether the alert can be dismissed. When true, the alert will render without a close button. Defaults to false. */
    persistent?: boolean;
    /**
     * The state of the alert - Default is info
     * @enum {value} info Info alert - Default
     * @enum {value} success Success alert
     * @enum {value} danger Danger alert
     * @enum {value} warning Warning alert
     */
    variant: string;
    /**
     * Fires when alert dismisses.
     */
    private _dismiss;
    static get styles(): import("lit-element").CSSResult[];
    private _dismissAlert;
    private _closeOnKey;
    /**
     * The icon is large if both the header & description are set, otherwise it is
     * small.
     */
    private _getIconSize;
    private _childrenChanged;
    render(): import("lit-html").TemplateResult;
}
