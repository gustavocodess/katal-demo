/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatRegionSelector: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/region-selector").KatRegionSelector>, never> & KatRegionSelector._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/region-selector").KatRegionSelector>>;
export declare namespace KatRegionSelector {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/region-selector').KatRegionSelector;
    interface _OwnProps {
        /** Setting disabled stops interactivity. */
        disabled?: boolean;
        /** Array of country IDs to exclude. Unsupported countries are ignored. Cannot be combined with include. Defaults to [] */
        exclude?: any;
        /** Whether the component is currently showing its dropdown options. */
        expanded?: boolean;
        /** Array of country IDs to include. Unsupported countries are ignored. Cannot be combined with exclude. Defaults to all supported country IDs. */
        include?: any;
        /** The value of the label option. This is the label for the kat-dropdown */
        label?: string;
        /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
        locale?: string;
        /** The max height of the selection area. This should be a css value with units, e.g. "8px". */
        maxHeight?: string;
        /** Label used on mobile view. */
        mobileLabel?: string;
        /** Indicates whether the region selector should allow multiple selections. */
        multiple?: boolean;
        /** Whether single selection shows the clear button. Defaults to `false`. */
        showClear?: boolean;
        /** The size of the selected option. */
        size?: Size;
        /** Setting the state of the input changes its look to give the user more information about what they have entered. This value must be set for State Labels to show up. */
        state?: State;
        /** Optional pretext for the state label. Provides additional context to the state for the input. */
        stateEmphasis?: string;
        /** Provides users with more information about why the input is in the state it is in. */
        stateLabel?: string;
        /** The value of the selected option. Propagated from the internal KatDropdown. */
        value?: string;
        /** The value of the selected options if multiple. Propagated from the internal KatDropdown. */
        values?: any;
        onChange?: (e: ChangeEvent) => void;
        onCollapse?: (e: CollapseEvent) => void;
        onExpand?: (e: ExpandEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        value: string;
        values?: string[];
    }>;
    type CollapseEvent = TypedCustomEvent<Element, any>;
    type ExpandEvent = TypedCustomEvent<Element, any>;
    type Size = 
    /** Large select box - Default */
    'large'
    /** Small select box */
     | 'small';
    type State = 
    /** Lets the user know there is a problem with the value they have entered in the input. */
    'error';
}
