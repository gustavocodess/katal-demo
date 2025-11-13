import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property, state, queryAssignedNodes } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register } from '../shared/base';
import { isMobile } from '../utils/mobile-helpers';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./breadcrumb.lit.css.js";
export let KatBreadcrumb = _decorate([register('kat-breadcrumb')], function (_initialize, _KatLitElement) {
  class KatBreadcrumb extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [{
        target: window,
        listeners: [['resize', () => this.handleWindowResize()]]
      }];
    }
  }
  return {
    F: KatBreadcrumb,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "role",
      value() {
        return 'list';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'home-href'
      })],
      key: "homeHref",
      value: void 0
    }, {
      kind: "field",
      decorators: [queryAssignedNodes('', true, 'kat-breadcrumb-item')],
      key: "breadcrumbItems",
      value() {
        return [];
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "collapseBreadcrumbItems",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "isMobileView",
      value() {
        return isMobile();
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
      key: "handleWindowResize",
      value: function handleWindowResize() {
        this.isMobileView = isMobile();
      }
    }, {
      kind: "method",
      key: "toggleHidden",
      value: function toggleHidden(item, force) {
        item.classList.toggle('hidden', force);
        item.inert = item.classList.contains('hidden');
      }
    }, {
      kind: "method",
      key: "hideBreadcrumbItems",
      value: function hideBreadcrumbItems() {
        if (isMobile() && this.breadcrumbItems.length > 2) {
          for (let i = 1; i < this.breadcrumbItems.length - 1; i++) {
            const currentItem = this.breadcrumbItems[i];
            this.toggleHidden(currentItem, !currentItem.classList.contains('collapsed-indicator'));
          }
        }
      }
    }, {
      kind: "method",
      key: "showBreadcrumbItems",
      value: function showBreadcrumbItems() {
        const breadcrumbItems = this.querySelectorAll('kat-breadcrumb-item');
        breadcrumbItems.forEach(item => {
          this.toggleHidden(item, item.classList.contains('collapsed-indicator'));
        });
      }
    }, {
      kind: "method",
      key: "renderCollapsedBreadcrumbItem",
      value: function renderCollapsedBreadcrumbItem() {
        const collapsedBreadcrumbItem = document.createElement('kat-breadcrumb-item');
        collapsedBreadcrumbItem.label = '...';
        collapsedBreadcrumbItem.href = 'javascript:;';
        collapsedBreadcrumbItem.classList.add('collapsed-indicator');
        collapsedBreadcrumbItem.addEventListener('click', () => this.collapseBreadcrumbItems = false);
        if (this.breadcrumbItems.length > 2) {
          const secondLastItem = this.breadcrumbItems[this.breadcrumbItems.length - 1];
          secondLastItem.parentNode.insertBefore(collapsedBreadcrumbItem, secondLastItem);
        }
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProperties) {
        if (changedProperties.has('isMobileView')) {
          if (isMobile()) {
            this.collapseBreadcrumbItems = true;
          } else {
            this.collapseBreadcrumbItems = false;
          }
        }
        if (changedProperties.has('collapseBreadcrumbItems')) {
          if (this.collapseBreadcrumbItems) {
            this.hideBreadcrumbItems();
          } else {
            this.showBreadcrumbItems();
          }
        }
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatBreadcrumb.prototype), "firstUpdated", this).call(this);
        this.renderCollapsedBreadcrumbItem();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` ${!this.homeHref ? nothing : html`<kat-breadcrumb-item href="${this.homeHref}" icon-name="home"></kat-breadcrumb-item>`} <slot></slot> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=breadcrumb.js.map