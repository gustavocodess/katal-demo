import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBadge = createReactWrapper<
  KatBadge.Element,
  KatBadge.Props
>(
  'kat-badge',
  'KatBadge',
  {
  },
  {
  },
);

export namespace KatBadge {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/badge').KatBadge;

  export interface _OwnProps {
    /** The text that will be displayed to the user */
    label: string;
    /** The type of badge to display to the user */
    type?: Type;
    /** The style of badge to display to users */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Type =
    /** Items with problems or that have been removed */
    | 'danger'
    /** Used for a generic status or state */
    | 'default'
    /** Items that are informational */
    | 'info'
    /** Items that have positive meaning */
    | 'success'
    /** Tag-style badges are used when displaying neutral values or messaging. */
    | 'tag'
    /** Items that have negative meaning */
    | 'warning';

  export type Variant =
    /** Badge that fits the corner of an element */
    | 'angled'
    /** The default state for a badge */
    | 'default';
}
