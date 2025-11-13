import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { ifDefined } from 'lit-html/directives/if-defined';
import { event, KatLitMobileElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./currency-selector.lit.css.js";
import getString from './strings';
export const SUPPORTED_CURRENCIES = [{
  id: 'AED',
  symbol: 'د.إ'
}, {
  id: 'AUD',
  symbol: '$'
}, {
  id: 'BGN',
  symbol: 'Лв.'
}, {
  id: 'BRL',
  symbol: 'R$'
}, {
  id: 'CAD',
  symbol: '$'
}, {
  id: 'CHF',
  symbol: '₣'
}, {
  id: 'CLP',
  symbol: '$'
}, {
  id: 'CNY',
  symbol: '¥'
}, {
  id: 'COP',
  symbol: '$'
}, {
  id: 'DKK',
  symbol: 'Kr.'
}, {
  id: 'EGP',
  symbol: 'E£'
}, {
  id: 'EUR',
  symbol: '€'
}, {
  id: 'GBP',
  symbol: '£'
}, {
  id: 'HKD',
  symbol: 'HK$'
}, {
  id: 'ILS',
  symbol: '₪'
}, {
  id: 'INR',
  symbol: '₹'
}, {
  id: 'JPY',
  symbol: '¥'
}, {
  id: 'KRW',
  symbol: '₩'
}, {
  id: 'MXN',
  symbol: '$'
}, {
  id: 'MYR',
  symbol: 'RM'
}, {
  id: 'NGN',
  symbol: '₦'
}, {
  id: 'NZD',
  symbol: '$'
}, {
  id: 'PKR',
  symbol: 'Rs'
}, {
  id: 'PLN',
  symbol: 'zł'
}, {
  id: 'RON',
  symbol: 'lei'
}, {
  id: 'SAR',
  symbol: 'ريال'
}, {
  id: 'SEK',
  symbol: 'kr'
}, {
  id: 'SGD',
  symbol: 'S$'
}, {
  id: 'THB',
  symbol: '฿'
}, {
  id: 'TRY',
  symbol: '₺'
}, {
  id: 'TWD',
  symbol: 'NT$'
}, {
  id: 'UAH',
  symbol: '₴'
}, {
  id: 'USD',
  symbol: '$'
}, {
  id: 'VND',
  symbol: '₫'
}, {
  id: 'ZAR',
  symbol: 'R'
}];
export let KatCurrencySelector = _decorate([register('kat-currency-selector')], function (_initialize, _KatLitMobileElement) {
  class KatCurrencySelector extends _KatLitMobileElement {
    constructor() {
      super();
      _initialize(this);
      this.updateAvailableCurrencies();
    }
  }
  return {
    F: KatCurrencySelector,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        reflect: true,
        type: Array
      })],
      key: "include",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        reflect: true,
        type: Array
      })],
      key: "exclude",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'mobile-label'
      })],
      key: "mobileLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "disabled",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-clear',
        type: Boolean
      })],
      key: "showClear",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'large';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "state",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'state-emphasis'
      })],
      key: "stateEmphasis",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'state-label'
      })],
      key: "stateLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "expanded",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'max-height'
      })],
      key: "maxHeight",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('expand')],
      key: "_expand",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('collapse')],
      key: "_collapse",
      value: void 0
    }, {
      kind: "method",
      key: "shouldUpdate",
      value: function shouldUpdate(changedProperties) {
        const hasIncludeOrExclude = changedProperties.has('include') || changedProperties.has('exclude');
        if (hasIncludeOrExclude || changedProperties.has('locale')) {
          this.updateAvailableCurrencies();
        }
        if (changedProperties.has('value') && this.isValueInvalid()) {
          this.value = changedProperties.get('value');
        }
        return true;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProperties) {
        if ((changedProperties.has('include') || changedProperties.has('exclude')) && this.isValueInvalid()) {
          this.value = '';
        }
      }
    }, {
      kind: "method",
      key: "isValueInvalid",
      value: function isValueInvalid() {
        if (!this.value) {
          return false;
        }
        return !this.availableCurrencies.some(({
          id
        }) => id === this.value);
      }
    }, {
      kind: "method",
      key: "handleChange",
      value: function handleChange(e) {
        this.value = e.detail.value;
        this._change.emit({
          value: this.value
        });
      }
    }, {
      kind: "method",
      key: "handleExpand",
      value: function handleExpand() {
        this.expanded = true;
        this._expand.emit();
      }
    }, {
      kind: "method",
      key: "handleCollapse",
      value: function handleCollapse() {
        this.expanded = false;
        this._collapse.emit();
      }
    }, {
      kind: "field",
      key: "availableCurrencies",
      value: void 0
    }, {
      kind: "method",
      key: "updateAvailableCurrencies",
      value: function updateAvailableCurrencies() {
        const hasInclude = this.include?.length > 0;
        const hasExclude = this.exclude?.length > 0;
        let currencies = SUPPORTED_CURRENCIES;
        if (hasInclude && hasExclude) {
          console.warn('Using both `include` and `exclude` attributes is not supported.');
        }
        if (hasInclude) {
          currencies = SUPPORTED_CURRENCIES.filter(currency => this.include.includes(currency.id));
        } else if (hasExclude) {
          currencies = SUPPORTED_CURRENCIES.filter(currency => !this.exclude.includes(currency.id));
        }
        this.availableCurrencies = currencies;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const currencies = this.availableCurrencies.map(({
          id,
          symbol
        }) => {
          const localizedName = getString(`currency-selector-${id}`, undefined, this.locale);
          return html`<kat-option value="${id}">${symbol} - ${id} - ${localizedName}</kat-option>`;
        });
        return html` <kat-dropdown rich-selection-label searchable include-exportparts mobile-label="${ifDefined(this.mobileLabel)}" ?disabled="${this.disabled}" ?expanded="${this.expanded}" ?show-clear="${this.showClear}" size="${this.size}" .locale="${this.locale}" .value="${this.value}" .state="${this.state}" .stateEmphasis="${this.stateEmphasis}" .stateLabel="${this.stateLabel}" .maxHeight="${this.maxHeight}" @change="${this.handleChange}" @collapse="${this.handleCollapse}" @expand="${this.handleExpand}"> <div>${currencies}</div> <div></div> </kat-dropdown> `;
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=currency-selector.js.map