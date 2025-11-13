import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatActivityListItem = createReactWrapper<
  KatActivityListItem.Element,
  KatActivityListItem.Props
>(
  'kat-activity-list-item',
  'KatActivityListItem',
  {
  },
  {
  },
);

export namespace KatActivityListItem {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/activity-list').KatActivityListItem;

  export interface _OwnProps {
    /** The header content of the list-item. */
    header: string;
    /** A string for displaying the timestamp of the card such as "Last updated: HH:MM:SS" or "Last updated 3 seconds ago" */
    timestamp: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
