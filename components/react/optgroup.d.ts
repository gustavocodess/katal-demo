/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatOptgroup: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/dropdown").KatOptgroup>, never> & KatOptgroup._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/dropdown").KatOptgroup>>;
export declare namespace KatOptgroup {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/dropdown').KatOptgroup;
    interface _OwnProps {
        /** A disabled option group displays in dimmed text and neither itself nor its children can be selected. */
        disabled?: boolean;
        /** The icon of the option group. */
        icon?: string;
        /** Internal property. Indicates whether the checkbox in multiple mode shall be checked fully or partially. True when some, but not all, options within the group are selected. Used for Select All option. */
        indeterminate?: boolean;
        /** The label of the option group. If searched for, will reveal itself and all children. */
        label?: React.ReactNode;
        /** Indicates whether the dropdown should allow multiple selections. */
        multiple?: boolean;
        /** The search key used to override the search behavior of this option. When the dropdown is searchable and this field is present it will be used instead of the label for searching. */
        searchkey?: string;
        /** Internal property. Indicates whether the checkbox in multiple mode is selected when all child options are selected. Used for Select All option. */
        selected?: boolean;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
