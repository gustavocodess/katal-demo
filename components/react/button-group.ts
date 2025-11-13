import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatButtonGroup = createReactWrapper<
  KatButtonGroup.Element,
  KatButtonGroup.Props
>(
  'kat-button-group',
  'KatButtonGroup',
  {
  },
  {
    'onChange': 'change',
    'onCollapse': 'collapse',
    'onExpand': 'expand',
  },
);

export namespace KatButtonGroup {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/button-group').KatButtonGroup;

  export interface _OwnProps {
    /** Whether group is disabled. */
    disabled?: boolean;
    /** Whether element overflow is expanded. */
    expanded?: boolean;
    /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
    locale?: string;
    /** When true, buttons are automatically moved into the overflow slot. Default false. */
    responsive?: boolean;
    /** Current value based on selected button. */
    value?: string;

    onChange?: (e: ChangeEvent) => void;
    onCollapse?: (e: CollapseEvent) => void;
    onExpand?: (e: ExpandEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { value: string; }>;
  export type CollapseEvent = TypedCustomEvent<Element, any>;
  export type ExpandEvent = TypedCustomEvent<Element, any>;
}
