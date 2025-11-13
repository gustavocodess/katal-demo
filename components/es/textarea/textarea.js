import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { ifNotNull } from '../utils/directives';
import { formInputMap } from '../utils/form-input-map';
import { register, nextUniqueId, KatLitElement } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import formItemStyles from "../shared/base/form-item.base.lit.css.js";
import _styles from "./textarea.lit.css.js";
export let KatTextarea = _decorate([register('kat-textarea')], function (_initialize, _KatLitElement) {
  class KatTextarea extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatTextarea,
    d: [{
      kind: "field",
      key: "_textarea",
      value: void 0
    }, {
      kind: "field",
      key: "_value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'unique-id'
      })],
      key: "uniqueId",
      value() {
        return this.uniqueId ? this.uniqueId : nextUniqueId();
      }
    }, {
      kind: "get",
      decorators: [property({
        reflect: false
      })],
      key: "value",
      value: function value() {
        if (this._textarea) {
          return this._textarea.value;
        }
        return this._value;
      }
    }, {
      kind: "set",
      key: "value",
      value: function value(val) {
        const oldVal = this.value;
        this._value = val;
        if (this._textarea) {
          this._textarea.value = val;
        }
        this.requestUpdate('value', oldVal);
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "placeholder",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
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
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
      value: void 0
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
        attribute: 'kat-spellcheck',
        type: Boolean
      })],
      key: "katSpellcheck",
      value() {
        return false;
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, formItemStyles, _styles];
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatTextarea.prototype), "firstUpdated", this).call(this);
        this._textarea = this._shadow('textarea');
      }
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'textarea',
        name: component => component.name,
        isNeeded: component => component.isFormInputNeeded(),
        setup: (component, input) => component.setupFormInput(input)
      }])],
      key: "updated",
      value: function updated(changedProps) {
        _get(_getPrototypeOf(KatTextarea.prototype), "updated", this).call(this, changedProps);
      }
    }, {
      kind: "method",
      key: "isFormInputNeeded",
      value: function isFormInputNeeded() {
        return !(this.disabled || !this.name);
      }
    }, {
      kind: "method",
      key: "setupFormInput",
      value: function setupFormInput(input) {
        input.value = this.value;
        this.required && input.setAttribute('required', 'required');
      }
    }, {
      kind: "method",
      key: "_handleChange",
      value: function _handleChange(e) {
        const event = new Event('change');
        this.dispatchEvent(event);
        const changes = new Map();
        changes.set('value', e.target.value);
        this.updated(changes);
      }
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        this._textarea.focus();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` ${this.label ? html` <kat-label class="kat-label form-label" part="textarea-label" for="${this.uniqueId}" text="${ifNotNull(this.label)}" .tooltipText="${ifNotNull(this.tooltipText)}" .tooltipPosition="${ifNotNull(this.tooltipPosition)}" .tooltipTriggerIcon="${ifNotNull(this.tooltipTriggerIcon)}"></kat-label> ` : nothing} <textarea id="${this.uniqueId}" part="textarea" aria-label="${ifNotNull(this.katAriaLabel)}" class="${ifNotNull(this.state)}" placeholder="${ifNotNull(this.placeholder)}" name="${ifNotNull(this.name)}" @change="${this._handleChange}" .value="${this.value || ''}" ?disabled="${this.disabled}" ?required="${this.required}" maxlength="${ifNotNull(this.maxLength)}" spellcheck="${this.katSpellcheck}"></textarea> <div class="metadata"> ${this.constraintLabel || this.constraintEmphasis ? html` <kat-label class="kat-label constraint-label" for="${this.uniqueId}" variant="constraint" state="default" emphasis="${ifNotNull(this.constraintEmphasis)}" text="${ifNotNull(this.constraintLabel)}"></kat-label> ` : nothing} ${this.stateLabel || this.stateEmphasis ? html` <kat-label class="kat-label state-label" for="${this.uniqueId}" variant="constraint" state="${ifNotNull(this.state)}" emphasis="${ifNotNull(this.stateEmphasis)}" text="${ifNotNull(this.stateLabel)}"></kat-label> ` : nothing} </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=textarea.js.map