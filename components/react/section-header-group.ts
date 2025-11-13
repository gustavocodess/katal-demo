import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatSectionHeaderGroup = createReactWrapper<
  KatSectionHeaderGroup.Element,
  KatSectionHeaderGroup.Props
>(
  'kat-section-header-group',
  'KatSectionHeaderGroup',
  {
    'colsL': 'cols-l',
    'colsM': 'cols-m',
    'colsS': 'cols-s',
    'colsXl': 'cols-xl',
    'colsXxl': 'cols-xxl',
  },
  {
  },
);

export namespace KatSectionHeaderGroup {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/section-header-group').KatSectionHeaderGroup;

  export interface _OwnProps {
    /** Number of columns at L breakpoint. See `Grid` component for default. */
    colsL?: number;
    /** Number of columns at M breakpoint. See `Grid` component for default. */
    colsM?: number;
    /** Number of columns at S breakpoint. See `Grid` component for default. */
    colsS?: number;
    /** Number of columns at XL breakpoint. See `Grid` component for default. */
    colsXl?: number;
    /** Number of columns at XXL breakpoint. See `Grid` component for default. */
    colsXxl?: number;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
