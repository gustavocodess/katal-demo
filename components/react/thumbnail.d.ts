/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatThumbnail: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/thumbnail").KatThumbnail>, never> & KatThumbnail._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/thumbnail").KatThumbnail>>;
export declare namespace KatThumbnail {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/thumbnail').KatThumbnail;
    interface _OwnProps {
        /** Reflects to the HTML img tag's alt attribute. */
        altText: string;
        /** Specifies the size of the thumbnail. Defaults to small */
        size: Size;
        /** This is the URL of the thumbnail image */
        src: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Size = 
    /**  */
    'large'
    /**  */
     | 'medium'
    /** default size */
     | 'small';
}
