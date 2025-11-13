import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';
import { Toast } from '../es/toast-group';

export const KatToastGroup = createReactWrapper<
  KatToastGroup.Element,
  KatToastGroup.Props
>(
  'kat-toast-group',
  'KatToastGroup',
  {
  },
  {
    'onCtaClicked': 'ctaClicked',
    'onToastClosed': 'toastClosed',
    'onToastOpened': 'toastOpened',
  },
);

export namespace KatToastGroup {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/toast-group').KatToastGroup;

  export interface _OwnProps {
    /** The list of new toasts to display. Do not include toasts that have previously been shown because they will be duplicated. */
    toasts?: any;

    onCtaClicked?: (e: CtaClickedEvent) => void;
    onToastClosed?: (e: ToastClosedEvent) => void;
    onToastOpened?: (e: ToastOpenedEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type CtaClickedEvent = TypedCustomEvent<Element, { toast?: Toast; }>;
  export type ToastClosedEvent = TypedCustomEvent<Element, { toast?: Toast; }>;
  export type ToastOpenedEvent = TypedCustomEvent<Element, { toast?: Toast; }>;

  
  export interface Toast {
    /** Required.  The text that will be displayed. */
    description?: string;
    /** Required. The id of the toast. Must be unique. */
    id?: string;
    /** Optional. If true, toast will not auto-dismiss. If false, user needs to click X to dismiss it. */
    persistent?: boolean;
    /** Optional. The text to display in the CTA link. */
    actionText?: string;
    /** Optional. The callback that fires when a cta is clicked. */
    ctaClicked?: (t:Toast)=>void;
    /** Optional. The callback that fires when a toast is closed. */
    toastClosed?: (t:Toast)=>void;
    /** Optional. The callback that fires when a toast is opened. */
    toastOpened?: (t:Toast)=>void;
  }
}
