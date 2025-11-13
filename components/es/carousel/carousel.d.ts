import { KatLitElement } from '../shared/base';
/**
 * @component {kat-carousel} KatalCarousel A carousel sequentially displays items from a set of content. It can be set to cycle through the items either automatically or on user interaction.
 * @status Production
 * @theme flo
 * @slot default Should contain `kat-carousel-*` specific elements.
 * @guideline Do Do use aspect-width and aspect-height to define the aspect ratio of the images in the carousel.
 * @subcomponent ./image-item.ts
 * @example Simple {
 * "aspect-width": "8", "aspect-height": "3", "style": "max-width: 600px",
 * "content": "
 * <kat-carousel-items>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat1._CB467620335_.png\" label=\"First panel, no link\"></kat-carousel-image>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat2._CB467620332_.jpg\" label=\"Second panel, has a link and lots of text. Some text that it overflows the contain and gets truncated with an ellipsis Second panel, has a link and lots of text. Some text that it overflows the contain and gets truncated with an ellipsis\" link-href=\"https://katal.corp.amazon.com\"></kat-carousel-image>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat3._CB467620268_.jpg\" link-href=\"https://amazon.com\"></kat-carousel-image>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat4._CB467620269_.jpg\"></kat-carousel-image>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat_wrong_ratio._CB467620269_.jpg\" image-fit=\"cover\" label=\"This picture has a different aspect ratio but uses image-fit=cover\"></kat-carousel-image>
 * </kat-carousel-items>
 * "}
 * @example AutoCycle {
 * "auto-cycle": "true", "auto-cycle-period-ms": "5000", "aspect-width": "8", "aspect-height": "3", "style": "max-width: 600px",
 * "content": "
 * <kat-carousel-items>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat1._CB467620335_.png\" label=\"First panel, no link\"></kat-carousel-image>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat2._CB467620332_.jpg\" label=\"Second panel, has a link and lots of text. Some text that it overflows the contain and gets truncated with an ellipsis Second panel, has a link and lots of text. Some text that it overflows the contain and gets truncated with an ellipsis\" link-href=\"https://katal.corp.amazon.com\"></kat-carousel-image>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat3._CB467620268_.jpg\" link-href=\"https://amazon.com\"></kat-carousel-image>
 *   <kat-carousel-image src=\"https://m.media-amazon.com/images/G/01/katal/internal/example_cat4._CB467620269_.jpg\"></kat-carousel-image>
 * </kat-carousel-items>
 * "}
 * @example Shoveler {
 * "disable-nav-dots": "true",
 * "content": "
 * <kat-carousel-items>
 *   <kat-carousel-item>
 *     <div class=\"content kat-row\">
 *       <section class=\"kat-col-md-6\" style=\"border-right: 2px solid #DDD; padding: 20px 0\">
 *         <div class=\"content kat-row\">
 *           <section class=\"kat-col-xs-4\">
 *             <img src=\"https://m.media-amazon.com/images/G/01/katal/internal/SquareCat1._CB462098110_.jpg\" style=\"width: 100%\" />
 *           </section>
 *           <section class=\"kat-col-xs-8\">
 *             <kat-link label=\"Cat 1\"></kat-link>
 *             <p>This is a cat</p>
 *             <kat-button variant=\"secondary\" label=\"Do something\"></kat-button>
 *           </section>
 *         </div>
 *       </section>
 *       <section class=\"kat-col-md-6\" style=\"padding: 20px 0 20px 20px\">
 *         <div class=\"content kat-row\">
 *           <section class=\"kat-col-xs-4\">
 *             <img src=\"https://m.media-amazon.com/images/G/01/katal/internal/SquareCat2._CB462098110_.jpg\" style=\"width: 100%\" />
 *           </section>
 *           <section class=\"kat-col-xs-8\">
 *             <kat-link label=\"Cat 2\"></kat-link>
 *             <p>This is a cat</p>
 *             <kat-button variant=\"secondary\" label=\"Do something\"></kat-button>
 *           </section>
 *         </div>
 *       </section>
 *     </div>
 *   </kat-carousel-item>
 *   <kat-carousel-item>
 *     <div class=\"content kat-row\">
 *       <section class=\"kat-col-md-6\" style=\"border-right: 2px solid #DDD; padding: 20px 0\">
 *         <div class=\"content kat-row\">
 *           <section class=\"kat-col-xs-4\">
 *             <img src=\"https://m.media-amazon.com/images/G/01/katal/internal/SquareCat1._CB462098110_.jpg\" style=\"width: 100%\" />
 *           </section>
 *           <section class=\"kat-col-xs-8\">
 *             <kat-link label=\"Cat 1\"></kat-link>
 *             <p>This is a cat</p>
 *             <kat-button variant=\"secondary\" label=\"Do something\"></kat-button>
 *           </section>
 *         </div>
 *       </section>
 *       <section class=\"kat-col-md-6\" style=\"padding: 20px 0 20px 20px\">
 *         <div class=\"content kat-row\">
 *           <section class=\"kat-col-xs-4\">
 *             <img src=\"https://m.media-amazon.com/images/G/01/katal/internal/SquareCat2._CB462098110_.jpg\" style=\"width: 100%\" />
 *           </section>
 *           <section class=\"kat-col-xs-8\">
 *             <kat-link label=\"Cat 2\"></kat-link>
 *             <p>This is a cat</p>
 *             <kat-button variant=\"secondary\" label=\"Do something\"></kat-button>
 *           </section>
 *         </div>
 *       </section>
 *     </div>
 *   </kat-carousel-item>
 * </kat-carousel-items>
 * "}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatCarousel extends KatLitElement {
    /**
     * When enabled, the carousel automatically goes to the next panel every so many milliseconds. "auto-cycle-period-ms"
     * Defines the delay. The carousel stops auto-cycling when the user focuses, mouses over, or if the carousel is not fully visible on the screen.
     */
    autoCycle?: boolean;
    /**
     * Defines the delay for the next time the panel automatically transitions. Depends on "auto-cycle" being enabled.
     * When focus is lost this timer resets.
     */
    autoCyclePeriodMs: number;
    /**
     * Defines the width part of the aspect ratio. Used along side aspect-height to determine the height of the carousel in
     * response to its containers size.
     */
    aspectWidth: number;
    /**
     * Defines the height part of the aspect ratio. Used along side aspect-width to determine the height of the carousel in
     * response to its containers size.
     */
    aspectHeight: number;
    /**
     * When set, the arrows that allow the user to navigate to the previous or next panels are removed. Allows client teams
     * to define their own navigation controls.
     */
    disableNavArrows?: boolean;
    /**
     * When set, the dots that allow the user to navigate to a specific panel are removed. Allows client teams
     * to define their own navigation controls.
     */
    disableNavDots?: boolean;
    /** Defines the label read to screen-reader users when they select the carousel. */
    katAriaLabel?: string;
    /** Fires when a transition from one item to another starts. */
    private _slideStart;
    /** Fires when a transition ends. At this point all animations have finished and all internal state is set to the new item. */
    private _slideEnd;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    createRenderRoot(): this;
    updated(changedProperties: any): void;
    _memoizeContainer(): void;
    _updateAspectRatio(): void;
    firstUpdated(): void;
    _isInViewport(): boolean;
    _isFocused(): boolean;
    _updateAutoCycle(): void;
    _startAutoCycle(): void;
    _stopAutoCycle(): void;
    _onKeyDown(evt: any): void;
    _focusCarousel(): void;
    _changeItem(direction: any): void;
    /**
     * Starts a transition to the next item in the carousel. Will not interrupt an existing transition.
     * @katalmethod
     */
    goToNextItem(): void;
    /**
     * Starts a transition to the previous item in the carousel. Will not interrupt an existing transition.
     * @katalmethod
     */
    goToPreviousItem(): void;
    /**
     * Starts a transition to the specified item in the carousel. Will not interrupt an existing transition.
     * @katalmethod
     */
    goToItem(newIndex: any): void;
    _performTranstion(prevEle: any, nextEle: any, dir: any, onEnd: any): void;
    _getCurrentItem(): any;
    _getItem(index: any): any;
    _onDotClick(evt: any): void;
    _onResize(): void;
    _getItems(): any;
    _clampText(): void;
    renderDot(item: any, i: any): import("lit-element").TemplateResult;
    _renderMobileLabel(item: any, i: any): import("lit-element").TemplateResult;
    _renderAriaItem(item: any): import("lit-element").TemplateResult;
    /**
     * Render a separate set of screen-reader only elements as it's impossible to provide a sensible experience with the rest of the DOM.
     */
    _renderAriaAlternatives(): void;
    render(): unknown;
}
