/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatCarouselImage: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/carousel").KatCarouselImage>, never> & KatCarouselImage._OwnProps & {
    children?: import("react").ReactNode; /** The label to be displayed for this image. */
} & import("react").RefAttributes<import("../es/carousel").KatCarouselImage>>;
export declare namespace KatCarouselImage {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/carousel').KatCarouselImage;
    interface _OwnProps {
        /** Defines how the image fills the carousel. "contain" means that the image will not be clipped but will scale to fit inside of the width or height of the carousel. For images of a different aspect ratio this will mean the background will show on the top or sides. "cover" means that the image will be clipped to match the carousel's aspect ratio. The image will always be centered. */
        imageFit?: ImageFit;
        /** The alternative label to show only to screen readers. */
        katAriaLabel?: string;
        /** The label to be displayed for this image. */
        label?: string;
        /** The URL path to have this image link to. The image and the label are both clickable links when this is set. */
        linkHref?: string;
        /** The target value of the link. Defaults to "_blank". See <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a">MDN: The Anchor Element</a> */
        linkTarget?: string;
        /** Defines the URL path to the image file. */
        src?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ImageFit = 
    /**  */
    'contain'
    /**  */
     | 'cover';
}
