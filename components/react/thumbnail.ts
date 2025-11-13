import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatThumbnail = createReactWrapper<
  KatThumbnail.Element,
  KatThumbnail.Props
>(
  'kat-thumbnail',
  'KatThumbnail',
  {
    'altText': 'alt-text',
  },
  {
  },
);

export namespace KatThumbnail {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/thumbnail').KatThumbnail;

  export interface _OwnProps {
    /** Reflects to the HTML img tag's alt attribute. */
    altText: string;
    /** Specifies the size of the thumbnail. Defaults to small */
    size: Size;
    /** This is the URL of the thumbnail image */
    src: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Size =
    /**  */
    | 'large'
    /**  */
    | 'medium'
    /** default size */
    | 'small';
}
