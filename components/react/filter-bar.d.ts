/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatFilterBar: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/filter-bar").KatFilterBar>, never> & KatFilterBar._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/filter-bar").KatFilterBar>>;
export declare namespace KatFilterBar {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/filter-bar').KatFilterBar;
    interface _OwnProps {
        /** @hidden */
        katFilterBarAction?: KatFilterBarAction;
        /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
        locale?: string;
        /** Enables the Apply action */
        showActionApply?: boolean;
        /** Enables the Clear action */
        showActionClear?: boolean;
        /** Enables the Filters action */
        showActionFilters?: boolean;
        /** Enables the search button */
        showActionSearch?: boolean;
        /** Enables the Settings action */
        showActionSettings?: boolean;
        /** Enables the Sort action */
        showActionSort?: boolean;
        onAction?: (e: ActionEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ActionEvent = TypedCustomEvent<Element, {
        name: KatFilterBarAction;
    }>;
    type KatFilterBarAction = 
    /** Apply action. */
    'apply'
    /** Clear action. */
     | 'clear'
    /** Filters action. */
     | 'filters'
    /** Search action. */
     | 'search'
    /** Settings action. */
     | 'settings';
}
