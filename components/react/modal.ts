import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatModal = createReactWrapper<
  KatModal.Element,
  KatModal.Props
>(
  'kat-modal',
  'KatModal',
  {
    'noCloseIcon': 'no-close-icon',
    'scrollAll': 'scroll-all',
  },
  {
    'onClose': 'close',
    'onOpen': 'open',
  },
  [
    'title',
    'footer',
  ],
);

export namespace KatModal {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/modal').KatModal;

  export interface _OwnProps {
    /** Contents will be used as the modal footer. Add 'kat-group-horizontal' on a footer element to automatically space its children. */
    footer?: React.ReactNode;
    /** Determines whether to show or hide the header's close icon */
    noCloseIcon?: boolean;
    /** Prevent the modal from being closed when a non-modal element is clicked. When set to true, hide's the header's close icon. Defaults to false. */
    persistent?: boolean;
    /** Scroll the entirety of the modal along the page (no fixed header + footer). Defaults to false */
    scrollAll?: boolean;
    /** Title text that will be displayed to the user. NOTE: title slot takes precedence over title property */
    title?: React.ReactNode;
    /** Determines if the dialog is open or closed. */
    visible?: boolean;

    onClose?: (e: CloseEvent) => void;
    onOpen?: (e: OpenEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type CloseEvent = TypedCustomEvent<Element, { visible: boolean; }>;
  export type OpenEvent = TypedCustomEvent<Element, { visible: boolean; }>;
}
