import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./input-group.lit.css.js";
export let KatInputGroup = _decorate([register('kat-input-group')], function (_initialize, _KatLitElement) {
  class KatInputGroup extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatInputGroup,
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
      key: "size",
      value() {
        return 'large';
      }
    }, {
      kind: "method",
      key: "setChildrenSizeAttr",
      value: function setChildrenSizeAttr() {
        Array.from(this.children).forEach(child => child.setAttribute('size', this.size));
      }
    }, {
      kind: "method",
      key: "onSlotChange",
      value: function onSlotChange() {
        this.setChildrenSizeAttr();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<div class="inner"> <slot @slotchange="${this.onSlotChange}"></slot> </div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=input-group.js.map