import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import getString from './get-string';
export let KatTooltip = _decorate([register('kat-tooltip')], function (_initialize, _KatLitElement) {
  class KatTooltip extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatTooltip,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'trigger-text'
      })],
      key: "triggerText",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-trigger'
      })],
      key: "katAriaTrigger",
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
        attribute: 'trigger-icon'
      })],
      key: "triggerIcon",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "position",
      value() {
        return 'top';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'large';
      }
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        let trigger = null;
        const ariaDetails = this.katAriaLabel || this.label;
        if (!this.triggerIcon) {
          const ariaLabel = this.katAriaTrigger || this.triggerText;
          trigger = html`<kat-label role="note" aria-label="${ariaLabel ? `${ariaLabel}: ${ariaDetails}` : ariaDetails}" .text="${this.triggerText}" tabindex="0"></kat-label>`;
        } else {
          const ariaTrigger = this.katAriaTrigger ? this.katAriaTrigger : getString('katal-tooltip-trigger-fallback');
          const ariaLabel = getString('katal-tooltip-aria-label', {
            trigger: ariaTrigger,
            details: ariaDetails
          });
          trigger = html`<kat-icon role="note" name="${this.triggerIcon}" size="${this.size}" aria-label="${ariaLabel}" tabindex="0"></kat-icon>`;
        }
        return html`${trigger} <div class="kat-tooltip-arrow"></div> <div class="kat-tooltip-label">${this.label}</div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=tooltip.js.map