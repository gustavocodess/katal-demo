import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { checkSlots } from '../shared/slot-utils';
import _styles from "./layout.lit.css.js";
export let KatLayout = _decorate([register('kat-layout')], function (_initialize, _KatLitElement) {
  class KatLayout extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatLayout,
    d: [{
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "even",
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
        const result = checkSlots(this);
        const hasRightAside = result.right;
        const hasLeftAside = result.left;
        let area = '';
        if (hasRightAside && hasLeftAside) {
          area = 'layout_all';
        } else if (hasRightAside) {
          area = 'layout_right';
        } else if (hasLeftAside) {
          area = 'layout_left';
        } else {
          area = 'layout_main';
        }
        return html` <div class="${area}"> ${hasLeftAside ? html` <aside class="left"><slot name="left"></slot></aside>` : nothing} <main class="main"><slot name="main"></slot></main> ${hasRightAside ? html` <aside class="right"><slot name="right"></slot></aside>` : nothing} </div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=layout.js.map