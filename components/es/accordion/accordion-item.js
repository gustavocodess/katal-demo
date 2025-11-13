import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { KatLitElement, register, event } from '../shared/base';
import { WEBLAB_IDS, VISUAL_REFRESH_CLASSNAME, onBodyWeblabClassChange, offBodyWeblabClassChange } from '../utils/weblab-helpers';
import baseStyles from "../shared/base/base.lit.css.js";
import accordionItemStyles from "./accordion-item.lit.css.js";
export let KatAccordionItem = _decorate([register('kat-accordion-item')], function (_initialize, _KatLitElement) {
  class KatAccordionItem extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatAccordionItem,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "expanded",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'remains-expanded',
        type: Boolean
      })],
      key: "remainsExpanded",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'badge-label'
      })],
      key: "badgeLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'badge-type'
      })],
      key: "badgeType",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('expand', true)],
      key: "_expand",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('collapse', true)],
      key: "_collapse",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, accordionItemStyles];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatAccordionItem.prototype), "connectedCallback", this).call(this);
        onBodyWeblabClassChange(() => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatAccordionItem.prototype), "disconnectedCallback", this).call(this);
        offBodyWeblabClassChange(() => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "focusHeader",
      value: function focusHeader(e) {
        e.preventDefault();
        this._shadow('.header').focus();
      }
    }, {
      kind: "method",
      key: "toggleExpanded",
      value: function toggleExpanded() {
        if (this.expanded) {
          this.collapse();
        } else {
          this.expand();
        }
      }
    }, {
      kind: "method",
      key: "expand",
      value: function expand() {
        this.expanded = true;
        this._expand.emit();
      }
    }, {
      kind: "method",
      key: "collapse",
      value: function collapse() {
        this.expanded = false;
        this._collapse.emit();
      }
    }, {
      kind: "method",
      key: "getIconName",
      value: function getIconName() {
        if (document.body?.classList.contains(WEBLAB_IDS.group2) || document.body?.classList.contains(VISUAL_REFRESH_CLASSNAME)) {
          return this.getArrowDirection() === 'up' ? 'chevron-up' : 'chevron-down';
        }
        return 'play_arrow';
      }
    }, {
      kind: "method",
      key: "getArrowDirection",
      value: function getArrowDirection() {
        if (document.body?.classList.contains(WEBLAB_IDS.group2) || document.body?.classList.contains(VISUAL_REFRESH_CLASSNAME)) {
          return this.expanded ? 'up' : 'down';
        }
        return this.expanded ? 'down' : 'right';
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <button class="header" type="button" part="accordion-item-header" aria-expanded="${this.expanded ? 'true' : 'false'}" @click="${this.toggleExpanded}" @mousedown="${this.focusHeader}"> <div class="header__text"> <span class="label"> <slot name="label" part="accordion-item-label"> ${this.label ? this.label : nothing} </slot> </span> <div class="header__badge"> <slot name="badge" part="accordion-item-badge"> <slot name="badge" part="accordion-item-badge">${nothing}</slot> ${this.badgeLabel ? html` <kat-badge .type="${this.badgeType}" variant="default" class="badge"> ${this.badgeLabel || nothing} </kat-badge> ` : nothing} </slot> </div> </div> <div class="header__toggle" part="accordion-item-toggle" arrow="${this.getArrowDirection()}"> <slot name="indicator"><kat-icon name="${this.getIconName()}"></kat-icon></slot> </div> </button> <div class="content"> <slot part="accordion-item-content"></slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=accordion-item.js.map