import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { KatLitElement, register, nextUniqueId, event } from '../shared/base';
import { createElement } from '../shared/utils';
import { cleanDefaultSlot } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./radiobutton.lit.css.js";
export let KatRadiobutton = _decorate([register('kat-radiobutton')], function (_initialize, _KatLitElement) {
  class KatRadiobutton extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      cleanDefaultSlot(this);
      this._uniqueId = this._thisUniqueId;
    }
  }
  return {
    F: KatRadiobutton,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'constraint-label'
      })],
      key: "constraintLabel",
      value: void 0
    }, {
      kind: "get",
      decorators: [property({
        type: Boolean
      })],
      key: "checked",
      value: function checked() {
        if (this._input) {
          return this._input.checked;
        }
        return this._checked;
      }
    }, {
      kind: "set",
      key: "checked",
      value: function checked(val) {
        val = !!val;
        const oldVal = this.checked;
        this._checked = val;
        if (this._input) {
          this._input.checked = val;
        }
        this.requestUpdate('checked', oldVal);
      }
    }, {
      kind: "get",
      decorators: [property({
        attribute: 'unique-id'
      })],
      key: "uniqueId",
      value: function uniqueId() {
        return this._uniqueId;
      }
    }, {
      kind: "set",
      key: "uniqueId",
      value: function uniqueId(val) {
        const oldVal = this.uniqueId;
        if (!val) {
          val = this._thisUniqueId;
        }
        this._uniqueId = val;
        this.requestUpdate('uniqueId', oldVal);
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-labelledby'
      })],
      key: "katAriaLabelledby",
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
      key: "_thisUniqueId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      key: "_constraintId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      key: "_checked",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('focus', true)],
      key: "_focus",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('blur', true)],
      key: "_blur",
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
      value: function updated(changedProps) {
        _get(_getPrototypeOf(KatRadiobutton.prototype), "updated", this).call(this, changedProps);
        this._input = this.querySelector('input[part="radiobutton-input"]');
        let iconSpan;
        if (!this._input) {
          this._input = createElement('input', {
            type: 'radio',
            part: 'radiobutton-input',
            class: 'kat-radio',
            slot: 'radio',
            role: 'radio'
          });
          this._input.addEventListener('focus', this.handleFocus.bind(this));
          this._input.addEventListener('blur', this.handleBlur.bind(this));
          this._input.addEventListener('change', this.handleChange.bind(this));
          iconSpan = createElement('span', {
            class: 'kat-radiobutton-icon',
            part: 'radiobutton-icon',
            slot: 'radio'
          });
          this.appendChild(this._input);
          this.appendChild(iconSpan);
          this._input.checked = this._checked;
        } else {
          iconSpan = this.querySelector('[slot="radio"].kat-radiobutton-icon');
          this._input.checked = this.checked;
        }
        if (this.checked) {
          iconSpan.setAttribute('checked', '');
        } else {
          iconSpan.removeAttribute('checked');
        }
        if (this.disabled) {
          iconSpan.setAttribute('disabled', '');
        } else {
          iconSpan.removeAttribute('disabled');
        }
        this._input.id = this._uniqueId;
        this._input.name = this.name;
        this._input.value = this.value;
        this._input.disabled = this.disabled;
        this._input.setAttribute('aria-label', this.katAriaLabel ? this.katAriaLabel : this.label);
        this._input.setAttribute('aria-describedby', this._constraintId);
        this._input.setAttribute('aria-labelledby', this.katAriaLabelledby);
      }
    }, {
      kind: "method",
      key: "handleClick",
      value: function handleClick(e) {
        if (!this.disabled && e.target !== this._input) {
          this.click();
          if (!this.contains(document.activeElement)) {
            this.focus();
          }
        }
      }
    }, {
      kind: "method",
      key: "handleFocus",
      value: function handleFocus(e) {
        e.stopPropagation();
        this._focus.emit();
      }
    }, {
      kind: "method",
      key: "handleBlur",
      value: function handleBlur(e) {
        e.stopPropagation();
        this._blur.emit();
      }
    }, {
      kind: "method",
      key: "handleChange",
      value: function handleChange(e) {
        e.stopPropagation();
        this._change.emit({
          checked: true,
          value: this.value
        });
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        if (!this.disabled && this._input) {
          this._input.focus();
        }
      }
    }, {
      kind: "method",
      key: "blur",
      value: function blur() {
        if (!this.disabled && this._input) {
          this._input.blur();
        }
      }
    }, {
      kind: "method",
      key: "click",
      value: function click() {
        if (!this.disabled && this._input) {
          this._input.click();
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="wrapper" @click="${this.handleClick}"> <div class="indicator"><slot name="radio"></slot></div> <div class="text"> <slot> <kat-label part="radiobutton-label" for="${this._uniqueId}" .text="${this.label}"></kat-label> <kat-label id="${this._constraintId}" part="radiobutton-constraint-label" for="${this._uniqueId}" variant="constraint" .text="${this.constraintLabel}"></kat-label> </slot> </div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=radiobutton.js.map