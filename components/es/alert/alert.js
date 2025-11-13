import _decorate from "@babel/runtime/helpers/esm/decorate";
import { classMap } from 'lit-html/directives/class-map';
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, register, event, Keys } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./alert.lit.css.js";
import getString from './strings';
const VARIANT_TO_ICON_NAME = {
  success: 'success',
  danger: 'danger',
  warning: 'warning',
  info: 'info-circle'
};
export let KatAlert = _decorate([register('kat-alert')], function (_initialize, _KatLitElement) {
  class KatAlert extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatAlert,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "header",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "description",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "dismissed",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "persistent",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'info';
      }
    }, {
      kind: "field",
      decorators: [event('dismiss')],
      key: "_dismiss",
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
      key: "_dismissAlert",
      value: function _dismissAlert() {
        this.dismissed = true;
        this._dismiss.emit({
          dismissed: this.dismissed
        });
      }
    }, {
      kind: "method",
      key: "_closeOnKey",
      value: function _closeOnKey(e) {
        if (Keys.Confirm.includes(e.keyCode)) {
          this._dismissAlert();
        }
      }
    }, {
      kind: "method",
      key: "_getIconSize",
      value: function _getIconSize() {
        const slots = checkSlots(this);
        const hasDescription = slots.default || this.description;
        const hasHeader = slots.header || this.header;
        return hasDescription && hasHeader ? 'large' : 'small';
      }
    }, {
      kind: "method",
      key: "_childrenChanged",
      value: function _childrenChanged() {
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const size = this._getIconSize();
        const slots = checkSlots(this);
        const headerClasses = {
          empty: !(this.header || slots.header),
          header: true
        };
        const descriptionClasses = {
          empty: !(this.description || slots.default),
          description: true
        };
        const ctaClasses = {
          empty: !slots.cta,
          cta: true
        };
        this.setAttribute('size', size);
        return html` <kat-icon class="icon" name="${VARIANT_TO_ICON_NAME[this.variant || 'info']}" size="${size}"></kat-icon> <div class="body" part="alert-body"> <div class="content"> <div class="${classMap(headerClasses)}"> <slot name="header" @slotchange="${this._childrenChanged}"> ${this.header} </slot> </div> <div class="${classMap(descriptionClasses)}"> <slot @slotchange="${this._childrenChanged}">${this.description}</slot> </div> </div> <div class="${classMap(ctaClasses)}"> <slot name="cta" @slotchange="${this._childrenChanged}"></slot> </div> </div> ${this.persistent ? nothing : html` <kat-icon role="button" tabindex="0" class="dismiss" name="exit" size="small" aria-label="${getString('kat-alert-dismiss')}" part="alert-dismiss-button" @click="${this._dismissAlert}" @keydown="${this._closeOnKey}"></kat-icon> `} `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=alert.js.map