import { KatLitElement } from '../shared/base';
/**
 * @component {kat-flashbar} KatalFlashbar A flashbar communicates the status or results of a user’s action at the page level.<br /> This component is deprecated. Use <a href="/components/alert/">Alert component</a> instead.
 * @guideline Do Convey the severity and urgency within the context of activity.
 * @guideline Do Provide a specific and informative title so that the customer understands what the issue is before they read any text below the title.
 * @guideline Dont Don't use multiple flashbars in one page. If your rare use case requires this, stack the flashbars ordered by the urgency with which the customers need to pay attention: error, warning, information, then success.
 * @status Production
 * @theme flo
 * @example Info {"header": "Informational Flashbar", "description": "Used to give users context.", "variant":"info","link-label":"link-as-button","link-href":"https://www.amazon.com"}
 * @example Success {"header": "Success Flashbar", "description": "Used to let users know an action was successful.", "variant":"success","link-label":"link-as-button","link-href":"https://www.amazon.com"}
 * @example Danger {"header": "Danger Flashbar", "description": "Can be used to let users know an error has occured.", "variant":"danger","link-label":"link-as-button","link-href":"https://www.amazon.com"}
 * @example Warning {"header": "Warning Flashbar", "description": "Used to let users know they should be careful with an action they are to perform", "variant":"warning","link-label":"link-as-button","link-href":"https://www.amazon.com"}
 * @a11y {keyboard}
 * @a11y {contrast}
 */
export declare class KatFlashbar extends KatLitElement {
    /** The main text that displays. */
    header: string;
    /** The secondary text that displays. */
    description?: string;
    /** Whether the flashbar has been dismissed - Default is false */
    dismissed?: boolean;
    /**
     * The state of the flashbar - Default is info
     * @enum {value} info Info alert - Default
     * @enum {value} success Success alert
     * @enum {value} danger Danger alert
     * @enum {value} warning Warning alert
     */
    variant: string;
    /** The text to display for the link. */
    linkLabel?: string;
    /** The location to navigate to. */
    linkHref: string;
    /**
     * Specifies how to open the link
     * @enum {value} _blank Opens in a new window
     */
    linkTarget: string;
    /**
     * Whether the default link click
     *     action should be prevented. Set this to true when using the "link-click"
     *     event to prevent page navigation.
     */
    linkPreventDefault?: boolean;
    /** Fires when the flashbar is dismissed. */
    private _dismissed;
    /** Fires when the link button has been clicked. Set "link-prevent-default" on the component to prevent page navigation. */
    private _linkclick;
    createRenderRoot(): this;
    dismissAlert(): void;
    closeOnKey(e: any): void;
    handleLinkClick(e: any): void;
    handleOnKey(e: any): void;
    render(): import("lit-element").TemplateResult;
}
