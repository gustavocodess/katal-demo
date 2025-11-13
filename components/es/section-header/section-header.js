import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { event, KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./section-header.lit.css.js";
import getString from './strings';
export let KatSectionHeader = _decorate([register('kat-section-header')], function (_initialize, _KatLitElement) {
  class KatSectionHeader extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSectionHeader,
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
      key: "status",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'status-type'
      })],
      key: "statusType",
      value() {
        return 'default';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'action-label'
      })],
      key: "actionLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'action-icon'
      })],
      key: "actionIcon",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "expandable",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "collapsed",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('action', true)],
      key: "_actionEvent",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('expand')],
      key: "_expand",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('collapse')],
      key: "_collapse",
      value: void 0
    }, {
      kind: "method",
      key: "_toggle",
      value: function _toggle() {
        this.collapsed = !this.collapsed;
        (this.collapsed ? this._collapse : this._expand).emit();
      }
    }, {
      kind: "method",
      key: "_handleActionClick",
      value: function _handleActionClick(e) {
        e.stopPropagation();
        this._actionEvent.emit();
      }
    }, {
      kind: "method",
      key: "_handleSectionClick",
      value: function _handleSectionClick() {
        if (this.expandable) {
          this._toggle();
        }
      }
    }, {
      kind: "method",
      key: "_handleToggleClick",
      value: function _handleToggleClick(e) {
        e.stopPropagation();
        this._toggle();
      }
    }, {
      kind: "method",
      key: "_getRenderedHeader",
      value: function _getRenderedHeader() {
        if (!this.header) {
          return nothing;
        }
        return html`<h3>${this.header}</h3>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedStatus",
      value: function _getRenderedStatus() {
        if (!this.status) {
          return nothing;
        }
        return html`<kat-badge type="${this.statusType}">${this.status}</kat-badge>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedAction",
      value: function _getRenderedAction() {
        const renderedActionIcon = this.actionIcon ? html`<kat-icon name="${this.actionIcon}" size="tiny" class="action-icon"></kat-icon>` : nothing;
        const renderedActionLabel = this.actionLabel ? html`<span class="action-label">${this.actionLabel}</span>` : nothing;
        if (!this.actionLabel && !this.actionIcon) {
          return nothing;
        }
        return html`<kat-button variant="utility" id="action" @click="${this._handleActionClick}">${renderedActionIcon}${renderedActionLabel}</kat-button>`;
      }
    }, {
      kind: "method",
      key: "_getRenderedToggle",
      value: function _getRenderedToggle() {
        if (!this.expandable) {
          return nothing;
        }
        return html`<kat-button variant="utility-link" id="toggle" aria-label="${getString('kat-section-header-toggle', undefined, this.locale)}" part="section-header-toggle" @click="${this._handleToggleClick}"><kat-icon name="${this.collapsed ? 'expand_more' : 'expand_less'}" size="tiny"></kat-icon></kat-button>`;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html`<div class="header" @click="${this._handleSectionClick}"> ${this._getRenderedHeader()}${this._getRenderedStatus()} <div class="actions"> ${this._getRenderedAction()}${this._getRenderedToggle()} </div> </div> <div class="content" part="section-header-content"><slot></slot></div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=section-header.js.map