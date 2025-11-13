import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property, state } from 'lit-element';
import { repeat } from 'lit-html/directives/repeat';
import { event, KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { KatToast } from './toast';
import _styles from "./toast-group.lit.css.js";
import { ToastManager } from './toast-manager';
const MAX_NUMBER_OF_TOASTS = 5;
export let KatToastGroup = _decorate([register('kat-toast-group')], function (_initialize, _KatLitElement) {
  class KatToastGroup extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatToastGroup,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "toasts",
      value() {
        return [];
      }
    }, {
      kind: "field",
      decorators: [event('ctaClicked', {
        bubbles: true,
        composed: true
      })],
      key: "_ctaClickedEventEmitter",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('toastClosed', {
        bubbles: true,
        composed: true
      })],
      key: "_toastClosedEventEmitter",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('toastOpened', {
        bubbles: true,
        composed: true
      })],
      key: "_toastOpenedEventEmitter",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "toastManager",
      value() {
        return new ToastManager();
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "openedToasts",
      value() {
        return [];
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "closingToasts",
      value() {
        return {};
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "toastsWereAdded",
      value: void 0
    }, {
      kind: "method",
      key: "openToast",
      value: function openToast(toast) {
        const newToast = new KatToast(toast);
        newToast._toastGroup = this;
        this.toastManager.addToast(newToast);
        newToast.classList.add('new-toast');
        newToast.addEventListener('animationend', e => {
          if (e.animationName === 'fadeIn') {
            newToast.classList.remove('new-toast');
          }
        }, {
          once: true
        });
        this.openedToasts = this.toastManager.getToasts();
        this._open(newToast);
        return newToast;
      }
    }, {
      kind: "method",
      key: "closeToast",
      value: function closeToast(toast) {
        let t;
        if (toast instanceof KatToast) {
          t = toast;
        } else {
          t = this.toastManager.getToast(toast);
        }
        if (t) {
          t._dismissToast();
        }
      }
    }, {
      kind: "method",
      key: "_hide",
      value: function _hide(t) {
        const toast = this.toastManager.getToast(t.id);
        if (!toast) {
          return;
        }
        this._measureOutgoingToast(toast.id);
        toast.style.top = toast.parentElement?.offsetTop + 'px';
        toast.style.left = toast.parentElement?.offsetLeft + 'px';
        toast.classList.add('closing');
        this.closingToasts[toast.id] = toast;
        this.toastManager.removeToast(toast.id).then(id => {
          delete this.closingToasts[id];
          this.openedToasts = this.toastManager.getToasts();
        });
        this.openedToasts = this.toastManager.getToasts();
      }
    }, {
      kind: "method",
      key: "_measureOutgoingToast",
      value: function _measureOutgoingToast(id) {
        const outgoing = this.shadowRoot.querySelector(`kat-toast[id="${id}"]`);
        if (outgoing) {
          this.style.setProperty('--outgoing-toast-height', `${outgoing.clientHeight}px`);
        }
      }
    }, {
      kind: "method",
      key: "_open",
      value: async function _open(toast) {
        if (toast) {
          const {
            dismissalType
          } = await toast._open();
          toast.classList.remove('opened');
          if (dismissalType === 'expired') {
            this._hide(toast);
          }
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const closingToasts = repeat(Object.values(this.closingToasts), toast => toast.id, toast => html` ${toast} `);
        const toasts = repeat(this.openedToasts, toast => toast.id, toast => {
          if (toast instanceof KatToast) {
            return html`<div class="expanding-spacer" id="${'expanding-spacer-' + toast.id}"> ${toast} </div>`;
          }
          return html`${toast}`;
        });
        return html` <div class="toast-group"> ${toasts} <div class="exiting-animation-space">${closingToasts}</div> </div> `;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProps) {
        if (changedProps.has('openedToasts')) {
          const oldToasts = changedProps.get('openedToasts') || [];
          const newToasts = this.openedToasts || [];
          if (oldToasts.length > newToasts.length) {
            this.toastsWereAdded = false;
          } else {
            this.toastsWereAdded = true;
            this.openedToasts.forEach(toast => {
              requestAnimationFrame(() => {
                const expandingDiv = this.shadowRoot.querySelector(`#${'expanding-spacer-' + toast.id}`);
                if (expandingDiv) {
                  expandingDiv.style.setProperty('--incoming-toast-height', `${toast.clientHeight}px`);
                }
              });
            });
          }
          if (this.openedToasts.length > MAX_NUMBER_OF_TOASTS) {
            for (let i = MAX_NUMBER_OF_TOASTS; i < this.openedToasts.length; i++) {
              this.closeToast(this.openedToasts[i]);
            }
          }
        }
        if (changedProps.has('toasts')) {
          this.toasts.filter(t => !this.toastManager.hasToast(t.id)).forEach(t => this.openToast(t));
        }
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=toast-group.js.map