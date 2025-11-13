import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing, render } from 'lit-html';
import { spreadProps } from '@open-wc/lit-helpers';
import { html, property } from 'lit-element';
import { ifNotNull } from '../utils/directives';
import { cleanDefaultSlot } from '../shared/slot-utils';
import { createElement } from '../shared/utils';
import { KatLitElement, register, nextUniqueId, event } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./radiobutton-group.lit.css.js";
export let KatRadiobuttonGroup = _decorate([register('kat-radiobutton-group')], function (_initialize, _KatLitElement) {
  class KatRadiobuttonGroup extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._lastFocusedRadio = null;
      this._lastBlurredRadio = null;
      this.handleRadioFocus = this.handleRadioFocus.bind(this);
      this.handleRadioBlur = this.handleRadioBlur.bind(this);
      this.handleRadioChange = this.handleRadioChange.bind(this);
      cleanDefaultSlot(this);
    }
  }
  return {
    F: KatRadiobuttonGroup,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Array
      })],
      key: "options",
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
      kind: "field",
      decorators: [property({
        attribute: 'error-label'
      })],
      key: "errorLabel",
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
      key: "_groupLabelId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      key: "_groupConstraintLabelId",
      value() {
        return nextUniqueId();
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
        if (changedProps.has('options') || changedProps.has('value') || changedProps.has('disabled') || changedProps.has('name')) {
          if (!this.options || this.options.length === 0) return;
          let slot = this.getElementsByClassName('kat-options')[0];
          if (!slot) {
            slot = createElement('div', {
              class: 'kat-options kat-spacing-group'
            });
            this.appendChild(slot);
          }
          const radioButtons = this.options.map(option => {
            const {
              name,
              disabled = false,
              ...otherProps
            } = option;
            return html` <kat-radiobutton .name="${this.name}" ?checked="${option.value === this.value}" ?disabled="${this.disabled || disabled}" @focus="${this.handleRadioFocus}" @blur="${this.handleRadioBlur}" @change="${this.handleRadioChange}" ...="${spreadProps(otherProps)}"></kat-radiobutton> `;
          });
          render(html`${radioButtons}`, slot);
        }
      }
    }, {
      kind: "method",
      key: "handleRadioChange",
      value: function handleRadioChange(e) {
        const radio = e.target;
        this.value = radio.value;
        this._change.emit({
          value: this.value
        });
      }
    }, {
      kind: "method",
      key: "handleRadioFocus",
      value: function handleRadioFocus(e) {
        e.stopPropagation();
        this._lastFocusedRadio = e.target;
        if (this._lastBlurredRadio === null) {
          this._focus.emit();
        }
      }
    }, {
      kind: "method",
      key: "handleRadioBlur",
      value: function handleRadioBlur(e) {
        e.stopPropagation();
        this._lastBlurredRadio = e.target;
        this._lastFocusedRadio = null;
        setTimeout(() => {
          if (this._lastFocusedRadio === null) {
            this._blur.emit();
          }
          this._lastBlurredRadio = null;
        }, 0);
      }
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        const first = this.getElementsByTagName('kat-radiobutton')[0];
        if (first) {
          first.focus();
        }
      }
    }, {
      kind: "method",
      key: "blur",
      value: function blur() {
        Array.from(this.getElementsByTagName('kat-radiobutton')).forEach(button => {
          button.blur();
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const error = this.errorLabel ? html` <kat-statusindicator label="${this.errorLabel}" variant="error" class="label error"></kat-statusindicator> ` : nothing;
        const constraintLabel = this.constraintLabel ? html` <div class="label constraint" id="${this._groupConstraintLabelId}"> ${this.constraintLabel} </div> ` : nothing;
        return html` <div class="labels"> <div class="label default"> <slot name="label" id="${this._groupLabelId}">${this.label || nothing}</slot> </div> ${constraintLabel} ${error} </div> <div class="items"> <slot role="radiogroup" aria-disabled="${ifNotNull(this.disabled ? 'true' : undefined)}" aria-labelledby="${this._groupLabelId}" aria-describedby="${ifNotNull(this.constraintLabel ? this._groupConstraintLabelId : undefined)}"> </slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=radiobutton-group.js.map