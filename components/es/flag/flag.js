import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./flag.lit.css.js";
export let KatFlag = _decorate([register('kat-flag')], function (_initialize, _KatLitElement) {
  class KatFlag extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatFlag,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "size",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "country",
      value: void 0
    }, {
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
        const name = this.country ? this.country.toLowerCase() : 'us';
        const size = this.size || 'small';
        return html` <kat-icon class="icon" size="${size}" name="${`flag-${name}`}"></kat-icon> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=flag.js.map