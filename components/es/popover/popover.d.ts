import { KatLitElement } from '../shared/base';
/**
 * @component {kat-popover} KatalPopover A popover displays simple or complex content to the user and can be set to appear when the user performs a hover, click, or focus action on text, a link, an icon, or another UI element. Learn more about the positioning nuance in the <a href="/design-system/tutorials/popover/">popover tutorial</a>.
 * @example ClickButtonTrigger {
 * "kat-aria-behavior": "tooltip",
 * "position": "bottom",
 * "trigger-type": "click",
 * "content": "
 *   <kat-button slot=\"trigger\" variant=\"primary\">Click me!</kat-button>
 *   This is an example popover triggered inline.
 * "}
 * @example ClickCustomTrigger {
 * "kat-aria-behavior": "tooltip",
 * "trigger-type": "click",
 * "position": "bottom",
 * "content": "
 *   <button slot=\"trigger\" class=\"kat-no-style\">
 *     Click here to trigger a popover
 *     <kat-icon name=\"arrow_drop_down\" size=\"small\" data-popover-anchor></kat-icon>
 *   </button>
 *   This is an example popover triggered inline.
 * "}
 * @example FocusTrigger {
 * "kat-aria-behavior": "tooltip",
 * "position": "right",
 * "trigger-type": "focus",
 * "content": "
 *   <kat-input slot=\"trigger\" type=\"text\" katal-1-2-spacing-fixes placeholder=\"Focus this to trigger popover\"></kat-input>
 *   This is an example popover triggered inline.
 * "}
 * @example Error {
 * "kat-aria-behavior": "tooltip",
 * "variant": "error",
 * "content": "
 *   <kat-button slot=\"trigger\" variant=\"primary\">Click me!</kat-button>
 *   This is an example popover triggered inline.
 * "}
 * @example Complex {
 * "kat-aria-behavior": "interactive",
 * "position": "right",
 * "content": "
 *   <kat-button slot=\"trigger\">Click me to show popover</kat-button>
 *   This is an example popover with complex content.
 *   <kat-input type=\"text\" label=\"Form input\" constraint-label=\"More text\"></kat-input>
 * "}
 * @example HoverButtonTrigger {
 * "kat-aria-behavior": "tooltip",
 * "position": "right",
 * "trigger-type": "hover",
 * "content": "
 *   <kat-button slot=\"trigger\" variant=\"primary\">Hover me!</kat-button>
 *   This is an example popover triggered inline.
 * "}
 * @subcomponent ./popover-trigger.ts
 * @subcomponent ./popover-hide.ts
 * @guideline Do Popover trigger should only include one interactive element to trigger the popover.
 * @guideline Dont Popovers triggered by focus should not contain any interactive elements.
 * @status Production
 * @slot default The contents will be used as the contents of the popover.
 * @slot trigger Optional, the contents will be used as the element that "triggers" the popover. The popover anchors to this element. It can be anchored to a sub-element of the trigger by adding a `data-popover-anchor` attribute on the desired anchor element.
 * @themes flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatPopover extends KatLitElement {
    /**
     * Determines if the popover is currently visible. This can be set to true/false if the popover has a trigger slot.
     * Otherwise, `show` should be called, passing in the element to anchor to as the first argument.
     */
    visible?: boolean;
    /** If present, the popover will not render. Child content is still rendered. */
    disabled?: boolean;
    /**
     * Determines how the user can hide the popover. Defaults to "click".
     * @enum {value} click Clicks outside the popover or its trigger will cause the popover to hide.
     * @enum {value} manual Popover will only hide when its trigger is clicked or unfocused, or the hide() method is called.
     */
    hideBehavior: 'click' | 'manual';
    /**
     * Determines the visual style of the popover. At present only affects the background and border color.
     * @enum {value} info Used for a standard neutral informational popover.
     * @enum {value} success Used to represent a successful state.
     * @enum {value} error Used to represent an error or invalid state.
     * @enum {value} alert Used to represent a warning.
     * @enum {value} white Non-semantic style with a white background and blue border.
     * @enum {value} snow Non-semantic style with an off-white background and a grey border.
     * @enum {value} azure Non-semantic style with an off-white background and a blue border.
     * @enum {value} jungle-mist Non-semantic style with a green background and no border.
     * @enum {value} zircon Non-semantic style with a grey background and no border.
     * @enum {value} tooltip Use when the popover is purely informational.
     */
    variant: string;
    /**
     * Defines how accessibility controls are designed for the popover and associated trigger. Defaults to "interactive".
     * Use "interactive" if your popover has interactive controls. This option will automatically create an invisible close button for screen readers and will
     * associate the popover with triggers that control it. Use "tooltip" if your popover is not interactive, e.g. it is text-only. This option will associate the popover
     * to the trigger and adds settings that should make screen readers announce the contents of the popover when displayed. Use "none" when your use-case for
     * the popover and trigger aren't covered by the other options. If you choose this option you should be careful to implement accessibility controls
     * correctly.
     * @enum {value} interactive
     * @enum {value} tooltip
     * @enum {value} none
     */
    katAriaBehavior: string;
    /**
     * Determines how a user triggers the associated popover to show and hide when interacting with this trigger.
     * Defaults to click.
     * @enum {value} click When clicked and the popover is hidden the popover will be shown and vice-versa.
     * @enum {value} focus When an element inside the trigger is focused the popover appears. If the element is blurred the popover closes.
     * @enum {value} hover Show the popover when an element inside the trigger is hovered. If the trigger is clicked, the popover will remain open until it loses focus. Otherwise, it will close when no longer hovered.
     */
    triggerType: 'click' | 'focus' | 'hover';
    /**
     * Determines which side of the trigger the popover will be anchored to. The popover will
     * try to anchor the side specified, unless there isn't enough room - then it will automatically flip to the other side.
     * Defaults to "bottom".
     * @enum {value} auto Position where there is the most space
     * @enum {value} auto-start Position where there is the most space, towards the start of the trigger
     * @enum {value} auto-end Position where there is the most space, towards the end of the trigger
     * @enum {value} top Position above
     * @enum {value} top-start Position above and to the left
     * @enum {value} top-end Position above and to the right
     * @enum {value} bottom Position below
     * @enum {value} bottom-start Position below and to the left
     * @enum {value} bottom-end Position below and to the right
     * @enum {value} right Position to the right
     * @enum {value} right-start Position to the right, near the top of the trigger
     * @enum {value} right-end Position to the right, near the bottom of the trigger
     * @enum {value} left Position to the left
     * @enum {value} left-start Position to the left, near the top of the trigger
     * @enum {value} left-end Position to the left, near the bottom of the trigger
     */
    position: string;
    /**
     * On small-width screens, a KatPopover will expand to the width of the viewport.
     * Setting this property to true will cause KatPopovers to expand only to the width of their content, as they do for desktop-sized screens.
     *
     * Defaults to false.
     */
    disableMobileFullWidth: boolean;
    static get styles(): import("lit-element").CSSResult[];
    _trigger: HTMLElement;
    _content: HTMLElement;
    _contentId: string;
    _currentAnchor: any;
    _currentTrigger: any;
    _wasOpenOnCapture: boolean;
    _ariaAnnounce: () => void;
    _popper: {
        hide: () => void;
        show: (anchor: HTMLElement) => void;
        setPlacement: (placement: string) => void;
    };
    constructor();
    firstUpdated(): void;
    updated(changed: any): void;
    /**
     * Programmatically show the popover. By default, it will anchor to the
     * element inside of the `trigger` slot. The anchor can further be customized
     * by adding a `data-popover-anchor` attribute to an element within the
     * trigger that should be used as the anchor instead.
     *
     * The popover can also be anchored to a completely different element, by
     * passing that element as the first argument to `show`.
     *
     * If no anchor is given, and this popover doesn't have an element in its
     * `trigger` slot, then this is a no-op.
     *
     * @method
     * @param {HTMLElement?} anchor An optional element to anchor to. By default, the element in the `trigger` slot is used.
     */
    show(anchor?: HTMLElement): Promise<void>;
    /**
     * Programmatically close the popover. Does nothing if the popover is not open.
     * @method
     */
    hide(): void;
    get _control(): Element;
    _onDocumentClickCapture: () => void;
    _onDocumentClick: (e: any) => void;
    private _onMediaQueryListChange;
    private _isPopperMobile;
    private _modifyPopperOffset;
    private _setPopperPlacement;
    /** Fires whenever the popover becomes visible. Calling `preventDefault` on the event will prevent the popover from showing. */
    private _show;
    /** Fires whenever the popover is hidden. Calling `preventDefault` on the event will prevent the popover from hiding. */
    private _hide;
    _removeAriaControls(el: any): void;
    _updateAriaControls(): void;
    render(): import("lit-html").TemplateResult;
}
export declare function getPopperOffset(arrow: HTMLElement): number[];
