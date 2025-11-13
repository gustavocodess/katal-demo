import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatCard = createReactWrapper<
  KatCard.Element,
  KatCard.Props
>(
  'kat-card',
  'KatCard',
  {
    'noBodyPadding': 'no-body-padding',
  },
  {
  },
  [
    'title',
    'action',
    'subtitle',
    'footer',
  ],
);

export namespace KatCard {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/card').KatCard;

  export interface _OwnProps {
    /** Action element */
    action?: React.ReactNode;
    /** Footer element */
    footer?: React.ReactNode;
    /** Setting to true will remove the default padding in the body and/or default slot */
    noBodyPadding?: boolean;
    /** Subtitle element */
    subtitle?: React.ReactNode;
    /** Title text that will be displayed to the user. NOTE: title slot takes precedence over title property */
    title?: React.ReactNode;
    /** Stateful card variant (similar to alert). Attribute is not present by default, but it can explicitly be set to string "default" */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Variant =
    /** Signals critical issues that likely require immediate attention */
    | 'danger'
    /** No variant (plain card). Property isn't present by default, but it can explicitly be set to string "default" */
    | 'default'
    /** Signals moderate issues that may not require immediate attention */
    | 'warning';
}
