import { PropertyValues } from 'lit-element';
import { KatLitElement } from '../shared/base';
/**
 * @component {kat-navigation} KatNavigation The in-product navigation component should be used to provide access to additional pages and workflows in a single product or task.
 * @status Production
 * @theme flo
 * @subcomponent ./navigation-section.ts
 * @slot default Place "a" or "kat-navigation-section" elements here. Mark the active link with a "data-active" attribute.
 * @slot label Place a "span" element here.  This represents the clicked item from the global nav, and needs to be manually updated as the selected navigation element changes.
 * @guideline Do Use either "a" or "kat-navigation-section" elements as children.
 * @guideline Do Mark the active link using a data-active attribute.
 * @guideline Do When your design calls for only a "left" nav, use mode "responsive" and place this in the "left" slot of your kat-app-layout component.
 * @guideline Do When your design calls for only a "top" nav, use mode "horizontal" and place this in the "top" slot of your kat-app-layout component.
 * @guideline Do When your design calls for both "top" and "left" nav, use mode "horizontal" for the top, and mode "vertical" for the left.
 * @guideline Don't use kat-navigation-section when mode is horizontal.
 * @guideline Don’t allow users to navigate away from the navigation.
 * @guideline Don’t duplicate the global navigation structure in your product navigation
 * @guideline Don’t use multiple nav menus in your product, unless used for pseudo-navigation, such as filtering in search results or the app store.
 * @guideline Don’t use this for sequential steps, or as a replacement for <a href="/components/tabs/">tabs</a>.
 * @example Horizontal { "mode": "horizontal", "content": "<span slot=\"label\">Label Slot</span><a href=\"#\">Home</a><a href=\"#\" data-active>About Us</a><a href=\"#\">Events</a><a href=\"#\">About Us</a><a href=\"#\">Media</a><a href=\"#\">About Us</a><a href=\"#\">Contact</a>" }
 * @example Vertical { "mode": "vertical", "content": "<span slot=\"label\">Label Slot</span><a href=\"#\" data-active>Home</a><a href=\"#\">About Us</a><kat-navigation-section><span slot=\"label\">Product Categories</span><a href=\"#\">Apparel</a><a href=\"#\">Home & Garden</a><a href=\"#\">Sporting Goods</a><a href=\"#\">Health & Wellness</a><a href=\"#\">Pets</a><a href=\"#\">Electronics</a></kat-navigation-section><a href=\"#\">Learn</a><a href=\"#\">Contact Us</a>" }
 * @example Responsive { "mode": "responsive", "content": "<a href=\"#\">Home</a><a href=\"#\" data-active>About Us</a><a href=\"#\">Events</a><a href=\"#\">About Us</a><a href=\"#\">Media</a><a href=\"#\">About Us</a><a href=\"#\">Contact</a>" }
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatNavigation extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /**
     * How the navigation element should render and respond to screen size.
     * Possible values are:
     *
     * * **responsive** (default)
     *
     *    The navigation element will flip from vertical to horizontal at the
     *    small breakpoint. This should be used when only a left nav is needed,
     *    and this element should be placed in `kat-app-layout`'s `left` slot.
     *
     * * **horizontal**
     *
     *    The navigation element will always display horizontally, regardless of
     *    the screen size. When either _only top nav_ is needed, or _both left and
     *    top nav_ are needed, the top nav element should have `mode` set to
     *    `horizontal` so that it doesn't try to adjust on larger screens. A
     *    `horizontal` nav element should be placed in `kat-app-layout`'s `top`
     *    slot.
     *
     * * **vertical**
     *
     *    The navigation element will always display vertically, regardless of the
     *    screen size. When using both a top and left nav, the left nav element
     *    should have `mode` set to `vertical` so that it doesn't try to adjust on
     *    smaller screens. A `vertical` nav element should be placed in
     *    `kat-app-layout`'s `left` slot.
     *
     * @enum {value} responsive Flip to horizontal nav at the small breakpoint.
     * @enum {value} horizontal Always display horizontally, regardless of screen size.
     * @enum {value} vertical Always display vertically, regardless of screen size.
     */
    mode: 'responsive' | 'horizontal' | 'vertical';
    private hz;
    private _right;
    private _popover;
    private _handleOverflowManager;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    firstUpdated(): void;
    private handleWindowResize;
    updated(changed: PropertyValues<this>): void;
    private _toggleOverflow;
    private _getNavSections;
    private _closeNavSections;
    private _positionNavSections;
    private _updateChildren;
    private _handleOverflow;
    private _handleKeydown;
    private _handleFocus;
    private _handleScroll;
    private _handleSectionToggle;
    private updateBlurState;
    private renderLeftMobileBlur;
    private renderRightMobileBlur;
    render(): import("lit-element").TemplateResult;
}
