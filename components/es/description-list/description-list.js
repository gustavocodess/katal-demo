import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./description-list.lit.css.js";
export let KatDescriptionList = _decorate([register('kat-description-list')], function (_initialize, _KatLitElement) {
  class KatDescriptionList extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatDescriptionList,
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
      key: "vertical",
      value() {
        return false;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<dl><slot></slot></dl>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=description-list.js.map