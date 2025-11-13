import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatBreadcrumbItem = createReactWrapper<
  KatBreadcrumbItem.Element,
  KatBreadcrumbItem.Props
>(
  'kat-breadcrumb-item',
  'KatBreadcrumbItem',
  {
    'iconName': 'icon-name',
  },
  {
  },
);

export namespace KatBreadcrumbItem {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/breadcrumb').KatBreadcrumbItem;

  export interface _OwnProps {
    /** The link where the breadcrumb item leads */
    href?: string;
    /** Render the breadcrumb item as a katal icon */
    iconName?: string;
    /** The label of your breadcrumb item */
    label?: string;
    /** Aria role filling in for semantic HTML */
    role?: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
