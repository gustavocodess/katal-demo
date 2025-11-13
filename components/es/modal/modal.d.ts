import { KatLitElement } from '../shared/base';
/**
 * @component {kat-modal} KatalModal Modals are intentionally disruptive windows that surface one task or piece of information. They sit on top of the page contents, blocking user access and interaction with all other page elements.
 * @slot default Elements without a named slot attribute appear inside the main modal body.
 * @slot title Title element appears inside the modal header. Takes precedence over title property.
 * @slot footer Contents will be used as the modal footer. Add 'kat-group-horizontal' on a footer element to automatically space its children.
 * @example Basic {"visible": false, "content": "<span slot=\"title\">Modal Title</span><p>Lorem ipsum dolor sit amet, sit nihil utamur ne, alia persequeris sit id, usu ut erant quando. Primis deleniti scribentur sit ex.</p><p>The buttons in this example will not perform any actions. It is up the the application's logic to decide what happens when buttons are added to a Modal</p><div slot=\"footer\" class=\"kat-group-horizontal\"><kat-button variant=\"secondary\" label=\"Cancel\"></kat-button><kat-button label=\"Submit\"></kat-button></div>"}
 * @example noCloseIcon {"visible":false, "no-close-icon": true, "title": "Modal With No Close Icon", "content":"<p>Lorem ipsum dolor sit amet, sit nihil utamur ne, alia persequeris sit id, usu ut erant quando. Primis deleniti scribentur sit ex.</p><p>The buttons in this example will not perform any actions. It is up the the application's logic to decide what happens when buttons are added to a Modal</p><div slot=\"footer\" class=\"kat-group-horizontal\"><kat-button variant=\"secondary\" label=\"Cancel\"></kat-button><kat-button label=\"Submit\"></kat-button></div>"}
 * @example ScrollFixed { "visible": false, "content":"<span slot=\"title\">Scroll Modal Body</span><p>The buttons in this example will not perform any actions. It is up the the application's logic to decide what happens when buttons are added to a Modal</p><kat-box variant=\"white-junglemist\" ><p>Modal has a fixed header and footer... keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>You've reached the end!</p></kat-box><div slot=\"footer\" class=\"kat-group-horizontal\"><kat-button variant=\"secondary\" label=\"Cancel\"></kat-button><kat-button label=\"Submit\"></kat-button></div>"}
 * @example ScrollAll { "visible": false, "scroll-all": true, "content":"<span slot=\"title\">Scroll Entire Modal</span><p>The buttons in this example will not perform any actions. It is up the the application's logic to decide what happens when buttons are added to a Modal</p><kat-box variant=\"white-junglemist\" ><p>Modal scrolls along with the page... keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>keep scrolling</p><p>You've reached the end!</p></kat-box><div slot=\"footer\" class=\"kat-group-horizontal\"><kat-button variant=\"secondary\" label=\"Cancel\"></kat-button><kat-button label=\"Submit\"></kat-button></div>"}
 * @status Production
 * @theme flo
 * @guideline Do Modals can work effectively when the information being requested or presented is relevant or can streamline the completion of the current task.
 * @guideline Dont Don't use modal dialogs for nonessential information that is not related to the current user flow.
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatModal extends KatLitElement {
    /** Determines if the dialog is open or closed. */
    visible?: boolean;
    /**
     * Title text that will be displayed to the user. NOTE: title slot takes precedence over title property
     * @required false
     */
    title: string;
    /** Determines whether to show or hide the header's close icon */
    noCloseIcon?: boolean;
    /** Scroll the entirety of the modal along the page (no fixed header + footer). Defaults to false */
    scrollAll?: boolean;
    /** Prevent the modal from being closed when a non-modal element is clicked. When set to true, hide's the header's close icon. Defaults to false. */
    persistent?: boolean;
    /** Fires when the modal dialog is opened. */
    private _open;
    /** Fires when the modal dialog closes. */
    private _close;
    static get styles(): import("lit-element").CSSResult[];
    private _clickStartedOnModal;
    private _dialogTarget;
    constructor();
    _handleKeyPressEvent(event: any): void;
    _handleMouseDown(event: any): void;
    _handleMouseUp(event: any): void;
    /**
     * Call to close the modal. Fires the close event.
     *
     * @katalmethod
     */
    close(): Promise<void>;
    /**
     * Call to open the modal. Fires the open event.
     *
     * @katalmethod
     */
    open(): Promise<void>;
    _childrenChanged(): void;
    firstUpdated(): void;
    disconnectedCallback(): void;
    updated(changed: any): void;
    render(): import("lit-element").TemplateResult;
}
