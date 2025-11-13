import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPanelWrapper = createReactWrapper<
  KatPanelWrapper.Element,
  KatPanelWrapper.Props
>(
  'kat-panel-wrapper',
  'KatPanelWrapper',
  {
    'maskBackground': 'mask-background',
    'panelVisible': 'panel-visible',
  },
  {
  },
  [
    'panel',
  ],
);

export namespace KatPanelWrapper {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/panel-wrapper').KatPanelWrapper;

  export interface _OwnProps {
    /** Controls whether the background mask is visible.  Only available when variant is overlay. Defaults to false. */
    maskBackground?: boolean;
    /** Panel content. */
    panel?: React.ReactNode;
    /** The visibility of the slotted kat-panel. Can also be controlled via the `visible` property on the panel. Defaults to false. */
    panelVisible?: boolean;
    /** The size of the panel. Defaults to 'small'. */
    size?: Size;
    /** The behavior of how the slotted kat-panel interacts with the content. Defaults to overlay. */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Size =
    /** Panel will inhabit a large portion of the screen. */
    | 'large'
    /** Panel will inhabit a small portion of the screen. */
    | 'small';

  export type Variant =
    /** Panel will display over the main body content. */
    | 'overlay'
    /** Panel will push main body content out of the way. */
    | 'slide';
}
