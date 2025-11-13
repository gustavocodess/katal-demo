import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { ifNotNull } from '../utils/directives';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { cleanDefaultSlot } from '../shared/slot-utils';
import buttonStyles from "./button.lit.css.js";
export let KatButton = _decorate([register('kat-button')], function (_initialize, _KatLitElement) {
  class KatButton extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      cleanDefaultSlot(this);
    }
  }
  return {
    F: KatButton,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'primary';
      }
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
      key: "loading",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'base';
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "autofocus",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "form",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "formAction",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "formEnctype",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "formMethod",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "formNoValidate",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "formTarget",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "type",
      value() {
        return 'button';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, buttonStyles];
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.addEventListener('click', e => {
          this._handleClick(e);
        }, true);
      }
    }, {
      kind: "method",
      key: "_handleClick",
      value: function _handleClick(e) {
        if (this.disabled || this.loading) {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        if (this.type === 'submit' || this.type === 'reset') {
          e.preventDefault();
          const hiddenButton = this.shadowRoot.querySelector('.button').cloneNode();
          hiddenButton.style.display = 'none';
          this.parentNode.insertBefore(hiddenButton, this);
          hiddenButton.click();
          this.parentNode.removeChild(hiddenButton);
        }
      }
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this.attachShadow({
          mode: 'open',
          delegatesFocus: true
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <button class="button" type="${ifNotNull(this.type)}" value="${ifNotNull(this.value)}" ?disabled="${this.disabled || this.loading}" ?autofocus="${this.autofocus}" formenctype="${ifNotNull(this.formEnctype)}" form="${ifNotNull(this.form)}" formaction="${ifNotNull(this.formAction)}" formmethod="${ifNotNull(this.formMethod)}" ?formnovalidate="${this.formNoValidate}" formtarget="${ifNotNull(this.formTarget)}" name="${ifNotNull(this.name)}" aria-label="${ifNotNull(this.katAriaLabel)}"> <div class="icon__container"> ${this.loading ? html`<kat-spinner class="spinner" size="small"></kat-spinner>` : nothing} <span class="icon"><slot name="icon"></slot></span> </div> <div class="content"> <slot> ${this.label ? html`<span>${this.label}</span>` : nothing} </slot> </div> <div tabindex="-1"></div> </button> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=button.js.map