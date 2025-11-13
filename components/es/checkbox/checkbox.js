import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { classMap } from 'lit-html/directives/class-map.js';
import { nothing } from 'lit-html';
import { ifNotNull } from '../utils/directives';
import { KatLitElement, Keys, register, nextUniqueId, event } from '../shared/base';
import { formInputMap } from '../utils/form-input-map';
import { checkSlots, cleanDefaultSlot } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./checkbox.lit.css.js";
export let KatCheckbox = _decorate([register('kat-checkbox')], function (_initialize, _KatLitElement) {
  class KatCheckbox extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      cleanDefaultSlot(this);
      this._uniqueLabelId = nextUniqueId();
      this._uniqueConstraintLabelId = nextUniqueId();
    }
  }
  return {
    F: KatCheckbox,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        reflect: false
      })],
      key: "value",
      value() {
        return 'on';
      }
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
      key: "checked",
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
      key: "indeterminate",
      value() {
        return false;
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'input',
        name: component => component.name,
        isNeeded: component => component.isFormInputNeeded(),
        setup: (component, input) => component.setupFormInput(input)
      }])],
      key: "updated",
      value: function updated(changedProperties) {
        _get(_getPrototypeOf(KatCheckbox.prototype), "updated", this).call(this, changedProperties);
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
        input.setAttribute('type', 'checkbox');
        input.value = this.value;
        this.checked && input.setAttribute('checked', 'true');
        input.indeterminate = this.indeterminate;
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
        const checked = !this.checked;
        this.checked = checked;
        this._change.emit({
          checked
        });
      }
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        const checkbox = this.shadowRoot.querySelector('.checkbox');
        checkbox?.focus();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        let ariaLabel = undefined;
        let ariaLabelledBy = undefined;
        if (this.katAriaLabel) {
          ariaLabel = this.katAriaLabel;
        } else if (this.katAriaLabelledby) {
          ariaLabelledBy = this.katAriaLabelledby;
        } else if (this.label) {
          ariaLabelledBy = this._uniqueLabelId;
        }
        let ariaChecked;
        if (this.indeterminate) {
          ariaChecked = 'mixed';
        } else {
          ariaChecked = this.checked ? 'true' : 'false';
        }
        const label = this.label ? html`<kat-label id="${this._uniqueLabelId}" part="checkbox-label" class="kat-checkbox-label-text" aria-hidden="true" text="${this.label}"></kat-label>` : nothing;
        const constraintLabel = this.constraintLabel ? html`<kat-label id="${this._uniqueConstraintLabelId}" part="checkbox-constraint-label" class="kat-checkbox-constraint-text" variant="constraint" aria-hidden="true" text="${this.constraintLabel}"></kat-label>` : nothing;
        const tabindex = this.disabled ? null : '0';
        const classes = {
          checkbox: true,
          checked: this.checked,
          disabled: this.disabled,
          indeterminate: this.indeterminate
        };
        const slots = checkSlots(this);
        const text = !this.label && !this.constraintLabel && !slots.default ? nothing : html`<div class="text-container" @click="${this.onClick}"> <slot>${label}${constraintLabel}</slot> </div>`;
        return html`<div @click="${this.onClick}" @keydown="${this.onKeyDown}" part="checkbox-check" class="${classMap(classes)}" tabindex="${tabindex}" role="checkbox" aria-checked="${ifNotNull(ariaChecked)}" aria-disabled="${this.disabled ? 'true' : 'false'}" aria-label="${ifNotNull(ariaLabel)}" aria-labelledby="${ifNotNull(ariaLabelledBy)}" aria-describedby="${ifNotNull(this.constraintLabel ? this._uniqueConstraintLabelId : undefined)}"> ${this.checked || this.indeterminate ? html`<svg class="checkbox__icon" focusable="false" viewBox="0 0 10 9" xmlns="http://www.w3.org/2000/svg"> <path d="${this.checked ? 'M4 9L0 5.24l1.47-1.38L3.79 6l4.53-6L10 1.19z' : 'M0 3h10v2.5H0z'}"/> </svg>` : nothing} </div> ${text}`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=checkbox.js.map