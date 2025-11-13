/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatCard: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/card").KatCard>, "title"> & KatCard._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/card").KatCard>>;
export declare namespace KatCard {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/card').KatCard;
    interface _OwnProps {
        /** Action element */
        action?: React.ReactNode;
        /** Footer element */
        footer?: React.ReactNode;
        /** Setting to true will remove the default padding in the body and/or default slot */
        noBodyPadding?: boolean;
        /** Subtitle element */
        subtitle?: React.ReactNode;
        /** Title text that will be displayed to the user. NOTE: title slot takes precedence over title property */
        title?: React.ReactNode;
        /** Stateful card variant (similar to alert). Attribute is not present by default, but it can explicitly be set to string "default" */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Variant = 
    /** Signals critical issues that likely require immediate attention */
    'danger'
    /** No variant (plain card). Property isn't present by default, but it can explicitly be set to string "default" */
     | 'default'
    /** Signals moderate issues that may not require immediate attention */
     | 'warning';
}
