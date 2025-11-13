import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatDropdownButton = createReactWrapper<
  KatDropdownButton.Element,
  KatDropdownButton.Props
>(
  'kat-dropdown-button',
  'KatDropdownButton',
  {
    'singleTarget': 'single-target',
    'singleTargetIcon': 'single-target-icon',
    'singleTargetLabel': 'single-target-label',
  },
  {
    'onAction': 'action',
    'onCollapse': 'collapse',
    'onExpand': 'expand',
  },
);

export namespace KatDropdownButton {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/dropdown-button').KatDropdownButton;

  export interface _OwnProps {
    /** If present, the button is not clickable. */
    disabled?: boolean;
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** Configuration for the buttons shown. The first option displayes as the main button. The rest will be within the dropdown. */
    options?: any;
    /** If present, the button will adjust its appearance on smaller screens. */
    responsive?: boolean;
    /** Whether the first option is displayed in the dropdown. */
    singleTarget?: boolean;
    /** Optional icon to use when in single-target mode. Default is more_horiz. */
    singleTargetIcon?: string;
    /** Optional label to use when in single-target mode. */
    singleTargetLabel?: string;
    /** Specifies the visual size of the button.  Defaults to "base" */
    size?: Size;
    /** Specifies the type of button to be displayed.  Defaults to primary */
    variant?: Variant;

    onAction?: (e: ActionEvent) => void;
    onCollapse?: (e: CollapseEvent) => void;
    onExpand?: (e: ExpandEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ActionEvent = TypedCustomEvent<Element, { action: string; }>;
  export type CollapseEvent = TypedCustomEvent<Element, any>;
  export type ExpandEvent = TypedCustomEvent<Element, any>;

  export type Size =
    /** This is the default button size. */
    | 'base'
    /** This is a smaller button. */
    | 'small';

  export type Variant =
    /** This is the default button type. */
    | 'primary'
    /** Some other kind button. */
    | 'secondary';
}
