import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property, state } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, Keys, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { _Emitter, truncateString } from '../shared/utils';
import _styles from "./toast.lit.css.js";
const TOAST_DEFAULT_LIFESPAN = 5000;
const TOAST_CHARACTER_LIMIT = 110;
export let KatToast = _decorate([register('kat-toast')], function (_initialize, _KatLitElement) {
  class KatToast extends _KatLitElement {
    constructor(toastData) {
      super();
      _initialize(this);
      if (toastData) {
        const {
          description,
          id,
          persistent,
          variant,
          actionText,
          ctaClicked,
          toastClosed,
          toastOpened
        } = toastData;
        this._toastData = toastData;
        this.id = id;
        this.variant = variant ?? this.variant;
        this.description = description;
        this.persistent = persistent || false;
        this.actionText = actionText;
        this.ctaClicked = ctaClicked;
        this.toastClosed = toastClosed;
        this.toastOpened = toastOpened;
      }
    }
  }
  return {
    F: KatToast,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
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
      key: "removed",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'action-text'
      })],
      key: "actionText",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "id",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "persistent",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Object
      })],
      key: "_toastGroup",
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
      decorators: [property({
        type: Function,
        attribute: false
      })],
      key: "ctaClicked",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Function,
        attribute: false
      })],
      key: "toastClosed",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Function,
        attribute: false
      })],
      key: "toastOpened",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "_toastData",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "_formattedDescription",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "lifespan",
      value() {
        return TOAST_DEFAULT_LIFESPAN;
      }
    }, {
      kind: "field",
      key: "_dismissEmitter",
      value() {
        return new _Emitter();
      }
    }, {
      kind: "method",
      key: "_dismissToast",
      value: function _dismissToast() {
        this._dismissEmitter.emit({
          toast: this
        });
      }
    }, {
      kind: "method",
      key: "_emitToastClosedEvent",
      value: function _emitToastClosedEvent() {
        if (this.toastClosed) {
          this.toastClosed(this._toastData);
        }
        if (this._toastGroup) {
          this._toastGroup._hide(this);
          this._toastGroup._toastClosedEventEmitter.emit({
            toast: this._toastData
          });
        }
      }
    }, {
      kind: "method",
      key: "_actionOnKey",
      value: function _actionOnKey(e) {
        if (Keys.Confirm.includes(e.keyCode)) {
          this._actionClicked();
        }
      }
    }, {
      kind: "method",
      key: "_open",
      value: function _open() {
        if (this.toastOpened) {
          this.toastOpened(this._toastData);
        }
        if (this._toastGroup) {
          this._toastGroup._toastOpenedEventEmitter.emit({
            toast: this._toastData
          });
        }
        const allPromises = [];
        let expiryTimer;
        let dismissButtonListener;
        let expiryTimerPromise;
        if (!this.persistent) {
          expiryTimerPromise = new Promise(resolve => {
            expiryTimer = setTimeout(() => {
              resolve('expired');
            }, this.lifespan);
          });
          allPromises.push(expiryTimerPromise);
        }
        const buttonClickPromise = new Promise(resolve => {
          dismissButtonListener = () => {
            clearTimeout(expiryTimer);
            resolve('closed');
          };
          this._dismissEmitter.addListener(dismissButtonListener);
        });
        allPromises.push(buttonClickPromise);
        return Promise.race(allPromises).then(dismissalType => {
          this._emitToastClosedEvent();
          return {
            dismissalType,
            toast: this
          };
        }).finally(() => {
          if (expiryTimer) {
            clearTimeout(expiryTimer);
          }
          this._dismissEmitter.removeListener(dismissButtonListener);
        });
      }
    }, {
      kind: "method",
      key: "_actionClicked",
      value: function _actionClicked() {
        if (this.ctaClicked) {
          this.ctaClicked(this._toastData);
        }
        if (this._toastGroup) {
          this._toastGroup._ctaClickedEventEmitter.emit({
            toast: this._toastData
          });
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <kat-alert role="alert" variant="${this.variant}" description="${this._formattedDescription}" @dismiss="${this._dismissToast}">${this.actionText && html`<kat-link tabindex="0" slot="cta" role="action" part="toast-cta-button" @keydown="${this._actionOnKey}" @click="${this._actionClicked}">${this.actionText}</kat-link>`}</kat-alert> ${!this.persistent ? html`<div class="expiring-timer-bar"></div>` : nothing} `;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProps) {
        if (changedProps.has('description')) {
          this._formattedDescription = truncateString(this.description, TOAST_CHARACTER_LIMIT, true);
        }
        if (changedProps.has('lifespan')) {
          this.style.setProperty('--toast-lifespan', Number(this.lifespan) + 'ms');
        }
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=toast.js.map