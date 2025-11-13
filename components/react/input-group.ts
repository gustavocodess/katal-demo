import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatInputGroup = createReactWrapper<
  KatInputGroup.Element,
  KatInputGroup.Props
>(
  'kat-input-group',
  'KatInputGroup',
  {
  },
  {
  },
);

export namespace KatInputGroup {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/input-group').KatInputGroup;

  export interface _OwnProps {
    /** The size of the selected option. */
    size?: Size;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Size =
    /** Large input group box - Default */
    | 'large'
    /** Small input group box */
    | 'small';
}
