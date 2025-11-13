import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./optgroup.lit.css.js";
export let KatOptgroup = _decorate([register('kat-optgroup')], function (_initialize, _KatLitElement) {
  class KatOptgroup extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatOptgroup,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "icon",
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
      decorators: [property({
        type: Boolean
      })],
      key: "selected",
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
      key: "renderGroupLabel",
      value: function renderGroupLabel() {
        if (!this.icon && !this.label) {
          return nothing;
        }
        return html` <div class="standard-optgroup-label"> ${this.label ? html`<span>${this.label}</span>` : nothing} ${this.icon ? html` <div class="standard-optgroup-icon"> <kat-icon name="${this.icon}" size="tiny"></kat-icon> </div> ` : nothing} </div> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="group-wrapper" role="group"> <div class="header-wrapper" tabindex="-1"> ${this.renderSelectBox()} <slot name="label"> ${this.renderGroupLabel()} </slot> </div> <slot></slot> <span class="ring"></span> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=optgroup.js.map