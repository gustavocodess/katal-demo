import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, register, event } from '../shared/base';
import { isPageDirectionRightToLeft, offHtmlDirChange, onHtmlDirChange } from '../utils/rtl-utils';
import { ifNotNull } from '../utils/directives';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import { WEBLAB_IDS, VISUAL_REFRESH_CLASSNAME, onBodyWeblabClassChange, offBodyWeblabClassChange } from '../utils/weblab-helpers';
import expanderStyles from "./expander.lit.css.js";
import getString from './strings';
export let KatExpander = _decorate([register('kat-expander')], function (_initialize, _KatLitElement) {
  class KatExpander extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatExpander,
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
      decorators: [event('expand')],
      key: "_expand",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('collapse')],
      key: "_collapse",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, expanderStyles];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatExpander.prototype), "connectedCallback", this).call(this);
        onHtmlDirChange(this._rerender);
        onBodyWeblabClassChange(this._rerender);
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatExpander.prototype), "disconnectedCallback", this).call(this);
        offHtmlDirChange(this._rerender);
        offBodyWeblabClassChange(this._rerender);
      }
    }, {
      kind: "field",
      key: "_rerender",
      value() {
        return () => {
          this.requestUpdate();
        };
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
      key: "toggleExpander",
      value: async function toggleExpander() {
        this.expanded = !this.expanded;
        await this.updateComplete;
        this.expanded ? this._expand.emit() : this._collapse.emit();
      }
    }, {
      kind: "method",
      key: "getExpanderIconName",
      value: function getExpanderIconName() {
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
        let arrow = 'right';
        if (this.expanded) {
          arrow = 'down';
        } else if (isPageDirectionRightToLeft()) {
          arrow = 'left';
        }
        return arrow;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const slots = checkSlots(this);
        const expanderLabel = slots.label || this.label ? null : this.expanded ? getString('kat-expander-close') : getString('kat-expander-open');
        return html` <div class="wrapper"> <button class="header" type="button" part="expander-header" aria-expanded="${this.expanded ? 'true' : 'false'}" @click="${this.toggleExpander}" @mousedown="${this.focusHeader}" aria-label="${ifNotNull(expanderLabel)}"> <div class="header__text"> <span class="label"> <slot name="label" part="expander-label"> ${this.label ? this.label : nothing} </slot> </span> <div class="header__badge"> <slot name="badge" part="expander-badge"> ${this.badgeLabel ? html` <kat-badge .type="${this.badgeType}" variant="default" .label="${this.badgeLabel}" class="badge"></kat-badge> ` : nothing} </slot> </div> </div> <div class="header__toggle" part="expander-toggle" arrow="${this.getArrowDirection()}"> <slot name="toggle"><kat-icon name="${this.getExpanderIconName()}"></kat-icon></slot> </div> </button> </div> <div class="content"> <slot part="expander-content"></slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=expander.js.map