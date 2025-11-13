import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, Keys, register, event } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./selection-list.lit.css.js";
export let KatSelectionList = _decorate([register('kat-selection-list')], function (_initialize, _KatLitElement) {
  class KatSelectionList extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSelectionList,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "title",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "selected",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Array
      })],
      key: "items",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "role",
      value() {
        return 'list';
      }
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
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
      key: "_handleClick",
      value: function _handleClick(event) {
        const selectedItem = event.target.closest('kat-selection-list-item');
        if (!selectedItem || !selectedItem.value || this.selected && selectedItem.value === this.selected) {
          return;
        }
        this.select(selectedItem.value);
      }
    }, {
      kind: "method",
      key: "select",
      value: async function select(value) {
        if (this.selected === value) return;
        this.selected = value;
        await this.updateComplete;
        this._change.emit({
          selected: this.selected
        });
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.addEventListener('keydown', e => this._handleKeyDown(e), {
          capture: true,
          passive: true
        });
      }
    }, {
      kind: "method",
      key: "_handleKeyDown",
      value: function _handleKeyDown(event) {
        if (event.keyCode !== Keys.Enter && event.keyCode !== Keys.Space || !event.composedPath().some(c => c.localName === 'kat-selection-list-item')) {
          return;
        }
        const selectedItem = event.composedPath().find(c => c.localName === 'kat-selection-list-item');
        if (selectedItem && this.selected !== selectedItem.value) {
          this.select(selectedItem.value);
        }
      }
    }, {
      kind: "method",
      key: "_handleSelection",
      value: function _handleSelection() {
        const item = this.querySelector(`kat-selection-list-item[value="${this.selected}"]`);
        if (!item) return;
        if (this._selectedElement) this._selectedElement.selected = false;
        item.selected = true;
        this._selectedElement = item;
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "_childrenChanged",
      value: function _childrenChanged() {
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(values) {
        if (values.has('selected')) {
          this._handleSelection();
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="title" part="selection-list-title"> <slot name="title">${this.title || nothing}</slot> </div> <div class="list" @click="${this._handleClick}" part="selection-list-items"> <slot @slotchange="${this._childrenChanged}"></slot> ${Array.isArray(this.items) ? this.items.map(item => html` <kat-selection-list-item part="selection-list-item" class="item" .value="${item.value}" ?selected="${this.selected === item.value}">${item.name}</kat-selection-list-item> `) : nothing} </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=selection-list.js.map