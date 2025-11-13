import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./page-header.lit.css.js";
export let KatPageHeader = _decorate([register('kat-page-header')], function (_initialize, _KatLitElement) {
  class KatPageHeader extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatPageHeader,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      static: true,
      key: "slotMapping",
      value() {
        return {
          alerts: {
            name: 'kat-page-header-alerts',
            allowed: ['kat-alert']
          },
          pageActions: {
            name: 'kat-page-header-page-actions',
            allowed: ['kat-button', 'kat-link']
          },
          utilityActions: {
            name: 'kat-page-header-utility-actions',
            allowed: ['kat-button', 'kat-link']
          },
          utilityLinks: {
            name: 'kat-page-header-utility-links',
            allowed: ['kat-link']
          }
        };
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
        const renderedHeader = this.header ? html`<h1>${this.header}</h1>` : nothing;
        const renderedSubheader = this.subheader ? html`<h2>${this.subheader}</h2>` : nothing;
        return html`<div class="wrapper"> <div class="alerts"> <slot name="${KatPageHeader.slotMapping.alerts.name}"></slot> </div> <div class="header"> ${renderedHeader} <div class="utility-links"> <slot name="${KatPageHeader.slotMapping.utilityLinks.name}"></slot> </div> <div class="utility-actions"> <slot name="${KatPageHeader.slotMapping.utilityActions.name}"></slot> </div> </div> ${renderedSubheader} <slot></slot> <div class="page-actions"> <slot name="${KatPageHeader.slotMapping.pageActions.name}"></slot> </div> </div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=page-header.js.map