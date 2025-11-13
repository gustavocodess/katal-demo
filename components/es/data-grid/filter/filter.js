import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property, state } from 'lit-element';
import { classMap } from 'lit-html/directives/class-map';
import { nothing } from 'lit-html';
import { event, KatLitElement, register } from '../../shared/base';
import getString from '../strings';
export let DgSearch = _decorate([register('kat-data-grid-filter')], function (_initialize, _KatLitElement) {
  class DgSearch extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: DgSearch,
    d: [{
      kind: "field",
      decorators: [state()],
      key: "showSearchDropDown",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "clientSideData",
      value() {
        return true;
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Array
      })],
      key: "searchOptions",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "searchTerm",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "searchPlaceholder",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "selectedDropDownOption",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "isFilterApplied",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "totalRowCount",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "totalRowCountAfterFilter",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "enableSearch",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "additionalFilter",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "advancedFilterRenderer",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "appendAdvancedFilterComponents",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "katDataGrid",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('searchDropdownChange', {
        composed: true,
        bubbles: true
      })],
      key: "_searchDropdownChange",
      value: void 0
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this;
      }
    }, {
      kind: "method",
      key: "_handleFormSubmit",
      value: function _handleFormSubmit() {
        this.dispatchEvent(new CustomEvent('search-term-changed', {
          detail: {
            searchTerm: this.searchTerm,
            dropDownOption: this.selectedDropDownOption === 'all' ? undefined : this.camelize(this.selectedDropDownOption)
          }
        }));
      }
    }, {
      kind: "method",
      key: "_handleClearAllFilterSearch",
      value: function _handleClearAllFilterSearch() {
        this.searchTerm = '';
        this.dispatchEvent(new CustomEvent('clear-all-filter-search'));
      }
    }, {
      kind: "method",
      key: "_handleSearchDropdownChange",
      value: function _handleSearchDropdownChange(e) {
        this.selectedDropDownOption = e.detail.value;
        this._searchDropdownChange.emit({
          value: this.selectedDropDownOption
        });
      }
    }, {
      kind: "method",
      key: "camelize",
      value: function camelize(str) {
        if (!str) return str;
        return str.replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) => {
          if (+match === 0) return '';
          return index === 0 ? match.toLowerCase() : match.toUpperCase();
        });
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(_changedProperties) {
        if (_changedProperties.has('advancedFilterRenderer')) {
          if (this.advancedFilterRenderer) {
            const additionalFilterContainer = this.querySelector('.additional-filter-container');
            this.appendAdvancedFilterComponents(additionalFilterContainer);
          }
        }
      }
    }, {
      kind: "method",
      key: "clearFilterEl",
      value: function clearFilterEl() {
        if (!this.isFilterApplied) {
          return nothing;
        }
        return html`<div class="search-info-clear"> ${this.totalRowCountAfterFilter && this.totalRowCount ? html`<span class="search-info"> ${this.totalRowCountAfterFilter} ${getString('dg-results')} (${this.totalRowCount - this.totalRowCountAfterFilter} ${getString('dg-hidden')}) </span>` : null} <span class="clear-all-filters"> <kat-link href="#" label="${getString('dg-clear-filters')}" variant="link" @click="${e => {
          e.preventDefault();
          this._handleClearAllFilterSearch();
        }}" part="clear-filters"></kat-link> </span> </div>`;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const placeholder = this.searchPlaceholder ? this.searchPlaceholder : getString('dg-search');
        return html` <div> <div class="${classMap({
          'filter-wrapper': true,
          'with-search-dropdown': this.showSearchDropDown,
          'with-search': this.enableSearch
        })}"> ${this.enableSearch || this.isFilterApplied ? html`<div class="left-container"> ${this.enableSearch ? html`<div class="search-form"> ${this.showSearchDropDown && this.searchOptions ? html`<kat-dropdown class="search-dropdown" value="all" options="${JSON.stringify(this.searchOptions)}" @change="${this._handleSearchDropdownChange}" part="search-dropdown"></kat-dropdown> <kat-input class="search-input" type="search" placeholder="${placeholder}" kat-aria-label="${getString('dg-search')}" @change="${e => {
          this.searchTerm = e.target.value;
          this._handleFormSubmit();
        }}" @input="${e => {
          if (!e.target.value?.length) this.searchTerm = '';
        }}" @search="${e => {
          if (e.target.value === '') this.searchTerm = '';
          this._handleFormSubmit();
        }}" value="${this.searchTerm}" part="search-input"></kat-input>` : html`<kat-input class="search-input" type="search" placeholder="${placeholder}" @change="${e => {
          this.searchTerm = e.target.value;
          this._handleFormSubmit();
        }}" @input="${e => {
          if (!e.target.value?.length) this.searchTerm = '';
        }}" @search="${e => {
          if (e.target.value === '') this.searchTerm = '';
          this._handleFormSubmit();
        }}" value="${this.searchTerm}" part="search-input"></kat-input>`} <kat-button class="search-button" label="${getString('dg-search')}" size="base" variant="secondary" @click="${this._handleFormSubmit}" part="search-submit"></kat-button> </div>` : this.clearFilterEl()} </div>` : nothing} ${this.additionalFilter ? html`<div class="additional-filter-container"> <slot name="filter"></slot> </div>` : nothing} </div> ${this.enableSearch ? this.clearFilterEl() : nothing} </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=filter.js.map