import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import wrapperStyles from "./panel-wrapper.lit.css.js";
export let KatPanelWrapper = _decorate([register('kat-panel-wrapper')], function (_initialize, _KatLitElement) {
  class KatPanelWrapper extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [['close', this._handlePanelEvent], ['open', this._handlePanelEvent]];
    }
  }
  return {
    F: KatPanelWrapper,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, wrapperStyles];
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'panel-visible',
        type: Boolean
      })],
      key: "panelVisible",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'overlay';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'small';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'mask-background',
        type: Boolean
      })],
      key: "maskBackground",
      value() {
        return false;
      }
    }, {
      kind: "method",
      key: "_handlePanelEvent",
      value: function _handlePanelEvent({
        detail
      }) {
        this.panelVisible = detail.visible;
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatPanelWrapper.prototype), "firstUpdated", this).call(this);
        const panel = this.querySelector('kat-panel');
        if (panel) {
          this.panelVisible = panel.hasAttribute('visible');
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const renderedMaskBackground = this.maskBackground && this.variant === 'overlay' ? html`<div class="mask-background"></div>` : nothing;
        return html` <div class="content"> <slot></slot> ${renderedMaskBackground} </div> <slot name="panel"></slot> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=panel-wrapper.js.map