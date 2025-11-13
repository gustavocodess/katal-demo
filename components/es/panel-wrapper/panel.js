import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { ifDefined } from 'lit-html/directives/if-defined';
import { nothing } from 'lit-html';
import { KatLitElement, event, register, Keys } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./panel.lit.css.js";
import getString from './strings';
export let KatPanel = _decorate([register('kat-panel')], function (_initialize, _KatLitElement) {
  class KatPanel extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatPanel,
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
        type: Boolean
      })],
      key: "visible",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "persistent",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "header",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
      value() {
        return 'panel';
      }
    }, {
      kind: "field",
      decorators: [event('open', {
        cancelable: true,
        bubbles: true
      })],
      key: "_open",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('close', {
        cancelable: true,
        bubbles: true
      })],
      key: "_close",
      value: void 0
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
      key: "handleKeyDown",
      value: function handleKeyDown(e) {
        if (e.keyCode === Keys.Enter || e.keyCode === Keys.Space) {
          this.close();
        }
      }
    }, {
      kind: "method",
      key: "renderHeader",
      value: function renderHeader() {
        const renderedHeader = checkSlots(this).header ? html`<slot name="header"></slot>` : this.header;
        const renderedCloseButton = this.persistent ? nothing : html`<button class="close" type="button" @click="${this.close}" @keydown="${this.handleKeyDown}" part="panel-close-button" aria-label="${getString('kat-panel-close')}"> <kat-icon name="exit" size="small"></kat-icon> </button>`;
        return html` <div class="header">${renderedHeader} ${renderedCloseButton}</div> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="container" role="dialog" aria-label="${ifDefined(this.katAriaLabel)}" aria-live="polite"> ${this.renderHeader()} <div class="content"> <slot></slot> </div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=panel.js.map