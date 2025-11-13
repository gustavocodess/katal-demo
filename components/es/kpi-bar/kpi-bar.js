import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { checkSlots } from '../shared/slot-utils';
import _styles from "./kpi-bar.lit.css.js";
export let KatKpiBar = _decorate([register('kat-kpi-bar')], function (_initialize, _KatLitElement) {
  class KatKpiBar extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatKpiBar,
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
      key: "header",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "subheader",
      value: void 0
    }, {
      kind: "method",
      key: "renderHeader",
      value: function renderHeader() {
        return !this.header ? nothing : html`<div class="header"><h2>${this.header}</h2></div>`;
      }
    }, {
      kind: "method",
      key: "renderSubHeader",
      value: function renderSubHeader() {
        return !this.subheader ? nothing : html`<div class="sub-header">${this.subheader}</div>`;
      }
    }, {
      kind: "method",
      key: "renderActions",
      value: function renderActions() {
        const slots = checkSlots(this);
        return !slots['kpi-bar-utility-actions'] ? nothing : html`<div class="utility-actions"> <slot name="kpi-bar-utility-actions"></slot> </div>`;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` ${this.renderHeader()} ${this.renderSubHeader()} ${this.renderActions()} <div class="bar-items"> <slot></slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=kpi-bar.js.map