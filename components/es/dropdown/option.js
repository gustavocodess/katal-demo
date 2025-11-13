import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./option.lit.css.js";
export let KatOption = _decorate([register('kat-option')], function (_initialize, _KatLitElement) {
  class KatOption extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatOption,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "searchkey",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "selected",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "disabled",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "multiple",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "indeterminate",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "role",
      value() {
        return 'option';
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
      key: "firstUpdated",
      value: function firstUpdated() {
        this.setAttribute('tabindex', '-1');
      }
    }, {
      kind: "method",
      key: "renderSelectBox",
      value: function renderSelectBox() {
        if (!this.multiple) {
          return nothing;
        }
        return html` <kat-checkbox id="select-option" tabindex="-1" ?disabled="${this.disabled}" ?checked="${this.selected && !this.indeterminate}" ?indeterminate="${this.indeterminate}"></kat-checkbox> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        if (this.disabled) {
          this.removeAttribute('aria-selected');
        } else {
          this.setAttribute('aria-selected', this.selected === true ? 'true' : 'false');
        }
        return html` <div class="content-wrapper"> ${this.renderSelectBox()} <div class="content"> <slot></slot> </div> <span class="ring"></span> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=option.js.map