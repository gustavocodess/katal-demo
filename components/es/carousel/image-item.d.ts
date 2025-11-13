import { KatLitElement } from '../shared/base';
/**
 * @component {kat-carousel-image} CarouselImage The image that goes inside a carousel. The aspect ratio of the image is
 * maintained and it will be scaled up or down to match the carousel.
 */
export declare class KatCarouselImage extends KatLitElement {
    /** Defines the URL path to the image file. */
    src: string;
    /**
     * Defines how the image fills the carousel. "contain" means that the image will not be clipped but will scale to fit inside of
     * the width or height of the carousel. For images of a different aspect ratio this will mean the background will show on the top or sides. "cover" means that the
     * image will be clipped to match the carousel's aspect ratio. The image will always be centered.
     * @enum {value} contain
     * @enum {value} cover
     */
    imageFit: string;
    /** The label to be displayed for this image. */
    label?: string;
    /** The URL path to have this image link to. The image and the label are both clickable links when this is set. */
    linkHref: string;
    /** The target value of the link. Defaults to "_blank". See <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a">MDN: The Anchor Element</a> */
    linkTarget: string;
    /** The alternative label to show only to screen readers. */
    katAriaLabel: string;
    private _clamp;
    createRenderRoot(): this;
    firstUpdated(): void;
    onCarouselResize(): void;
    getAriaLabel(): string;
    _clampLabel(): void;
    _detectLabelHeightOverflow(): void;
    click(): void;
    renderLabel(): import("lit-element").TemplateResult;
    render(): import("lit-element").TemplateResult;
}
