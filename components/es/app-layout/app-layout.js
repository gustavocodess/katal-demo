import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property, query } from 'lit-element';
import { nothing } from 'lit-html';
import { classMap } from 'lit-html/directives/class-map';
import { ifDefined } from 'lit-html/directives/if-defined';
import { KatLitElement, register } from '../shared/base';
import { checkSlots, getSlotValues } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import { isActionableEvent } from '../utils/event-utils';
import { isMobile, mobileMediaQuery } from '../utils/mobile-helpers';
import styles from "./app-layout.lit.css.js";
import getString from './strings';
export let KatAppLayout = _decorate([register('kat-app-layout')], function (_initialize, _KatLitElement) {
  class KatAppLayout extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatAppLayout,
    d: [{
      kind: "field",
      static: true,
      key: "styles",
      value() {
        return [baseStyles, styles];
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "standalone",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "leftOpen",
      value() {
        return true;
      }
    }, {
      kind: "field",
      decorators: [query('main')],
      key: "_main",
      value: void 0
    }, {
      kind: "method",
      key: "_jumpToContent",
      value: function _jumpToContent(e) {
        if (isActionableEvent(e)) {
          e.preventDefault();
          this._main.focus();
        }
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.leftOpen = !isMobile();
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatAppLayout.prototype), "connectedCallback", this).call(this);
        mobileMediaQuery.addEventListener('change', e => this._onMediaChange(e));
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatAppLayout.prototype), "disconnectedCallback", this).call(this);
        mobileMediaQuery.removeEventListener('change', e => this._onMediaChange(e));
      }
    }, {
      kind: "method",
      key: "_onMediaChange",
      value: function _onMediaChange(e) {
        this.leftOpen = !e.matches;
        this._rerender();
      }
    }, {
      kind: "method",
      key: "_toggleLeft",
      value: function _toggleLeft() {
        this.leftOpen = !this.leftOpen;
      }
    }, {
      kind: "method",
      key: "_rerender",
      value: function _rerender() {
        this.requestUpdate();
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const slots = checkSlots(this);
        const leftNavigation = getSlotValues(this, ['left'])?.left;
        const leftNavigationMode = leftNavigation?.getAttribute('mode');
        const headerClasses = {
          hide: !slots.header
        };
        const topClasses = {
          hide: !slots.top
        };
        const leftClasses = {
          hide: !slots.left
        };
        const bottomClasses = {
          hide: !slots.bottom
        };
        const topAndLeft = slots.top && slots.left;
        const bottomWrapperClasses = {
          topleft: topAndLeft
        };
        const toggle = topAndLeft ? html` <button class="toggle" @click="${this._toggleLeft}" aria-label="${getString('kat_toggle_nav', null, this.locale)}"> <svg width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="m7.35 10.833 2.992 2.992L9.167 15l-5-5 5-5 1.175 1.175L7.35 9.167h5.483v1.666H7.35z" fill="#000"/> <path d="M14 5h1.667v10H14V5z" fill="#000"/> </svg> </button> ` : nothing;
        return html`<a class="skip-link" tabindex="1" @keydown="${this._jumpToContent}" @click="${this._jumpToContent}"> <kat-icon name="arrow-down" size="small"></kat-icon> ${getString('kat_skip_link', null, this.locale)} </a> <div class="wrapper"> <div class="header ${classMap(headerClasses)}"> <slot @slotchange="${this._rerender}" name="header"></slot> </div> <div class="top ${classMap(topClasses)}"> ${toggle} <div class="top-content"> <slot @slotchange="${this._rerender}" name="top"></slot> </div> </div> <div class="bottom-wrapper ${classMap(bottomWrapperClasses)}" data-responsive="${ifDefined(leftNavigationMode)}"> <div class="left ${classMap(leftClasses)}"> <slot @slotchange="${this._rerender}" name="left"></slot> </div> <div class="content"> <main tabindex="-1"><slot></slot></main> <div class="bottom ${classMap(bottomClasses)}"> <slot @slotchange="${this._rerender}" name="bottom"></slot> </div> </div> </div> </div>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=app-layout.js.map