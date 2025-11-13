import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTabs = createReactWrapper<
  KatTabs.Element,
  KatTabs.Props
>(
  'kat-tabs',
  'KatTabs',
  {
    'fullWidthTabs': 'full-width-tabs',
    'tabsBeforeOverflow': 'tabs-before-overflow',
  },
  {
    'onChange': 'change',
  },
);

export namespace KatTabs {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/tabs').KatTabs;

  export interface _OwnProps {
    /** When true, forces tabs to expand to the full-width the the tab container. When false, tabs will only expand to the width of their inner content. Defaults to false. */
    fullWidthTabs?: boolean;
    /** The name of the tab currently being displayed. Defaults to showing the first tab. */
    selected?: string;
    /** The number of tabs before they start getting put into an overflow tab */
    tabsBeforeOverflow?: number;

    onChange?: (e: ChangeEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { selected: string; }>;
}
