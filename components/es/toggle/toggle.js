import _decorate from "@babel/runtime/helpers/esm/decorate";
import { classMap } from 'lit-html/directives/class-map.js';
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { ifNotNull } from '../utils/directives';
import { KatLitElement, Keys, register, nextUniqueId, event } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./toggle.lit.css.js";
export let KatToggle = _decorate([register('kat-toggle')], function (_initialize, _KatLitElement) {
  class KatToggle extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatToggle,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "name",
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
      decorators: [property({
        attribute: 'text-checked'
      })],
      key: "textChecked",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'text-unchecked'
      })],
      key: "textUnchecked",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'unique-id'
      })],
      key: "uniqueId",
      value() {
        return nextUniqueId();
      }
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
      key: "_handleToggle",
      value: function _handleToggle(e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (this.disabled) {
          return;
        }
        this.toggle();
      }
    }, {
      kind: "method",
      key: "_handleKeyDown",
      value: function _handleKeyDown(e) {
        if (e.keyCode === Keys.Enter || e.keyCode === Keys.Space) {
          this._handleToggle(e);
        }
      }
    }, {
      kind: "method",
      key: "toggle",
      value: async function toggle(toState) {
        const newVal = toState !== undefined ? !!toState : !this.checked;
        this.checked = newVal;
        await this.updateComplete;
        this._change.emit({
          checked: this.checked
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const result = checkSlots(this);
        const hasText = result.default || this.textChecked || this.textUnchecked || result.checked || result.unchecked;
        const value = this.value ? this.value : 'on';
        return html` <input class="input" type="checkbox" id="${this.uniqueId}" ?checked="${this.checked}" ?disabled="${this.disabled}" aria-checked="${this.checked ? 'true' : 'false'}" aria-label="${this.checked ? this.textChecked : this.textUnchecked}" value="${value}" part="toggle-input" @keydown="${this._handleKeyDown}" name="${ifNotNull(this.name)}"> <label for="${this.uniqueId}"> <div part="toggle-action" class="action" @click="${this._handleToggle}"> <div part="toggle-wrapper" class="${classMap({
          indicator__wrapper: true,
          'has-text': hasText
        })}"> <div class="indicator" part="toggle-indicator"></div> <div class="text__wrapper"> <slot></slot> <span class="text--unchecked"> <slot name="unchecked">${this.textUnchecked || nothing}</slot> </span> <span class="text--checked"> <slot name="checked">${this.textChecked || nothing}</slot> </span> </div> </div> </div> </label> `;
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
    }]
  };
}, KatLitElement);
//# sourceMappingURL=toggle.js.map