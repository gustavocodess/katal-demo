import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./grid-item.lit.css.js";
export let KatGridItem = _decorate([register('kat-grid-item')], function (_initialize, _KatLitElement) {
  class KatGridItem extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatGridItem,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<slot></slot>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=grid-item.js.map