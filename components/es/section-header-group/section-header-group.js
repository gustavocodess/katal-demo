import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./section-header-group.lit.css.js";
export let KatSectionHeaderGroup = _decorate([register('kat-section-header-group')], function (_initialize, _KatLitElement) {
  class KatSectionHeaderGroup extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSectionHeaderGroup,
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
        attribute: 'cols-xxl',
        type: Number
      })],
      key: "colsXXL",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-xl',
        type: Number
      })],
      key: "colsXL",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-l',
        type: Number
      })],
      key: "colsL",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-m',
        type: Number
      })],
      key: "colsM",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-s',
        type: Number
      })],
      key: "colsS",
      value: void 0
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<kat-grid part="grid" ?cols-xxl="${this.colsXXL}" ?cols-xl="${this.colsXL}" ?cols-l="${this.colsL}" ?cols-m="${this.colsM}" ?cols-s="${this.colsS}"><slot></slot></kat-grid>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=section-header-group.js.map