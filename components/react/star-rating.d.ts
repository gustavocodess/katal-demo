/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatStarRating: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/star-rating").KatStarRating>, never> & KatStarRating._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/star-rating").KatStarRating>>;
export declare namespace KatStarRating {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/star-rating').KatStarRating;
    interface _OwnProps {
        /** The text to show if there is an error. */
        errorLabel?: string;
        /** This will make the star rating component a clickable link */
        href?: string;
        /** The star rating label */
        label?: string;
        /** Locale for katal provided strings */
        locale?: string;
        /** The name of this as an input inside a form. */
        name?: string;
        /** The review text */
        review?: string;
        /** The number of stars to display. Defaults to 5. Minimum amount of stars rendered is 1 and max is 10. */
        stars?: string | number;
        /** The score that will be displayed as full stars and half-stars as averaged from all ratings. Note that semantically this number should not be less than 0 or more than the rendered star count. However we will not throw errors for values out of range. */
        value: string | number;
        /** Defines if the component can be used to display or set a rating. */
        variant?: Variant;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        value: number;
    }>;
    type Variant = 
    /** Component is display only. */
    'default'
    /** Component is used to select star rating. */
     | 'input';
}
