import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./summary.lit.css.js";
export let KatSummary = _decorate([register('kat-summary')], function (_initialize, _KatLitElement) {
  class KatSummary extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSummary,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "header",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "subheader",
      value: void 0
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const renderedHeader = this.header ? html`<h2 class="header">${this.header}</h2>` : nothing;
        const renderedSubheader = this.subheader ? html`<div class="subheader">${this.subheader}</div>` : nothing;
        return html`${renderedHeader}${renderedSubheader}<slot></slot><slot name="actions"></slot>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=summary.js.map