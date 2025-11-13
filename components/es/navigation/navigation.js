import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, query, property } from 'lit-element';
import { classMap } from 'lit-html/directives/class-map';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { checkSlots, getNodeSlot } from '../shared/slot-utils';
import { createEventManager, isTabNext, isTabPrevious } from '../utils/event-utils';
import { SmallBreakPoint } from '../utils/breakpoints';
import _styles from "./navigation.lit.css.js";
import getString from './strings';
const ELLIPSIS_WIDTH = 20;
export let KatNavigation = _decorate([register('kat-navigation')], function (_initialize, _KatLitElement) {
  class KatNavigation extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._handleOverflow = this._handleOverflow.bind(this);
      this._handleOverflowManager = createEventManager([['resize', this._handleOverflow]]);
      this._listeners = [{
        target: window,
        listeners: [['resize', () => this.handleWindowResize()]]
      }];
    }
  }
  return {
    F: KatNavigation,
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
      key: "mode",
      value() {
        return 'responsive';
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "hz",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [query('.right')],
      key: "_right",
      value: void 0
    }, {
      kind: "field",
      decorators: [query('kat-popover:not(.hide)')],
      key: "_popover",
      value: void 0
    }, {
      kind: "field",
      key: "_handleOverflowManager",
      value: void 0
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatNavigation.prototype), "connectedCallback", this).call(this);
        this._toggleOverflow();
        if (typeof SmallBreakPoint.addEventListener === 'function') {
          SmallBreakPoint.addEventListener('change', this._toggleOverflow);
        }
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatNavigation.prototype), "disconnectedCallback", this).call(this);
        this._handleOverflowManager.off(window);
        SmallBreakPoint.removeEventListener('change', this._toggleOverflow);
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.updateBlurState();
      }
    }, {
      kind: "method",
      key: "handleWindowResize",
      value: function handleWindowResize() {
        this.updateBlurState();
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changed) {
        if (changed.has('mode')) {
          this._toggleOverflow();
          requestAnimationFrame(this._handleOverflow);
        }
      }
    }, {
      kind: "field",
      key: "_toggleOverflow",
      value() {
        return () => {
          this._handleOverflowManager.set(window, this.mode === 'horizontal' && !SmallBreakPoint.matches);
          this.hz = this.mode === 'horizontal' || this.mode === 'responsive' && SmallBreakPoint.matches;
          this._updateChildren();
          this._handleOverflow();
        };
      }
    }, {
      kind: "method",
      key: "_getNavSections",
      value: function _getNavSections(openOnly = false) {
        const openSelector = openOnly ? '[open]' : '';
        return this.querySelectorAll(`kat-navigation-section[hz]${openSelector}:not([slot="overflow"])`);
      }
    }, {
      kind: "method",
      key: "_closeNavSections",
      value: function _closeNavSections() {
        this._getNavSections(true).forEach(section => section.open = false);
      }
    }, {
      kind: "method",
      key: "_positionNavSections",
      value: function _positionNavSections() {
        this._getNavSections().forEach(section => {
          section.shadowRoot.querySelector('#content').style.left = section.getBoundingClientRect().left + 'px';
        });
      }
    }, {
      kind: "method",
      key: "_updateChildren",
      value: function _updateChildren() {
        Array.from(this.children).forEach(child => {
          if (child.tagName === 'KAT-NAVIGATION-SECTION') {
            child.hz = this.hz;
          }
        });
      }
    }, {
      kind: "method",
      key: "_handleOverflow",
      value: function _handleOverflow() {
        const right = this._right;
        if (!right) {
          return;
        }
        this._closeNavSections();
        const availableWidth = right.clientWidth;
        let usedWidth = 0;
        let needsUpdate;
        Array.from(this.children).some(child => {
          if (!['default', 'overflow'].includes(getNodeSlot(child))) {
            return;
          }
          const prevSlot = child.slot;
          child.slot = '';
          const setOverflow = on => {
            const newSlot = on ? 'overflow' : '';
            child.slot = newSlot;
            if (newSlot !== prevSlot) {
              needsUpdate = true;
            } else {
              return on;
            }
          };
          if (SmallBreakPoint.matches || this.mode !== 'horizontal') {
            return setOverflow(false);
          }
          usedWidth += child.clientWidth + parseInt(getComputedStyle(child).marginRight);
          const willFit = usedWidth < availableWidth;
          if (willFit) {
            const hasSibling = !!child.nextElementSibling;
            if (hasSibling && availableWidth - usedWidth < ELLIPSIS_WIDTH) {
              return setOverflow(true);
            }
            return setOverflow(false);
          }
          return setOverflow(true);
        });
        if (needsUpdate) {
          this.requestUpdate();
        }
      }
    }, {
      kind: "method",
      key: "_handleKeydown",
      value: async function _handleKeydown(e) {
        if (isTabNext(e)) {
          const nextElement = e.target.nextElementSibling;
          if (!nextElement && this._popover) {
            if (this._popover.visible) {
              this._popover.hide();
            }
            return;
          }
          if (nextElement?.slot === 'overflow') {
            e.preventDefault();
            this._popover.show();
            await this._popover.updateComplete;
            nextElement.focus();
          }
          return;
        }
        if (isTabPrevious(e)) {
          if (e.target.slot !== 'overflow') {
            return;
          }
          const previousElement = e.target.previousElementSibling;
          if (previousElement?.slot !== 'overflow') {
            e.preventDefault();
            previousElement.focus();
            if (this._popover.visible) {
              this._popover.hide();
            }
          }
        }
      }
    }, {
      kind: "method",
      key: "_handleFocus",
      value: function _handleFocus(e) {
        if (e.target.slot === 'trigger') {
          this.lastElementChild.focus();
        }
      }
    }, {
      kind: "method",
      key: "_handleScroll",
      value: function _handleScroll() {
        this._closeNavSections();
        this.updateBlurState();
      }
    }, {
      kind: "method",
      key: "_handleSectionToggle",
      value: function _handleSectionToggle() {
        this._positionNavSections();
      }
    }, {
      kind: "method",
      key: "updateBlurState",
      value: function updateBlurState() {
        const navBar = this.shadowRoot.querySelector('.nav-bar');
        if (!navBar) return;
        const isNotScrolled = navBar.scrollLeft <= 0;
        const isMaxScrolled = navBar.scrollWidth - navBar.scrollLeft <= navBar.clientWidth + 1;
        this.classList.toggle('show-left-nav-blur', !isNotScrolled);
        this.classList.toggle('show-right-nav-blur', !isMaxScrolled);
      }
    }, {
      kind: "method",
      key: "renderLeftMobileBlur",
      value: function renderLeftMobileBlur() {
        if (this.mode === 'vertical') return;
        return html`<div class="blur-left" part="navigation-mobile-left-blur" aria-label="left nav blur"></div>`;
      }
    }, {
      kind: "method",
      key: "renderRightMobileBlur",
      value: function renderRightMobileBlur() {
        if (this.mode === 'vertical') return;
        return html`<div class="blur-right" part="navigation-mobile-right-blur" aria-label="right nav blur"></div>`;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const slots = checkSlots(this);
        const popoverClasses = {
          hide: !slots.overflow
        };
        const labelClasses = {
          hide: !slots.label
        };
        return html`<nav class="nav-bar" @scroll="${this._handleScroll}"> <div class="left ${classMap(labelClasses)}"> <slot name="label"></slot><kat-icon class="arrow" size="tiny" name="arrow-right"></kat-icon> </div> <div class="right" @keydown="${this._handleKeydown}" @focusin="${this._handleFocus}" @toggle="${this._handleSectionToggle}"> ${this.renderLeftMobileBlur()} <slot @slotchange="${this._updateChildren}"></slot><kat-popover trigger-type="hover" kat-aria-behavior="interactive" class="popover ${classMap(popoverClasses)}"><button slot="trigger" aria-label="${getString('kat-navigation-overflow-expand')}"> <kat-icon name="more_horiz" size="tiny" data-popover-anchor></kat-icon> </button> <div class="overflow"> <slot name="overflow" @slotchange="${this._updateChildren}"></slot></div></kat-popover> ${this.renderRightMobileBlur()} </div> </nav>`;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=navigation.js.map