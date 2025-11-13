import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { event, KatLitElement, Keys, register } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./selection-card.lit.css.js";
export let KatSelectionCard = _decorate([register('kat-selection-card')], function (_initialize, _KatLitElement) {
  class KatSelectionCard extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSelectionCard,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "header",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "subheader",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "body",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "footer",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "value",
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
        attribute: 'image-src'
      })],
      key: "imageSrc",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'image-alt'
      })],
      key: "imageAlt",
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
      key: "checked",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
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
      key: "updated",
      value: function updated(changedProperties) {
        _get(_getPrototypeOf(KatSelectionCard.prototype), "updated", this).call(this, changedProperties);
        if (changedProperties.has('checked')) {
          const checkElement = this.shadowRoot.querySelector('kat-radiobutton, kat-checkbox');
          checkElement.checked = this.checked;
        }
      }
    }, {
      kind: "method",
      key: "handleRadioSelection",
      value: function handleRadioSelection() {
        this.checked = true;
      }
    }, {
      kind: "method",
      key: "handleCheckSelection",
      value: function handleCheckSelection() {
        this.checked = !this.checked;
      }
    }, {
      kind: "method",
      key: "onKeyDown",
      value: function onKeyDown(evt) {
        if (evt.keyCode === Keys.Enter || evt.keyCode === Keys.Space) {
          this.onClick(evt);
        }
      }
    }, {
      kind: "method",
      key: "onClick",
      value: function onClick(evt) {
        evt.stopImmediatePropagation();
        if (this.disabled) {
          return;
        }
        evt.currentTarget.focus();
        if (!this.multiple && this.shadowRoot.contains(evt.currentTarget) && this.checked) {
          return;
        }
        if (!this.multiple) {
          this.handleRadioSelection();
        } else {
          this.handleCheckSelection();
        }
        this._change.emit({
          checked: this.checked,
          value: this.value
        });
      }
    }, {
      kind: "method",
      key: "renderSelectable",
      value: function renderSelectable() {
        if (this.multiple) {
          return html`<kat-checkbox tabindex="-1" part="selectable" ?checked="${this.checked}" ?disabled="${this.disabled}"></kat-checkbox>`;
        }
        return html` <kat-radiobutton tabindex="-1" part="selectable" ?checked="${this.checked}" ?disabled="${this.disabled}"></kat-radiobutton> `;
      }
    }, {
      kind: "method",
      key: "renderImage",
      value: function renderImage() {
        if (checkSlots(this).image) {
          return nothing;
        }
        return html` <img src="${this.imageSrc}" alt="${this.imageAlt}"> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const hasSlotted = checkSlots(this);
        return html` <div tabindex="${this.disabled ? '-1' : '0'}" class="wrapper" .value="${this.value}" @click="${this.onClick}" @change="${this.onClick}" @keydown="${this.onKeyDown}" role="${this.multiple ? 'checkbox' : 'radio'}" aria-checked="${!!this.checked}" aria-disabled="${!!this.disabled}"> ${!hasSlotted.image && !this.imageSrc ? nothing : html` <div class="left"> <div class="image"> <slot name="image">${this.renderImage()}</slot> </div> </div> `} <div class="right"> <div class="header"> <div class="title"> <slot>${hasSlotted.default ? nothing : this.header}</slot> </div> ${this.renderSelectable()} </div> <div class="subtitle"> <slot name="subheader">${hasSlotted.subheader ? nothing : this.subheader}</slot> </div> <div class="body"> <slot name="body">${hasSlotted.body ? nothing : this.body}</slot> </div> <div class="footer"> <slot name="footer">${hasSlotted.footer ? nothing : this.footer}</slot> </div> </div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=selection-card.js.map