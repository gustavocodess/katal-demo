import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { classMap } from 'lit-html/directives/class-map';
import { ifDefined } from 'lit-html/directives/if-defined';
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import { getElementByIdThroughShadow } from '../shared/utils';
import { checkSlots, getSlotValues, cleanDefaultSlot } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./label.lit.css.js";
export let KatLabel = _decorate([register('kat-label')], function (_initialize, _KatLitElement) {
  class KatLabel extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [['click', () => {
        if (!this.for) return;
        const ele = getElementByIdThroughShadow(this, this.for);
        if (ele?.focus) {
          ele.focus();
        }
      }]];
      cleanDefaultSlot(this);
      this._slotChanged = false;
      this.observeChildren(() => {
        this._slotChanged = true;
        this.requestUpdate();
      });
    }
  }
  return {
    F: KatLabel,
    d: [{
      kind: "field",
      decorators: [property({
        attribute: 'unique-id'
      })],
      key: "uniqueId",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "emphasis",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "text",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'default';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "state",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "for",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-text',
        reflect: false
      })],
      key: "tooltipText",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-position',
        reflect: false
      })],
      key: "tooltipPosition",
      value() {
        return 'top';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-trigger-icon',
        reflect: false
      })],
      key: "tooltipTriggerIcon",
      value() {
        return 'help_outline';
      }
    }, {
      kind: "field",
      key: "_slotChanged",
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
        if (changedProperties.has('text') || changedProperties.has('emphasis') || changedProperties.has('for') || changedProperties.has('uniqueId') || this._slotChanged) {
          this._slotChanged = false;
          let slot = this.querySelector("span[slot='private-light-dom']");
          if (!slot) {
            slot = document.createElement('span');
            slot.setAttribute('slot', 'private-light-dom');
            this.appendChild(slot);
          }
          let label = slot.getElementsByTagName('label')[0];
          if (!label) {
            label = document.createElement('label');
            slot.appendChild(label);
          }
          const slots = getSlotValues(this, ['default']);
          if (slots.default) {
            const slot = slots.default;
            label.innerHTML = slot.nodeType === slot.TEXT_NODE ? slot.textContent : slot.innerHTML;
          } else {
            label.innerHTML = this._shadow('label slot')?.innerHTML ?? `${this.emphasis || ''} ${this.text || ''}`;
          }
          if (this.uniqueId) {
            label.setAttribute('id', this.uniqueId);
          }
          if (this.for) {
            label.setAttribute('for', this.for);
          }
          const ele = getElementByIdThroughShadow(this, this.for);
          if (ele && 'katAriaLabel' in ele) {
            ele.katAriaLabel = this.text ? this.text : label.innerText;
          }
        }
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatLabel.prototype), "firstUpdated", this).call(this);
        const result = checkSlots(this);
        if (result.default || result.emphasis) {
          this._slotChanged = true;
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const result = checkSlots(this);
        const emphasis = !isEmpty(this.emphasis) ? html`<b part="label-emphasis">${this.emphasis}</b>` : nothing;
        const text = !isEmpty(this.text) ? html`<span part="label-text">${this.text}</span>` : nothing;
        const classes = {
          hide: !result.default && text === nothing && emphasis === nothing
        };
        const tooltip = this.tooltipText ? html` <kat-popover trigger-type="hover" variant="tooltip" position="${this.tooltipPosition}"> <kat-icon slot="trigger" name="${this.tooltipTriggerIcon}" size="tiny"></kat-icon> ${this.tooltipText} </kat-popover> ` : nothing;
        return html` <label class="${classMap(classes)}" for="${ifDefined(this.for)}"> <slot>${emphasis} ${text}</slot>${tooltip} <span class="private"> <slot name="private-light-dom"></slot></span> </label> `;
      }
    }]
  };
}, KatLitElement);
function isEmpty(value) {
  return value == null || value === '';
}
//# sourceMappingURL=label.js.map