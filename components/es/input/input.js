import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { ifNotNull } from '../utils/directives';
import { KatLitElement, register, nextUniqueId } from '../shared/base';
import { formInputMap } from '../utils/form-input-map';
import baseStyles from "../shared/base/base.lit.css.js";
import formItemStyles from "../shared/base/form-item.base.lit.css.js";
import _styles from "./input.lit.css.js";
export let KatInput = _decorate([register('kat-input')], function (_initialize, _KatLitElement) {
  class KatInput extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatInput,
    d: [{
      kind: "get",
      decorators: [property({
        reflect: false
      })],
      key: "value",
      value: function value() {
        if (this._input) {
          return this._input.value;
        }
        return this._value;
      }
    }, {
      kind: "set",
      key: "value",
      value: function value(val) {
        const oldVal = this.value;
        this._value = val;
        if (this._input) {
          this._input.value = val;
        }
        this.requestUpdate('value', oldVal);
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "type",
      value() {
        return 'text';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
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
      decorators: [property()],
      key: "placeholder",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'constraint-emphasis'
      })],
      key: "constraintEmphasis",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'constraint-label'
      })],
      key: "constraintLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'large';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "state",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'state-emphasis'
      })],
      key: "stateEmphasis",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'state-label'
      })],
      key: "stateLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "step",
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
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "pattern",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "readOnly",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "autofocus",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "required",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Number
      })],
      key: "maxLength",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Number
      })],
      key: "min",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Number
      })],
      key: "max",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "autocomplete",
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
        attribute: 'kat-spellcheck',
        type: Boolean
      })],
      key: "katSpellcheck",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-text'
      })],
      key: "tooltipText",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-position'
      })],
      key: "tooltipPosition",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-trigger-icon'
      })],
      key: "tooltipTriggerIcon",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-clear',
        type: Boolean
      })],
      key: "showClear",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'inputmode'
      })],
      key: "inputMode",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'enterkeyhint'
      })],
      key: "enterKeyHint",
      value() {
        return '';
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, formItemStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_value",
      value() {
        return '';
      }
    }, {
      kind: "field",
      key: "_input",
      value: void 0
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatInput.prototype), "firstUpdated", this).call(this);
        this._input = this._shadow('input');
      }
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'input',
        name: component => component.name,
        isNeeded: component => component.isFormInputNeeded(),
        setup: (component, input) => component.setupFormInput(input)
      }])],
      key: "updated",
      value: function updated(changedProps) {
        _get(_getPrototypeOf(KatInput.prototype), "updated", this).call(this, changedProps);
      }
    }, {
      kind: "method",
      key: "isFormInputNeeded",
      value: function isFormInputNeeded() {
        return !(this.disabled || !this.name);
      }
    }, {
      kind: "method",
      key: "isSpellCheckFalse",
      value: function isSpellCheckFalse() {
        return this.spellcheck === false || this.katSpellcheck === false;
      }
    }, {
      kind: "method",
      key: "setupFormInput",
      value: function setupFormInput(input) {
        input.value = this.value;
        input.setAttribute('type', this.type);
        if (this.isSpellCheckFalse()) {
          input.setAttribute('spellcheck', `false`);
        }
        this.readOnly && input.setAttribute('readonly', 'readonly');
        this.required && input.setAttribute('required', 'required');
        this.pattern && input.setAttribute('pattern', this.pattern);
      }
    }, {
      kind: "method",
      key: "_handleChange",
      value: function _handleChange(e) {
        const changes = new Map();
        changes.set('value', e.target.value);
        this.updated(changes);
        const event = new Event('change');
        this.dispatchEvent(event);
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "_handleBlur",
      value: function _handleBlur() {
        if (!this.classList.contains('touched')) {
          this.classList.add('touched');
        }
      }
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        this._input.focus();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const label = this.label ? html` <kat-label class="form-label" part="input-label" for="${this.uniqueId}" text="${this.label}" .tooltipText="${ifNotNull(this.tooltipText)}" .tooltipPosition="${ifNotNull(this.tooltipPosition)}" .tooltipTriggerIcon="${ifNotNull(this.tooltipTriggerIcon)}"></kat-label> ` : nothing;
        const constraintLabel = this.constraintLabel || this.constraintEmphasis ? html` <kat-label class="constraint-label" part="input-constraint-label" for="${this.uniqueId}" variant="constraint" emphasis="${ifNotNull(this.constraintEmphasis)}" text="${ifNotNull(this.constraintLabel)}"></kat-label> ` : nothing;
        const stateLabel = (this.stateLabel || this.stateEmphasis) && this.state ? html` <kat-label class="state-label" part="input-state-label" variant="constraint" text="${ifNotNull(this.stateLabel)}" emphasis="${ifNotNull(this.stateEmphasis)}" state="${ifNotNull(this.state)}"></kat-label> ` : nothing;
        return html` ${label} <span class="container"> <input id="${this.uniqueId}" class="${ifNotNull(this.state)}" part="input" type="${this.type}" placeholder="${ifNotNull(this.placeholder)}" name="${ifNotNull(this.name)}" step="${ifNotNull(this.step)}" maxlength="${ifNotNull(this.maxLength)}" pattern="${ifNotNull(this.pattern)}" min="${ifNotNull(this.min)}" max="${ifNotNull(this.max)}" autocomplete="${ifNotNull(this.autocomplete)}" aria-label="${ifNotNull(this.katAriaLabel)}" .value="${this.value || ''}" spellcheck="${this.katSpellcheck}" ?disabled="${this.disabled}" ?readonly="${this.readOnly}" ?autofocus="${this.autofocus}" ?required="${this.required}" @change="${this._handleChange}" @blur="${this._handleBlur}" @search="${this._handleSearch}" inputmode="${ifNotNull(this.inputMode)}" enterkeyhint="${ifNotNull(this.enterKeyHint)}"> ${this.showClear && this.value ? html` <button class="close-icon" part="input-clear" @click="${this._onClear}"> <kat-icon name="close" size="small"></kat-icon> </button> ` : nothing} <span class="ring"></span> </span> <div class="metadata">${constraintLabel} ${stateLabel}</div> `;
      }
    }, {
      kind: "method",
      key: "_handleSearch",
      value: function _handleSearch() {
        const event = new Event('search');
        this.dispatchEvent(event);
      }
    }, {
      kind: "method",
      key: "_onClear",
      value: function _onClear(e) {
        e.preventDefault();
        e.stopPropagation();
        this.value = '';
        this._handleChange({
          target: {
            value: ''
          }
        });
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=input.js.map