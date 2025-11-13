import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../../shared/base';
export let KatDataGridActionBar = _decorate([register('kat-data-grid-action-bar')], function (_initialize, _KatLitElement) {
  class KatDataGridActionBar extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatDataGridActionBar,
    d: [{
      kind: "field",
      decorators: [property({
        type: Object
      })],
      key: "handler",
      value: void 0
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this;
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        const container = this.querySelector('.action-bar-container');
        if (container && this.handler) {
          this.handler.firstUpdated(container);
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="action-bar-wrapper"> <div class="action-bar-container"> ${this.handler?.renderBarContent(this)} </div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=action-bar.js.map