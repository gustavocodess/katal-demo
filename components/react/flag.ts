import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatFlag = createReactWrapper<
  KatFlag.Element,
  KatFlag.Props
>(
  'kat-flag',
  'KatFlag',
  {
  },
  {
  },
);

export namespace KatFlag {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/flag').KatFlag;

  export interface _OwnProps {
    /** The two letter ISO code of the country - Default is "us" */
    country: Country;
    /** The size of the flag - Default is small */
    size?: Size;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Country =
    /** United Arab Emirates */
    | 'ae'
    /** Albania */
    | 'al'
    /** Armenia */
    | 'am'
    /** Austria */
    | 'at'
    /** Australia */
    | 'au'
    /** Bosnia and Herzegovina */
    | 'ba'
    /** Belgium */
    | 'be'
    /** Bulgaria */
    | 'bg'
    /** Bahrain */
    | 'bh'
    /** Brazil */
    | 'br'
    /** Belarus */
    | 'by'
    /** Canada */
    | 'ca'
    /** Switzerland */
    | 'ch'
    /** Chile */
    | 'cl'
    /** China */
    | 'cn'
    /** Colombia */
    | 'co'
    /** Cyprus */
    | 'cy'
    /** Czech Republic */
    | 'cz'
    /** Germany */
    | 'de'
    /** Denmark */
    | 'dk'
    /** Dominican Republic */
    | 'do'
    /** Estonia */
    | 'ee'
    /** Egypt */
    | 'eg'
    /** Spain */
    | 'es'
    /** European Union */
    | 'eu'
    /** Finland */
    | 'fi'
    /** France */
    | 'fr'
    /** Great Britain */
    | 'gb'
    /** Georgia */
    | 'ge'
    /** Greece */
    | 'gr'
    /** Hong Kong */
    | 'hk'
    /** Croatia */
    | 'hr'
    /** Hungary */
    | 'hu'
    /** Ireland */
    | 'ie'
    /** Israel */
    | 'il'
    /** India */
    | 'in'
    /** Iceland */
    | 'is'
    /** Italy */
    | 'it'
    /** Jordan */
    | 'jo'
    /** Japan */
    | 'jp'
    /** North Korea */
    | 'kp'
    /** South Korea */
    | 'kr'
    /** Kuwait */
    | 'kw'
    /** Lebanon */
    | 'lb'
    /** Liechtenstein */
    | 'li'
    /** Lithuania */
    | 'lt'
    /** Luxembourg */
    | 'lu'
    /** Latvia */
    | 'lv'
    /** Morocco */
    | 'ma'
    /** Moldova */
    | 'md'
    /** Montenegro */
    | 'me'
    /** Macedonia */
    | 'mk'
    /** Malta */
    | 'mt'
    /** Mexico */
    | 'mx'
    /** Malaysia */
    | 'my'
    /** Nigeria */
    | 'ng'
    /** Netherlands */
    | 'nl'
    /** Norway */
    | 'no'
    /** New Zealand */
    | 'nz'
    /** Oman */
    | 'om'
    /** Philippines */
    | 'ph'
    /** Poland */
    | 'pl'
    /** Portugal */
    | 'pt'
    /** Qatar */
    | 'qa'
    /** Romania */
    | 'ro'
    /** Serbia */
    | 'rs'
    /** Russia */
    | 'ru'
    /** Saudi Arabia */
    | 'sa'
    /** Sweden */
    | 'se'
    /** Singapore */
    | 'sg'
    /** Slovenia */
    | 'si'
    /** Slovakia */
    | 'sk'
    /** Turkey */
    | 'tr'
    /** Ukraine */
    | 'ua'
    /** United Kingdom */
    | 'uk'
    /** United States */
    | 'us'
    /** Kosovo */
    | 'xk'
    /** South Africa */
    | 'za';

  export type Size =
    /** Large */
    | 'large'
    /** Small - Default */
    | 'small'
    /** Tiny */
    | 'tiny';
}
