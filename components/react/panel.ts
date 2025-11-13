import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPanel = createReactWrapper<
  KatPanel.Element,
  KatPanel.Props
>(
  'kat-panel',
  'KatPanel',
  {
    'katAriaLabel': 'kat-aria-label',
  },
  {
    'onClose': 'close',
    'onOpen': 'open',
  },
  [
    'header',
  ],
);

export namespace KatPanel {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/panel-wrapper').KatPanel;

  export interface _OwnProps {
    /** Title text. Displayed on the same axis as the 'close' button. */
    header?: React.ReactNode;
    /** Defines the label read to screen-reader users */
    katAriaLabel?: string;
    /** Whether the panel can be dismissed. When true, the panel will render without a close button. Defaults to false. */
    persistent?: boolean;
    /** Determines if the panel is open or closed. Defaults to false. */
    visible?: boolean;

    onClose?: (e: CloseEvent) => void;
    onOpen?: (e: OpenEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type CloseEvent = TypedCustomEvent<Element, { visible: boolean; }>;
  export type OpenEvent = TypedCustomEvent<Element, { visible: boolean; }>;
}
