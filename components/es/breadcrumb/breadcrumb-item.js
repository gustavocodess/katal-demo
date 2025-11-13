import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { ifNotNull } from '../utils/directives';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./breadcrumb-item.lit.css.js";
export let KatBreadcrumbItem = _decorate([register('kat-breadcrumb-item')], function (_initialize, _KatLitElement) {
  class KatBreadcrumbItem extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatBreadcrumbItem,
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
      decorators: [property({
        attribute: 'icon-name'
      })],
      key: "iconName",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "role",
      value() {
        return 'listitem';
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="item"> <span part="breadcrumb-item-label" class="label" last> ${ifNotNull(this.label)} </span> ${!this.iconName ? html` <kat-link class="link" part="breadcrumb-item-link" href="${ifNotNull(this.href)}" label="${ifNotNull(this.label)}"></kat-link> ` : html` <kat-link class="link" part="breadcrumb-item-link" href="${ifNotNull(this.href)}"> <kat-icon part="breadcrumb-item-display-icon" name="${this.iconName}" size="tiny"></kat-icon> </kat-link> `} <kat-icon class="separator" part="breadcrumb-item-icon" name="chevron-right" size="tiny"></kat-icon> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=breadcrumb-item.js.map