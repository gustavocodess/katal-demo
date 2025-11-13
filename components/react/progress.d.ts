/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatProgress: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/progress").KatProgress>, never> & KatProgress._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/progress").KatProgress>>;
export declare namespace KatProgress {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/progress').KatProgress;
    interface _OwnProps {
        /** The ending value of a determinate progress. Defaults to startValue + 100. Typical use case is that either start and end values are both specified, or they are both left to their defaults, in which case endValue would result to 100. It is possible and valid that end value is lesser than the start value, in which case the progress range is considered reversed. Consider this the case of work remaining rather than work completed. Ignored if progress is indeterminate. */
        endValue?: number;
        /** Specifies whether the progress percentage value should be hidden for determinate process. */
        hideValue?: boolean;
        /** Specifies whether the process is indeterminate and the progress should cycle. */
        indeterminate?: boolean;
        /** Label read by assistive technology. */
        katAriaLabel?: string;
        /** Contents will be used as the label of the progress. */
        label?: React.ReactNode;
        /** Locale override for katal provided string translations. */
        locale?: string;
        /** The size (the thickness of the line or the radial size of the circular type) of the progress. Defaults to medium. */
        size?: Size;
        /** The starting value of a determinate progress. Defaults to 0. It is possible and valid that start value is greater than the end value, in which case the progress range is considered reversed. Consider this the case of work remaining rather than work completed. Ignored if progress is indeterminate. */
        startValue?: number;
        /** The state of the progress. Defaults to working. */
        state?: State;
        /** The type of the progress. Defaults to linear. */
        type?: Type;
        /** The current progression value in-between startValue and endValue. Defaults to startValue. */
        value?: number;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Size = 
    /** For circular progress the width/height of the spinner is 80px x 80px, for linear progress the thickness of the progress line is 14px. */
    'large'
    /** For circular progress the width/height of the spinner is 40px x 40px, for linear progress the thickness of the progress line is 10px. */
     | 'medium'
    /** For circular progress the width/height of the spinner is 20px x 20px, for linear progress the thickness of the progress line is 4px. */
     | 'small';
    type State = 
    /** Indicates the process has errored. The rendering colors are that of an error. */
    'error'
    /** Indicates the process has succeeded. The rendering colors are that of a success. */
     | 'success'
    /** Indicates the process has had some warnings. The rendering colors are that of a warning. */
     | 'warning'
    /** Indicates that the process is in progression. The rendering colors are the default. */
     | 'working';
    type Type = 
    /** Renders circular (spinner) progress. */
    'circular'
    /** Renders linear (horizontal) progress bar. */
     | 'linear';
}
