import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { event, KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { checkSlots } from '../shared/slot-utils';
import _styles from "./kpi-bar-item.lit.css.js";
export let KatKpiBarItem = _decorate([register('kat-kpi-bar-item')], function (_initialize, _KatLitElement) {
  class KatKpiBarItem extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatKpiBarItem,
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
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "metric",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "trend",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'trend-polarity'
      })],
      key: "trendPolarity",
      value() {
        return 'neutral';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'secondary-label'
      })],
      key: "secondaryLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-control-icon',
        type: Boolean
      })],
      key: "showControlIcon",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('controlClick', {
        cancelable: true,
        bubbles: true
      })],
      key: "_controlClick",
      value: void 0
    }, {
      kind: "method",
      key: "_handleClick",
      value: function _handleClick() {
        this._controlClick.emit();
      }
    }, {
      kind: "method",
      key: "renderControlIcon",
      value: function renderControlIcon() {
        return html` ${!this.showControlIcon ? nothing : html` <div class="control"> <button type="button" class="control-icon" @click="${this._handleClick}"> <kat-icon name="keyboard_control" size="small" part="kpi-bar-item-control-icon"></kat-icon> </button> </div> `} `;
      }
    }, {
      kind: "method",
      key: "renderTrend",
      value: function renderTrend() {
        const iconMapping = {
          increase: 'trending_up',
          decrease: 'trending_down',
          neutral: 'trending_neutral'
        };
        return html` ${!this.trend ? nothing : html` <div class="trend"> <kat-icon class="${this.trendPolarity}" name="${iconMapping[this.trend]}" size="small" part="kpi-bar-item-trend-icon"></kat-icon> </div> `} `;
      }
    }, {
      kind: "method",
      key: "renderSecondaryLabel",
      value: function renderSecondaryLabel() {
        return html` ${!this.secondaryLabel ? nothing : html`<div class="secondary-label">${this.secondaryLabel}</div>`} `;
      }
    }, {
      kind: "method",
      key: "renderVisualization",
      value: function renderVisualization() {
        const slots = checkSlots(this);
        return !slots.default ? nothing : html`<div class="visualization"> <slot></slot> </div>`;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="wrapper"> <div class="header"> <span class="title" part="kpi-bar-item-label">${this.label}</span> ${this.renderControlIcon()} </div> <div class="metric-container"> <div class="primary-metric"> <div class="metric" part="kpi-bar-item-metric">${this.metric}</div> ${this.renderTrend()} </div> ${this.renderSecondaryLabel()} </div> ${this.renderVisualization()} <div class="error"> <slot name="error"></slot> </div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=kpi-bar-item.js.map