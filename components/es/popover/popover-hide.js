import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, css } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import { getFirstMatchingParent } from '../shared/utils';
export let KatPopoverHide = _decorate([register('kat-popover-hide')], function (_initialize, _KatLitElement) {
  class KatPopoverHide extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [['click', this._handleClick]];
    }
  }
  return {
    F: KatPopoverHide,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return css`:host{cursor:pointer}`;
      }
    }, {
      kind: "method",
      key: "_handleClick",
      value: function _handleClick() {
        getFirstMatchingParent(this, el => el.tagName === 'KAT-POPOVER')?.hide();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<slot></slot>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=popover-hide.js.map