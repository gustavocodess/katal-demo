import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./grid.lit.css.js";
export let KatGrid = _decorate([register('kat-grid')], function (_initialize, _KatLitElement) {
  class KatGrid extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatGrid,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      static: true,
      key: "colsPropertyToAttributeMap",
      value() {
        return {
          colsXXL: 'cols-xxl',
          colsXL: 'cols-xl',
          colsL: 'cols-l',
          colsM: 'cols-m',
          colsS: 'cols-s'
        };
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'vertical-list',
        type: Boolean
      })],
      key: "verticalList",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "density",
      value() {
        return 'low';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'item';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-xxl',
        type: Number
      })],
      key: "colsXXL",
      value() {
        return 6;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-xl',
        type: Number
      })],
      key: "colsXL",
      value() {
        return 4;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-l',
        type: Number
      })],
      key: "colsL",
      value() {
        return 3;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-m',
        type: Number
      })],
      key: "colsM",
      value() {
        return 2;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'cols-s',
        type: Number
      })],
      key: "colsS",
      value() {
        return 1;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(_changedProperties) {
        _changedProperties.forEach((val, property) => {
          const attribute = KatGrid.colsPropertyToAttributeMap[property];
          if (attribute) {
            this.style.setProperty(`--kat-grid-${attribute}`, this[property]);
          }
        });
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
//# sourceMappingURL=grid.js.map