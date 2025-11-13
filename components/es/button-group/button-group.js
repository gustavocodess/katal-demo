import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property, queryAssignedNodes, state } from 'lit-element';
import { nothing } from 'lit-html';
import { classMap } from 'lit-html/directives/class-map';
import { ifDefined } from 'lit-html/directives/if-defined';
import { event, KatLitElement, register } from '../shared/base';
import { isPageDirectionRightToLeft } from '../utils/rtl-utils';
import { getViewport } from '../utils/viewport-utils';
import { debounce } from '../utils/debounce';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./button-group.lit.css.js";
import getString from './strings';
export let KatButtonGroup = _decorate([register('kat-button-group')], function (_initialize, _KatLitElement) {
  class KatButtonGroup extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [{
        target: window,
        listeners: [['resize', () => this._handleWindowResizeDebounced()]]
      }, {
        target: window,
        listeners: [['click', this._handleWindowClick.bind(this)]]
      }];
    }
  }
  return {
    F: KatButtonGroup,
    d: [{
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "disabled",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "responsive",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "get",
      decorators: [property({
        type: Boolean
      })],
      key: "expanded",
      value: function expanded() {
        return this._isExpanded;
      }
    }, {
      kind: "set",
      key: "expanded",
      value: function expanded(val) {
        this._isExpanded = val;
        (val ? this._expand : this._collapse).emit();
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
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
      kind: "field",
      decorators: [state()],
      key: "_isExpanded",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "_triggerClickIsBubbling",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [queryAssignedNodes(undefined, true, 'kat-button')],
      key: "_defaultSlotButtons",
      value: void 0
    }, {
      kind: "field",
      decorators: [queryAssignedNodes('overflow', true)],
      key: "_overflowSlot",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.requestUpdate();
        this._handleWindowResizeDebounced();
      }
    }, {
      kind: "method",
      key: "_handleWindowClick",
      value: function _handleWindowClick() {
        if (this._triggerClickIsBubbling) {
          this._triggerClickIsBubbling = false;
        } else if (this.expanded) {
          this.expanded = false;
        }
      }
    }, {
      kind: "method",
      decorators: [debounce(150)],
      key: "_handleWindowResizeDebounced",
      value: function _handleWindowResizeDebounced() {
        if (this.responsive) {
          this._adjustButtonSlots();
        }
      }
    }, {
      kind: "method",
      key: "_getOverflowButtons",
      value: function _getOverflowButtons() {
        const overflowSlotLength = this._overflowSlot?.length ?? 0;
        if (overflowSlotLength === 0) {
          return [];
        }
        const possibleWrapper = this._overflowSlot[0];
        if (overflowSlotLength === 1 && possibleWrapper.tagName !== 'KAT-BUTTON') {
          return Array.from(possibleWrapper.querySelectorAll('kat-button'));
        }
        return Array.from(this._overflowSlot).filter(element => element.tagName === 'KAT-BUTTON').map(element => element);
      }
    }, {
      kind: "method",
      key: "_adjustButtonSlots",
      value: function _adjustButtonSlots() {
        const overflowTriggerWidth = 70;
        const parentWidth = this.parentElement.getBoundingClientRect().width - overflowTriggerWidth;
        const elementWidth = this.getBoundingClientRect().width;
        if (elementWidth < parentWidth) {
          let runningWidth = elementWidth;
          this._getOverflowButtons().forEach(button => {
            runningWidth += button.clientWidth;
            button.slot = runningWidth < parentWidth ? '' : 'overflow';
          });
        } else if (elementWidth > parentWidth) {
          let runningWidth = 0;
          this._defaultSlotButtons?.forEach(button => {
            runningWidth += button.clientWidth;
            button.slot = runningWidth > parentWidth ? 'overflow' : '';
          });
        }
      }
    }, {
      kind: "get",
      key: "_overflowTriggerLabel",
      value: function _overflowTriggerLabel() {
        return getString(`kat_button_group_overflow_trigger_label`, null, this.locale);
      }
    }, {
      kind: "method",
      key: "_handleSlotChange",
      value: function _handleSlotChange() {
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "_handleFocusOut",
      value: function _handleFocusOut(e) {
        if (this.expanded && !this.disabled && !this.contains(e.relatedTarget)) {
          this.expanded = false;
        }
      }
    }, {
      kind: "method",
      key: "_handleToggleClick",
      value: function _handleToggleClick() {
        this.expanded = !this.expanded;
        this._triggerClickIsBubbling = true;
      }
    }, {
      kind: "method",
      key: "_handleClick",
      value: function _handleClick(e) {
        const selectedButtonValue = e.target.value;
        if (this._triggerClickIsBubbling) {
          return;
        }
        if (this.disabled) {
          return;
        }
        if (!selectedButtonValue) {
          console.error('Expected kat-button-group buttons to have a value attribute');
          return;
        }
        this.expanded = false;
        if (selectedButtonValue === this.value) {
          return;
        }
        this.value = selectedButtonValue;
        this._change.emit({
          value: this.value
        });
      }
    }, {
      kind: "method",
      key: "_setAndReturnButtonSelected",
      value: function _setAndReturnButtonSelected(button) {
        const selected = button.value === this.value;
        button.disabled = this.disabled;
        button.classList.toggle('selected', selected);
        return selected;
      }
    }, {
      kind: "method",
      key: "_getHtml",
      value: function _getHtml(overflowTriggerElement = nothing, overflowClasses = {}, wrapperClasses = {}) {
        return html` <div aria-label="${ifDefined(this.ariaLabel)}" class="button-group-wrapper ${classMap(wrapperClasses)}" role="group" @click="${this._handleClick}" @focusout="${this._handleFocusOut}"> <slot @slotchange="${this._handleSlotChange}" class="button-group-inner-wrapper"></slot> ${overflowTriggerElement} <div class="button-group-overflow ${classMap(overflowClasses)}"> <slot @slotchange="${this._handleSlotChange}" name="overflow"></slot> </div> </div> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        this._defaultSlotButtons?.forEach(button => this._setAndReturnButtonSelected(button));
        if (this._getOverflowButtons().length === 0) {
          return this._getHtml();
        }
        const btnClasses = {
          expanded: this.expanded,
          selected: false,
          trigger: true,
          'has-children': !!this._defaultSlotButtons?.length
        };
        const overflowClasses = {
          'align-right': false,
          visible: this.expanded
        };
        const wrapperClasses = {
          'has-overflow': true
        };
        let overflowWidthMax = 0;
        this._getOverflowButtons().forEach(button => {
          overflowWidthMax = Math.max(overflowWidthMax, button.clientWidth);
          if (this._setAndReturnButtonSelected(button)) {
            btnClasses.selected = true;
          }
        });
        if (this.expanded) {
          const triggerLeftElement = this._defaultSlotButtons?.length ? this._defaultSlotButtons[this._defaultSlotButtons.length - 1] : this;
          const {
            left: triggerLeft
          } = triggerLeftElement.getBoundingClientRect();
          const {
            width: viewportWidth
          } = getViewport();
          overflowClasses['align-right'] = isPageDirectionRightToLeft() ? triggerLeft + overflowWidthMax <= viewportWidth : triggerLeft - overflowWidthMax > 0;
        }
        const overflowTriggerHtml = html`<kat-button kat-aria-label="${this._overflowTriggerLabel}" aria-expanded="${this.expanded}" aria-haspopup="listbox" part="overflow-trigger" class="${classMap(btnClasses)}" ?disabled="${this.disabled}" @click="${this._handleToggleClick}"> <kat-icon name="more_horiz" size="tiny" aria-hidden="true"></kat-icon> </kat-button>`;
        return this._getHtml(overflowTriggerHtml, overflowClasses, wrapperClasses);
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=button-group.js.map