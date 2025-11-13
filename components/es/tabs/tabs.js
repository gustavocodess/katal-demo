import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property, query } from 'lit-element';
import { KatLitElement, Keys, register, event } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./tabs.lit.css.js";
import { OverflowController } from './controller/overflow-controller';
import { TabStrings } from './strings';
import { OVERFLOW_CHILD_TAB_NOT_SELECTED } from './tab-constants';
export let KatTabs = _decorate([register('kat-tabs')], function (_initialize, _KatLitElement) {
  class KatTabs extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [{
        target: window,
        listeners: [['resize', this._handleResize.bind(this)]]
      }, ['keydown', e => {
        if (![TabStrings.KatTabElement, TabStrings.KatTabOverflowElement].includes(e.target.tagName)) return;
        if (e.keyCode === Keys.ArrowLeft || e.keyCode === Keys.ArrowRight) {
          e.preventDefault();
          e.stopPropagation();
          const tab = this._selectedTab;
          const nextTab = !tab ? this.children[0] : e.keyCode === Keys.ArrowLeft ? tab.previousElementSibling : tab.nextElementSibling;
          if (this.overflowController) {
            const {
              overflowController,
              overflowController: {
                overflowTab
              }
            } = this;
            if (e.target.tagName === TabStrings.KatTabElement && nextTab?.tagName === TabStrings.KatTabOverflowElement && !nextTab.isOverflowVisible) {
              return overflowController.arrowIntoOverflow();
            }
            if (overflowTab.isOverflowVisible) {
              return overflowController.overflowVisibleArrow(e, nextTab);
            }
            if (!overflowTab.isOverflowVisible && overflowTab.overflowSelected !== OVERFLOW_CHILD_TAB_NOT_SELECTED) {
              return overflowController.overflowNavigationWhenClosed(e);
            }
          }
          if (nextTab) {
            this._setSelected(nextTab.tabId);
            return;
          }
          this._setSelected(this.selected);
          return;
        }
        if (e.keyCode === Keys.ArrowDown) {
          e.preventDefault();
          e.stopPropagation();
          const tab = this._selectedTab;
          tab?.focusContent();
        }
      }]];
    }
  }
  return {
    F: KatTabs,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "selected",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tabs-before-overflow',
        type: Number
      })],
      key: "tabsBeforeOverflow",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'full-width-tabs',
        type: Boolean
      })],
      key: "fullWidthTabs",
      value() {
        return false;
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_selectedTab",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_userInitiated",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "overflowController",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "overflowTab",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "childTabs",
      value() {
        return [];
      }
    }, {
      kind: "field",
      decorators: [event('change', {
        cancelable: true
      })],
      key: "_change",
      value: void 0
    }, {
      kind: "field",
      decorators: [query('.root')],
      key: "_root",
      value: void 0
    }, {
      kind: "field",
      decorators: [query('#insert-here')],
      key: "_insert_location",
      value: void 0
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatTabs.prototype), "connectedCallback", this).call(this);
        if (this.tabsBeforeOverflow && this.tabsBeforeOverflow < this.children.length) {
          this.overflowController = new OverflowController(this);
        }
      }
    }, {
      kind: "method",
      key: "getChildTabs",
      value: function getChildTabs() {
        this.childTabs = Array.from(this.children);
        return this.childTabs;
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatTabs.prototype), "firstUpdated", this).call(this);
        this._selectTab();
        const observer = new MutationObserver(() => this._handleResize());
        observer.observe(this, {
          attributes: true,
          subtree: true,
          childList: true
        });
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changed) {
        if (changed.has('selected')) {
          this._selectTab();
        }
      }
    }, {
      kind: "method",
      key: "_selectTab",
      value: function _selectTab(e) {
        if (e) e.stopPropagation();
        if (this.overflowController) {
          if (this.overflowController.isInitialOverflowChildBeingClicked) {
            this.overflowController._clickOverflowChildTabForTheFirstTime();
            return;
          }
          if (this.selected === TabStrings.KatHiddenTab) {
            this.overflowController._selectTab();
            return;
          }
        }
        let selectedTab;
        const childTabs = this.getChildTabs();
        Array.from(childTabs).forEach((tab, i) => {
          const selected = i === 0 && !this.selected || !selectedTab && tab.tabId === this.selected;
          tab.selected = selected;
          if (selected) {
            selectedTab = tab;
          }
        });
        this._selectedTab = selectedTab;
        if (!this.selected && selectedTab) {
          this.selected = selectedTab.tabId;
        }
        if (this._userInitiated) {
          selectedTab?.focus();
        }
        if (this.overflowController) {
          this.overflowController.overflowTab.overflowSelected = OVERFLOW_CHILD_TAB_NOT_SELECTED;
        }
        this._handleResize();
      }
    }, {
      kind: "method",
      key: "_setSelected",
      value: function _setSelected(id) {
        const cancelled = !this._change.emit({
          selected: id
        });
        if (cancelled) return;
        this._userInitiated = true;
        if (this.overflowController) {
          this.overflowController._setSelected(id);
          return;
        }
        this.selected = id;
      }
    }, {
      kind: "method",
      key: "_handleResize",
      value: function _handleResize(e) {
        if (e) e.stopPropagation();
        const tab = this._selectedTab;
        if (!tab || !tab._content) return;
        const updateMargin = () => {
          const style = getComputedStyle(tab._content);
          const height = tab._content.offsetHeight + styleToNumber(style.marginTop) + styleToNumber(style.marginBottom);
          this._root.style.marginBottom = `${height}px`;
        };
        updateMargin();
        setTimeout(updateMargin, 10);
        if (this._userInitiated) {
          this._userInitiated = false;
        }
      }
    }, {
      kind: "method",
      key: "_handleSelected",
      value: function _handleSelected(e) {
        e.stopPropagation();
        this._setSelected(e.detail.id);
      }
    }, {
      kind: "method",
      key: "_overflowBlur",
      value: function _overflowBlur(e) {
        this.overflowController._handleOverflowBlur(e);
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="root" role="tablist" @select="${this._handleSelected}" @_invalidate="${this._selectTab}" @_overflowBlur="${this._overflowBlur}"> <slot></slot> </div> `;
      }
    }]
  };
}, KatLitElement);
function styleToNumber(prop) {
  return parseInt(prop.replace(/px$/, ''), 10);
}
//# sourceMappingURL=tabs.js.map