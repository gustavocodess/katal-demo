import _decorate from "@babel/runtime/helpers/esm/decorate";
import { property, query } from 'lit-element';
import { html, nothing } from 'lit-html';
import { KatLitElement, register, nextUniqueId, event } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { checkSlots } from '../shared/slot-utils';
import _styles from "./tabs-tab.lit.css.js";
export let KatTab = _decorate([register('kat-tab')], function (_initialize, _KatLitElement) {
  class KatTab extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatTab,
    d: [{
      kind: "field",
      decorators: [property({
        attribute: 'tab-id'
      })],
      key: "tabId",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'secondary-label'
      })],
      key: "secondaryLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "metric",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "trend",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'trend-polarity'
      })],
      key: "trendPolarity",
      value() {
        return 'neutral';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "status",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "selected",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'overflow-tab-selected',
        type: Boolean
      })],
      key: "overflowTabSelected",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('select', {
        bubbles: true,
        cancelable: true
      })],
      key: "_select",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('_invalidate', true)],
      key: "_invalidate",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('_overflowChildBlur', true)],
      key: "_overflowChildBlur",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_uniqueId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      decorators: [query('.label')],
      key: "_label",
      value: void 0
    }, {
      kind: "field",
      decorators: [query('.content')],
      key: "_content",
      value: void 0
    }, {
      kind: "method",
      key: "_childrenChanged",
      value: function _childrenChanged() {
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changed) {
        if (changed.has('tabId')) {
          this._invalidate.emit();
        }
      }
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        this?._label?.focus();
      }
    }, {
      kind: "method",
      key: "focusContent",
      value: function focusContent() {
        this._content.focus();
      }
    }, {
      kind: "method",
      key: "_handleClick",
      value: function _handleClick() {
        this.focus();
      }
    }, {
      kind: "method",
      key: "_handleBlur",
      value: function _handleBlur(e) {
        this._overflowChildBlur.emit({
          relatedTarget: e.relatedTarget
        });
      }
    }, {
      kind: "method",
      key: "_mouseDownHandler",
      value: function _mouseDownHandler() {
        this._select.emit({
          id: this.tabId
        });
      }
    }, {
      kind: "method",
      key: "_keydown",
      value: function _keydown(e) {
        if (e.key === 'Enter') {
          this._select.emit({
            id: this.tabId
          });
        }
      }
    }, {
      kind: "method",
      key: "renderTrend",
      value: function renderTrend() {
        const iconMapping = {
          increase: 'trending_up',
          decrease: 'trending_down',
          neutral: 'trending_neutral',
          missing: 'remove'
        };
        return html` ${!this.trend ? nothing : html` <div class="trend"> <kat-icon class="${this.trendPolarity}" name="${iconMapping[this.trend]}" size="small" part="tab-trend-icon"></kat-icon> </div> `} `;
      }
    }, {
      kind: "method",
      key: "renderSecondaryLabel",
      value: function renderSecondaryLabel() {
        return html` ${!this.secondaryLabel ? nothing : html`<div class="secondary-label">${this.secondaryLabel}</div>`} `;
      }
    }, {
      kind: "method",
      key: "renderMetric",
      value: function renderMetric() {
        return html` ${!this.metric ? nothing : html`<div class="metric-label">${this.metric}</div>`} `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const slots = checkSlots(this);
        const statusDataContent = this.status || slots.status ? true : false;
        const statusRendered = html` <div class="status" data-content="${statusDataContent}"> <slot name="status" @slotchange="${this._childrenChanged}"> <span>${this.status}</span> </slot> </div> `;
        return html` <div id="${this._uniqueId}" class="label" part="tab-label" role="tab" aria-selected="${!!this.selected}" tabindex="0" @click="${this._handleClick}" @blur="${this._handleBlur}" @mousedown="${this._mouseDownHandler}" @keydown="${this._keydown}"> <div class="label__inner"> <slot name="label">${this.label}</slot> ${statusRendered} </div> ${!this.metric && !this.trend ? nothing : html` <div class="metric"> ${this.renderMetric()} ${this.renderTrend()} </div> `} ${this.renderSecondaryLabel()} <span class="ring"></span> </div> <div class="content" role="tabpanel" aria-labelledby="${this._uniqueId}" tabindex="0"> <slot></slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=tabs-tab.js.map