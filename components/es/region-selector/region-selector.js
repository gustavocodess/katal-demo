import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { ifDefined } from 'lit-html/directives/if-defined';
import { event, KatLitMobileElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./region-selector.lit.css.js";
import getString from './strings';
export function getSupportedCountries(locale) {
  return [{
    id: 'BR',
    name: getString('region-selector-brazil', null, locale),
    icon: 'flag-br',
    regionId: 'AMER'
  }, {
    id: 'CA',
    name: getString('region-selector-canada', null, locale),
    icon: 'flag-ca',
    regionId: 'AMER'
  }, {
    id: 'MX',
    name: getString('region-selector-mexico', null, locale),
    icon: 'flag-mx',
    regionId: 'AMER'
  }, {
    id: 'US',
    name: getString('region-selector-united-states', null, locale),
    icon: 'flag-us',
    regionId: 'AMER'
  }, {
    id: 'AU',
    name: getString('region-selector-australia', null, locale),
    icon: 'flag-au',
    regionId: 'APAC'
  }, {
    id: 'IN',
    name: getString('region-selector-india', null, locale),
    icon: 'flag-in',
    regionId: 'APAC'
  }, {
    id: 'JP',
    name: getString('region-selector-japan', null, locale),
    icon: 'flag-jp',
    regionId: 'APAC'
  }, {
    id: 'SG',
    name: getString('region-selector-singapore', null, locale),
    icon: 'flag-sg',
    regionId: 'APAC'
  }, {
    id: 'BE',
    name: getString('region-selector-belgium', null, locale),
    icon: 'flag-be',
    regionId: 'EURO'
  }, {
    id: 'FR',
    name: getString('region-selector-france', null, locale),
    icon: 'flag-fr',
    regionId: 'EURO'
  }, {
    id: 'DE',
    name: getString('region-selector-germany', null, locale),
    icon: 'flag-de',
    regionId: 'EURO'
  }, {
    id: 'IT',
    name: getString('region-selector-italy', null, locale),
    icon: 'flag-it',
    regionId: 'EURO'
  }, {
    id: 'NL',
    name: getString('region-selector-netherlands', null, locale),
    icon: 'flag-nl',
    regionId: 'EURO'
  }, {
    id: 'PL',
    name: getString('region-selector-poland', null, locale),
    icon: 'flag-pl',
    regionId: 'EURO'
  }, {
    id: 'ES',
    name: getString('region-selector-spain', null, locale),
    icon: 'flag-es',
    regionId: 'EURO'
  }, {
    id: 'SE',
    name: getString('region-selector-sweden', null, locale),
    icon: 'flag-se',
    regionId: 'EURO'
  }, {
    id: 'TR',
    name: getString('region-selector-turkey', null, locale),
    icon: 'flag-tr',
    regionId: 'EURO'
  }, {
    id: 'UK',
    name: getString('region-selector-united-kingdom', null, locale),
    icon: 'flag-uk',
    regionId: 'EURO'
  }, {
    id: 'EG',
    name: getString('region-selector-egypt', null, locale),
    icon: 'flag-eg',
    regionId: 'MENA'
  }, {
    id: 'SA',
    name: getString('region-selector-saudi-arabia', null, locale),
    icon: 'flag-sa',
    regionId: 'MENA'
  }, {
    id: 'AE',
    name: getString('region-selector-united-arab-emirates', null, locale),
    icon: 'flag-ae',
    regionId: 'MENA'
  }, {
    id: 'ZA',
    name: getString('region-selector-south-africa', null, locale),
    icon: 'flag-za',
    regionId: 'SSA'
  }];
}
export function getSupportedRegions(locale) {
  return [{
    id: 'AMER',
    label: getString('region-selector-americas', null, locale)
  }, {
    id: 'APAC',
    label: getString('region-selector-asia-pacific', null, locale)
  }, {
    id: 'EURO',
    label: getString('region-selector-europe', null, locale)
  }, {
    id: 'MENA',
    label: getString('region-selector-middle-east-and-north-africa', null, locale)
  }, {
    id: 'SSA',
    label: getString('region-selector-sub-saharan-africa', null, locale)
  }];
}
export let KatRegionSelector = _decorate([register('kat-region-selector')], function (_initialize, _KatLitMobileElement) {
  class KatRegionSelector extends _KatLitMobileElement {
    constructor() {
      super();
      _initialize(this);
      this.updateOptions();
    }
  }
  return {
    F: KatRegionSelector,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "multiple",
      value() {
        return false;
      }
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
      decorators: [property({
        attribute: 'mobile-label'
      })],
      key: "mobileLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        reflect: true
      })],
      key: "locale",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        reflect: true
      })],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Array,
        reflect: true
      })],
      key: "values",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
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
      value: function shouldUpdate(changingProperties) {
        const hasIncludeOrExclude = changingProperties.has('include') || changingProperties.has('exclude');
        if (hasIncludeOrExclude) {
          this.updateOptions();
        }
        if (changingProperties.has('value') && this.isValueInvalid()) {
          this.value = changingProperties.get('value');
        }
        if (changingProperties.has('values')) {
          this.values = this.validateValues();
        }
        return true;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProperties) {
        const hasIncludeOrExclude = changedProperties.has('include') || changedProperties.has('exclude');
        if (hasIncludeOrExclude) {
          if (this.multiple) {
            this.values = this.validateValues();
          } else if (this.isValueInvalid()) {
            this.value = '';
          }
        }
        if (changedProperties.has('locale')) {
          this.handleLocaleUpdate();
        }
      }
    }, {
      kind: "method",
      key: "handleLocaleUpdate",
      value: function handleLocaleUpdate() {
        this.availableCountries = getSupportedCountries(this.locale);
        this.availableRegions = getSupportedRegions(this.locale);
      }
    }, {
      kind: "method",
      key: "isValueInvalid",
      value: function isValueInvalid() {
        if (!this.value) {
          return false;
        }
        if (this.multiple) {
          return true;
        }
        return !this.availableCountries.some(availableCountry => availableCountry.id === this.value);
      }
    }, {
      kind: "method",
      key: "validateValues",
      value: function validateValues() {
        if (!this.values || !this.multiple) {
          return [];
        }
        return this.values.filter(value => this.availableCountries.find(country => country.id === value));
      }
    }, {
      kind: "field",
      key: "availableCountries",
      value: void 0
    }, {
      kind: "field",
      key: "availableRegions",
      value: void 0
    }, {
      kind: "method",
      key: "updateOptions",
      value: function updateOptions() {
        const hasInclude = this.include?.length > 0;
        const hasExclude = this.exclude?.length > 0;
        this.handleLocaleUpdate();
        let countries = getSupportedCountries(this.locale);
        if (hasInclude && hasExclude) {
          console.warn('Using both `include` and `exclude` attributes is not supported.');
        }
        if (hasInclude) {
          countries = countries.filter(country => this.include.includes(country.id));
          countries.filter(country => country);
        } else if (hasExclude) {
          countries = countries.filter(country => !this.exclude.includes(country.id));
        }
        this.availableCountries = countries;
      }
    }, {
      kind: "method",
      key: "handleChange",
      value: function handleChange(e) {
        if (e.detail.value) {
          this.value = e.detail.value;
        } else {
          this.values = e.detail.values;
        }
        this._change.emit({
          value: this.value,
          values: this.values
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
      kind: "method",
      key: "selectionSummaryOverride",
      value: function selectionSummaryOverride(option) {
        return option.value;
      }
    }, {
      kind: "method",
      key: "renderCountry",
      value: function renderCountry(country) {
        return html` <kat-option value="${country.id}"> <div class="country-option"> <kat-icon class="country-icon" name="${country.icon}" size="small"></kat-icon> <span class="country-name">${country.name}</span> <span class="country-code">(${country.id.toUpperCase()})</span> </div> </kat-option> `;
      }
    }, {
      kind: "method",
      key: "renderRegion",
      value: function renderRegion(regionId) {
        const availableCountriesInRegion = [];
        this.availableCountries.forEach(country => {
          if (country.regionId === regionId) {
            availableCountriesInRegion.push(country);
          }
        });
        const renderedCountriesInRegion = availableCountriesInRegion.map(country => this.renderCountry(country));
        const regionLabel = this.availableRegions.find(region => region.id === regionId).label;
        return html` <kat-optgroup> <span slot="label">${regionLabel}</span> ${renderedCountriesInRegion} </kat-optgroup> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const availableRegions = [];
        this.availableCountries.forEach(country => {
          if (!availableRegions.includes(country.regionId)) {
            availableRegions.push(this.availableRegions.find(region => region.id === country.regionId).id);
          }
        });
        const placeholderString = getString('region-selector-placeholder', null, this.locale, {
          quantity: this.availableCountries.length === 1 ? 'one' : 'other',
          replacers: [['0', this.availableCountries.length.toString()]]
        });
        const renderedRegions = availableRegions.map(region => this.renderRegion(region));
        return html` <kat-dropdown searchable include-exportparts placeholder="${placeholderString}" mobile-label="${ifDefined(this.mobileLabel)}" label="${ifDefined(this.label)}" locale="${ifDefined(this.locale)}" ?multiple-show-apply="${this.multiple}" ?multiple-sticky-apply="${this.multiple}" ?multiple="${this.multiple}" ?rich-selection-label="${!this.multiple}" ?disabled="${this.disabled}" ?expanded="${this.expanded}" ?show-clear="${this.showClear}" size="${this.size}" .value="${this.value}" .values="${this.values}" .state="${this.state}" .stateEmphasis="${this.stateEmphasis}" .stateLabel="${this.stateLabel}" .maxHeight="${this.maxHeight}" .selectionSummaryOverride="${this.selectionSummaryOverride}" @change="${this.handleChange}" @collapse="${this.handleCollapse}" @expand="${this.handleExpand}"> <div>${renderedRegions}</div> <div></div> </kat-dropdown> `;
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=region-selector.js.map