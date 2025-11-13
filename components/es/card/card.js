import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import cardStyles from "./card.lit.css.js";
export let KatCard = _decorate([register('kat-card')], function (_initialize, _KatLitElement) {
  class KatCard extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatCard,
    d: [{
      kind: "field",
      decorators: [property({
        reflect: false
      })],
      key: "title",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'no-body-padding',
        type: Boolean
      })],
      key: "noBodyPadding",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return null;
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, cardStyles];
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.observeChildren(() => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const result = checkSlots(this);
        const hasHeader = this.title || result.title || result.action;
        const hasFooter = result.footer;
        return html` ${!hasHeader ? nothing : html` <div class="header"> <div class="title"> <slot name="title">${this.title || nothing}</slot> </div> <div class="action"><slot name="action"></slot></div> </div> `} <div class="subtitle"><slot name="subtitle"></slot></div> <div class="body"> <slot></slot> </div> ${!hasFooter ? nothing : html`<div class="footer"> <slot name="footer"></slot> </div>`} `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=card.js.map