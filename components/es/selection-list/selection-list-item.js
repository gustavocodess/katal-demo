import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
export let KatSelectionListItem = _decorate([register('kat-selection-list-item')], function (_initialize, _KatLitElement) {
  class KatSelectionListItem extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSelectionListItem,
    d: [{
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "selected",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "role",
      value() {
        return 'listitem';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.tabIndex = 0;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<slot>${this.name || nothing}</slot>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=selection-list-item.js.map