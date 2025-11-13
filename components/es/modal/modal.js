import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, Keys, register, event } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./modal.lit.css.js";
import getString from './strings';
export let KatModal = _decorate([register('kat-modal')], function (_initialize, _KatLitElement) {
  class KatModal extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._clickStartedOnModal = false;
    }
  }
  return {
    F: KatModal,
    d: [{
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "visible",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "title",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'no-close-icon',
        type: Boolean
      })],
      key: "noCloseIcon",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'scroll-all',
        type: Boolean
      })],
      key: "scrollAll",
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
      decorators: [event('open', {
        cancelable: true
      })],
      key: "_open",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('close', {
        cancelable: true
      })],
      key: "_close",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_clickStartedOnModal",
      value: void 0
    }, {
      kind: "field",
      key: "_dialogTarget",
      value: void 0
    }, {
      kind: "method",
      key: "_handleKeyPressEvent",
      value: function _handleKeyPressEvent(event) {
        if (!!this.visible && event.keyCode === Keys.Escape && !this.persistent) {
          this.close();
        }
      }
    }, {
      kind: "method",
      key: "_handleMouseDown",
      value: function _handleMouseDown(event) {
        this._clickStartedOnModal = event.composedPath().includes(this._dialogTarget);
      }
    }, {
      kind: "method",
      key: "_handleMouseUp",
      value: function _handleMouseUp(event) {
        if (!this._clickStartedOnModal && !event.composedPath().includes(this._dialogTarget) && !this.persistent) {
          this.close();
        }
        this._clickStartedOnModal = false;
      }
    }, {
      kind: "method",
      key: "close",
      value: async function close() {
        const canceled = !this._close.emit({
          visible: false
        });
        if (canceled) {
          return;
        }
        this.visible = false;
        await this.updateComplete;
      }
    }, {
      kind: "method",
      key: "open",
      value: async function open() {
        const canceled = !this._open.emit({
          visible: true
        });
        if (canceled) {
          return;
        }
        this.visible = true;
        await this.updateComplete;
      }
    }, {
      kind: "method",
      key: "_childrenChanged",
      value: function _childrenChanged() {
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.setAttribute('role', 'dialog');
        this.setAttribute('aria-modal', 'true');
        this._dialogTarget = this.shadowRoot.querySelector('.dialog');
        document.addEventListener('keydown', e => this._handleKeyPressEvent(e), {
          capture: true,
          passive: true
        });
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatModal.prototype), "disconnectedCallback", this).call(this);
        document.removeEventListener('keydown', this._handleKeyPressEvent, true);
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changed) {
        if (changed.has('visible')) {
          document.body.classList.toggle('kat-no-scroll', !!this.visible);
        }
        if (changed.has('title') || checkSlots(this)?.title) {
          this.setAttribute('aria-labelledby', 'title');
          this.removeAttribute('aria-label');
        } else {
          this.removeAttribute('aria-labelledby');
          this.setAttribute('aria-label', getString('kat-modal-dialog-label'));
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const result = checkSlots(this);
        const header = this.title || result.title || !this.noCloseIcon;
        return html` <div class="container" @mousedown="${this._handleMouseDown}" @mouseup="${this._handleMouseUp}"> <div class="dialog"> ${header ? html` <div class="header" part="modal-header"> <div class="title" id="title"> <slot name="title" @slotchange="${this._childrenChanged}">${this.title ? html` <span class="title__inner">${this.title}</span> ` : nothing}</slot> </div> ${this.noCloseIcon || this.persistent ? nothing : html` <button class="close" type="button" @click="${this.close}" part="modal-close-button" aria-label="${getString('kat-modal-close')}"> <kat-icon class="close__icon" part="modal-close-icon" name="exit"></kat-icon> </button> `} </div> ` : nothing} <div class="body"> <slot></slot> </div> <div class="footer"> <slot name="footer"></slot> </div> </div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=modal.js.map