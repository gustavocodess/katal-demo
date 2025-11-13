import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { event, KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./filter-bar.lit.css.js";
import getString from './strings';
export let KatFilterBarAction = function (KatFilterBarAction) {
  KatFilterBarAction["APPLY"] = "apply";
  KatFilterBarAction["CLEAR"] = "clear";
  KatFilterBarAction["FILTERS"] = "filters";
  KatFilterBarAction["SEARCH"] = "search";
  KatFilterBarAction["SETTINGS"] = "settings";
  KatFilterBarAction["SORT"] = "sort";
  return KatFilterBarAction;
}({});
export let KatFilterBar = _decorate([register('kat-filter-bar')], function (_initialize, _KatLitElement) {
  class KatFilterBar extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatFilterBar,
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
        attribute: 'show-action-search',
        reflect: true,
        type: Boolean
      })],
      key: "showActionSearch",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-action-apply',
        reflect: true,
        type: Boolean
      })],
      key: "showActionApply",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-action-clear',
        reflect: true,
        type: Boolean
      })],
      key: "showActionClear",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-action-filters',
        reflect: true,
        type: Boolean
      })],
      key: "showActionFilters",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-action-settings',
        reflect: true,
        type: Boolean
      })],
      key: "showActionSettings",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-action-sort',
        reflect: true,
        type: Boolean
      })],
      key: "showActionSort",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        reflect: true
      })],
      key: "locale",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('action', true)],
      key: "_actionEvent",
      value: void 0
    }, {
      kind: "method",
      key: "_handleSearchClick",
      value: function _handleSearchClick() {
        this._actionEvent.emit({
          name: KatFilterBarAction.SEARCH
        });
      }
    }, {
      kind: "method",
      key: "_handleApplyClick",
      value: function _handleApplyClick() {
        this._actionEvent.emit({
          name: KatFilterBarAction.APPLY
        });
      }
    }, {
      kind: "method",
      key: "_handleClearClick",
      value: function _handleClearClick() {
        this._actionEvent.emit({
          name: KatFilterBarAction.CLEAR
        });
      }
    }, {
      kind: "method",
      key: "_handleFiltersClick",
      value: function _handleFiltersClick() {
        this._actionEvent.emit({
          name: KatFilterBarAction.FILTERS
        });
      }
    }, {
      kind: "method",
      key: "_handleSettingsClick",
      value: function _handleSettingsClick() {
        this._actionEvent.emit({
          name: KatFilterBarAction.SETTINGS
        });
      }
    }, {
      kind: "method",
      key: "_handleSortClick",
      value: function _handleSortClick() {
        this._actionEvent.emit({
          name: KatFilterBarAction.SORT
        });
      }
    }, {
      kind: "method",
      key: "_getRenderedSearch",
      value: function _getRenderedSearch() {
        if (!this.showActionSearch) {
          return nothing;
        }
        const text = getString('kat-filter-bar-search', undefined, this.locale);
        return html`<kat-button id="search" variant="secondary" @click="${this._handleSearchClick}"><span><span class="hidden-below-xxl">${text}</span><kat-icon class="visible-below-xxl" name="search" size="small"></kat-icon></span></kat-button>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedClear",
      value: function _getRenderedClear() {
        if (!this.showActionClear) {
          return nothing;
        }
        const text = getString('kat-filter-bar-clear', undefined, this.locale);
        return html`<kat-button id="clear" variant="utility-link" @click="${this._handleClearClick}"><span><span class="hidden-below-xxl">${text}</span><kat-icon class="visible-below-xxl" name="clear" size="small"></kat-icon></span></kat-button>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedApply",
      value: function _getRenderedApply() {
        if (!this.showActionApply) {
          return nothing;
        }
        const text = getString('kat-filter-bar-apply', undefined, this.locale);
        return html`<kat-button id="apply" variant="secondary" @click="${this._handleApplyClick}"><span><span class="hidden-below-xxl">${text}</span><kat-icon class="visible-below-xxl" name="check" size="small"></kat-icon></span></kat-button>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedFilters",
      value: function _getRenderedFilters() {
        if (!this.showActionFilters) {
          return nothing;
        }
        return html`<kat-button id="filters" variant="utility-link" @click="${this._handleFiltersClick}"><kat-icon name="all_filters" size="small"></kat-icon> </kat-button>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedSettings",
      value: function _getRenderedSettings() {
        if (!this.showActionSettings) {
          return nothing;
        }
        return html`<kat-button id="settings" variant="utility-link" @click="${this._handleSettingsClick}"> <kat-icon name="settings" size="small"></kat-icon> </kat-button>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedSort",
      value: function _getRenderedSort() {
        if (!this.showActionSort) {
          return nothing;
        }
        return html`<kat-button id="sort" variant="utility-link" @click="${this._handleSortClick}"> <kat-icon name="sort" size="small"></kat-icon> </kat-button>`;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<div class="search"> <slot name="search"></slot> ${this._getRenderedSearch()} </div> <div class="filters"> <slot></slot> </div> <div class="actions"> ${this._getRenderedClear()} ${this._getRenderedApply()} ${this._getRenderedSort()} ${this._getRenderedFilters()} ${this._getRenderedSettings()} </div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=filter-bar.js.map