import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property, query } from 'lit-element';
import { KatLitElement, event } from '../../shared/base';
import styles from "./expander.lit.css.js";
export let HeadlessExpander = _decorate(null, function (_initialize, _KatLitElement) {
  class HeadlessExpander extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: HeadlessExpander,
    d: [{
      kind: "field",
      static: true,
      key: "styles",
      value() {
        return [styles];
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "open",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "iconOpen",
      value() {
        return 'expand_less';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "iconClose",
      value() {
        return 'expand_more';
      }
    }, {
      kind: "field",
      decorators: [event('toggle', {
        bubbles: true,
        cancelable: true
      })],
      key: "_toggle",
      value: void 0
    }, {
      kind: "field",
      decorators: [query('.control')],
      key: "_control",
      value: void 0
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        this._control?.focus();
      }
    }, {
      kind: "method",
      key: "toggle",
      value: function toggle(open) {
        if (open == null) {
          open = !this.open;
        }
        if (this.open !== open) {
          if (this._toggle.emit({
            open
          })) {
            this.open = open;
          }
        }
      }
    }, {
      kind: "method",
      key: "_handleToggle",
      value: function _handleToggle() {
        this.toggle();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <button class="control" type="button" aria-controls="content" aria-expanded="${this.open ? 'true' : 'false'}" @click="${this._handleToggle}"> <div class="label"> <slot name="label"></slot> </div> <kat-icon class="icon" size="small" name="${this.open ? this.iconOpen : this.iconClose}"></kat-icon> </button> <section id="content"> <slot></slot> </section> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=expander.js.map