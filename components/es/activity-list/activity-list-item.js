import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./activity-list-item.lit.css.js";
export let KatActivityListItem = _decorate([register('kat-activity-list-item')], function (_initialize, _KatLitElement) {
  class KatActivityListItem extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatActivityListItem,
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
      key: "timestamp",
      value: void 0
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="card"> <div class="card-header"> <span>${this.header}</span> <slot name="secondary-actions"></slot> </div> <slot></slot> <span class="card-date">${this.timestamp}</span> <slot name="primary-action"></slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=activity-list-item.js.map