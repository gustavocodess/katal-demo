import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatOptgroup = createReactWrapper<
  KatOptgroup.Element,
  KatOptgroup.Props
>(
  'kat-optgroup',
  'KatOptgroup',
  {
  },
  {
  },
  [
    'label',
  ],
);

export namespace KatOptgroup {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/dropdown').KatOptgroup;

  export interface _OwnProps {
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

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
