import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatActivityList = createReactWrapper<
  KatActivityList.Element,
  KatActivityList.Props
>(
  'kat-activity-list',
  'KatActivityList',
  {
  },
  {
  },
);

export namespace KatActivityList {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/activity-list').KatActivityList;

  export interface _OwnProps {
    /** The title of the module, summarizing the content it contains. */
    header: string;
    /** A secondary text area for secondary or clarifying information, such as a "last updated" timestamp. */
    subheader: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
