import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./action-bar.lit.css.js";
export let KatActionBar = _decorate([register('kat-action-bar')], function (_initialize, _KatLitElement) {
  class KatActionBar extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatActionBar,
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
        return html`<div class="actions-core"><slot></slot></div> <div class="actions-low-priority"> <slot name="low-priority"></slot> </div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=action-bar.js.map