import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBreadcrumb = createReactWrapper<
  KatBreadcrumb.Element,
  KatBreadcrumb.Props
>(
  'kat-breadcrumb',
  'KatBreadcrumb',
  {
    'homeHref': 'home-href',
  },
  {
  },
);

export namespace KatBreadcrumb {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/breadcrumb').KatBreadcrumb;

  export interface _OwnProps {
    /** Displays a dedicated home icon link, with the URL provided */
    homeHref?: string;
    /** Aria role filling in for semantic HTML */
    role?: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
