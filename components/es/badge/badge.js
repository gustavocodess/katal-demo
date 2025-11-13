import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./badge.lit.css.js";
export let KatBadge = _decorate([register('kat-badge')], function (_initialize, _KatLitElement) {
  class KatBadge extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatBadge,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "type",
      value() {
        return 'default';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'default';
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
        return html` <span class="label" part="label"> <span class="label__inner"><slot>${this.label || nothing}</slot></span> </span> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=badge.js.map