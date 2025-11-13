import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./spinner.lit.css.js";
export let KatSpinner = _decorate([register('kat-spinner')], function (_initialize, _KatLitElement) {
  class KatSpinner extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSpinner,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'default';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'large';
      }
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
        return html` <svg viewBox="0 0 16 16"> <path d="M8 3A5 5 0 1 1 3 8" stroke-linecap="round"/> </svg> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=spinner.js.map