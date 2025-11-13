import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { ifNotNull } from '../utils/directives';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./link.lit.css.js";
export let KatLink = _decorate([register('kat-link')], function (_initialize, _KatLitElement) {
  class KatLink extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatLink,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "href",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "target",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "download",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "hreflang",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "ping",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "referrerPolicy",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "rel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "type",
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
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this.attachShadow({
          mode: 'open',
          delegatesFocus: true
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <a part="link" class="link" href="${ifNotNull(this.href)}" target="${ifNotNull(this.target)}" download="${ifNotNull(this.download)}" hreflang="${ifNotNull(this.hreflang)}" ping="${ifNotNull(this.ping)}" referrerpolicy="${ifNotNull(this.referrerPolicy)}" rel="${ifNotNull(this.rel)}" type="${ifNotNull(this.type)}"> <slot> ${this.label ? html`<span class="link__inner">${this.label}</span>` : nothing} </slot> </a> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=link.js.map