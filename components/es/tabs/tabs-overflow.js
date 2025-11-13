import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { property, query } from 'lit-element';
import { html } from 'lit-html';
import { KatLitMobileElement, register, nextUniqueId, event } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { ifNotNull } from '../utils/directives';
import _styles from "./tabs-overflow.lit.css.js";
import { TabStrings } from './strings';
export let KatTabOverflow = _decorate([register('kat-tab-overflow')], function (_initialize, _KatLitMobileElement) {
  class KatTabOverflow extends _KatLitMobileElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [{
        target: window,
        listeners: [['resize', this._positionOverflow.bind(this)]]
      }];
      this.expandedPropertyName = 'isOverflowVisible';
    }
  }
  return {
    F: KatTabOverflow,
    d: [{
      kind: "field",
      decorators: [property({
        attribute: 'tab-id'
      })],
      key: "tabId",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "status",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "selected",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: `${TabStrings.IsOverflowVisible}`,
        type: Boolean
      })],
      key: "isOverflowVisible",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: `${TabStrings.OverflowSelected}`,
        type: Number
      })],
      key: "overflowSelected",
      value() {
        return -1;
      }
    }, {
      kind: "field",
      key: "preventNextClose",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [event('select', {
        bubbles: true,
        cancelable: false
      })],
      key: "_select",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('_overflowBlur', true)],
      key: "_overflowBlur",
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
      key: "_uniqueId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      decorators: [query('.content')],
      key: "_content",
      value: void 0
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatTabOverflow.prototype), "firstUpdated", this).call(this);
        this._positionOverflow();
      }
    }, {
      kind: "method",
      key: "_positionOverflow",
      value: function _positionOverflow() {
        const dropdownWidth = 150;
        this._content.style.left = `${this.getBoundingClientRect().left - dropdownWidth}px`;
      }
    }, {
      kind: "method",
      key: "focusContent",
      value: function focusContent() {
        this._content.focus();
      }
    }, {
      kind: "method",
      key: "_handleBlur",
      value: function _handleBlur(e) {
        if (!this.preventNextClose) {
          this.preventNextClose = false;
          this._overflowBlur.emit({
            relatedTarget: e.relatedTarget
          });
        }
      }
    }, {
      kind: "method",
      key: "_overflowChildBlur",
      value: function _overflowChildBlur(e) {
        this._overflowBlur.emit({
          relatedTarget: e.detail.relatedTarget
        });
      }
    }, {
      kind: "method",
      key: "_focus",
      value: function _focus() {
        if (this.isOverflowVisible === false && this.preventNextClose === false) {
          this.isOverflowVisible = true;
        }
        this.preventNextClose = false;
      }
    }, {
      kind: "method",
      key: "_keydown",
      value: function _keydown(e) {
        if (e.key === 'Enter' && this.isOverflowVisible === true) {
          this.isOverflowVisible = false;
          return;
        }
        if (e.key === 'Enter' && this.isOverflowVisible === false) {
          this.isOverflowVisible = true;
        }
      }
    }, {
      kind: "method",
      key: "_focusOut",
      value: function _focusOut() {
        this.preventNextClose = false;
      }
    }, {
      kind: "method",
      key: "_mousedown",
      value: function _mousedown() {
        if (!this.isOverflowVisible) {
          return this.isOverflowVisible = true;
        }
        this.isOverflowVisible = false;
        this.preventNextClose = true;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div id="${this._uniqueId}" class="label overflow-root" role="tab" aria-selected="${!!this.selected}" tabindex="${ifNotNull(0)}" @blur="${this._handleBlur}" @focus="${this._focus}" @focusout="${this._focusOut}" @keydown="${this._keydown}" @mousedown="${this._mousedown}"> <div class="label__inner"> <kat-icon name="vertical-dots" size="tiny" class="label__inner__dots"> <div class="status"> <slot name="status">${this.status}</slot> </div> </kat-icon></div> <span class="ring"></span> </div> <div part="${_get(_getPrototypeOf(KatTabOverflow.prototype), "getPartMask", this).call(this, this.isOverflowVisible)}"> <div part="${_get(_getPrototypeOf(KatTabOverflow.prototype), "getPartWrapper", this).call(this, this.isOverflowVisible)}"> <div class="content" role="tabpanel" aria-labelledby="${this._uniqueId}" @_overflowChildBlur="${this._overflowChildBlur}" part="${_get(_getPrototypeOf(KatTabOverflow.prototype), "getPartContainer", this).call(this, this.isOverflowVisible)}"> <div part="${_get(_getPrototypeOf(KatTabOverflow.prototype), "getPartContent", this).call(this, this.isOverflowVisible)}"> <slot></slot> </div> </div> </div> </div> `;
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=tabs-overflow.js.map