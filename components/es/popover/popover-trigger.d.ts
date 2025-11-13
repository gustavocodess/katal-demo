import { KatLitElement } from '../shared/base';
import { EventManager } from '../utils/event-utils';
import { KatPopover } from './popover';
/**
 * @component {kat-popover-trigger} KatalPopoverTrigger Used to mark some content as a trigger and anchor for an associated popover.
 * It should only be used as a remote trigger, to trigger a popover placed somewhere else on the page. It must be given a "for" attribute,
 * otherwise it won't have any behavior. It should not be placed inside of a "kat-popover" element.
 */
export declare class KatPopoverTrigger extends KatLitElement {
    /**
     * Determines how a user triggers the associated popover to show and hide when interacting with this trigger.
     * Defaults to click.
     * @enum {value} click When clicked and the popover is hidden the popover will be shown and vice-versa.
     * @enum {value} focus When an element inside the trigger is focused the popover appears. If the element is blurred the popover closes.
     * @enum {value} hover Show the popover when an element inside the trigger is hovered. If the trigger is clicked, the popover will remain open until it loses focus. Otherwise, it will close when no longer hovered.
     */
    type: string;
    /**
     * Determines where the popover will be anchored to this trigger. The popover will anchor the side specified and centered
     * Defaults to "bottom". If the popover would be clipped by the window at the specified position it will automatically move to another adjacent
     * position that isn't clipped.
     * @enum {value} top Positions the popover above the trigger.
     * @enum {value} right Positions the popover to the right of the trigger.
     * @enum {value} bottom Positions the popover below the trigger.
     * @enum {value} left Positions the popover to the left of the trigger.
     */
    position: string;
    /** The id of a popover on the page for this trigger to be associated with. The popover will be anchored to this trigger. */
    for: string;
    static get styles(): import("lit-element").CSSResult;
    _eventManager: EventManager;
    _currentPopover: any;
    _currentControl: any;
    _currentContent: any;
    _popoverFocused: boolean;
    _persistPopover: boolean;
    _wasKeyboardInit: boolean;
    _popoverHovered: boolean;
    _triggerHovered: boolean;
    constructor();
    firstUpdated(): void;
    /**
     * Creates an event handle used to display or hide the associated popover.
     * @param {string} type Should be one of the possible values of the type property.
     * @param {string|Array} eventName Should be a standard event that can bubble up (e.g. "focus" and "blur" don't bubble).
     * @param {string} behaviour One of "toggle", "display", or "hide" that determine how this event affects the popover.
     *  - "toggle" means that each time the event fires the popover can transition from visible to not or vice-versa.
     *  - "display" means to be just displayed if not visible.
     *  - "hide" means it will be hidden if visible.
     * @param {function} behaviorHandlingCb This callback is invoked before the desired behaviour is attempted.
     *     Return `false` to prevent the default behavior.
     */
    createTriggerHandle(type: any, eventName: any, behavior: any, behaviorHandlingCb: any): void;
    /**
     * Returns the popover associated with this trigger. Selects the closest parent.
     */
    getPopover(): KatPopover;
    displayPopover(popover: any): void;
    onHoverPopover: () => void;
    onHoverOutPopover: () => void;
    hoverOutBehaviour: () => void;
    hideIfNotFocused(): void;
    onFocusPopover: () => void;
    onBlurPopover: () => void;
    onClickPopover: () => void;
    onKeyPressPopover: (evt: any) => void;
    /**
     * Used to update the aria attributes when the related popover changes its aria behavior.
     */
    updateAriaAttributes(): void;
    updateAriaWhenPopoverToggled(): void;
    render(): import("lit-element").TemplateResult;
}
