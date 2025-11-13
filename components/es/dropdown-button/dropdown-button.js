import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { Keys, register, event, KatLitMobileElement } from '../shared/base';
import { fitHandler } from '../dropdown/fit-handler';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./dropdown-button.lit.css.js";
import getString from './strings';
export let KatDropdownButton = _decorate([register('kat-dropdown-button')], function (_initialize, _KatLitMobileElement) {
  class KatDropdownButton extends _KatLitMobileElement {
    constructor() {
      super();
      _initialize(this);
      this.addEventListener('focusout', e => {
        const newFocus = e.relatedTarget;
        if (!this.disabled && !this.contains(newFocus) && this.expanded) {
          this.toggleExpanded();
        }
      });
    }
  }
  return {
    F: KatDropdownButton,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Array
      })],
      key: "options",
      value() {
        return [];
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "expanded",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'single-target',
        type: Boolean
      })],
      key: "singleTarget",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'single-target-label'
      })],
      key: "singleTargetLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'single-target-icon'
      })],
      key: "singleTargetIcon",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'base';
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "disabled",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'primary';
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "responsive",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('action')],
      key: "_action",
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
      key: "updated",
      value: function updated(changedProps) {
        _get(_getPrototypeOf(KatDropdownButton.prototype), "updated", this).call(this, changedProps);
        if (changedProps.has('disabled')) {
          if (this.disabled) {
            this.expanded = false;
          }
        }
        if (changedProps.has('expanded')) {
          this.setOrUnsetOptionsContainerBottomOffset();
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const firstButtonIndex = this.singleTarget ? 0 : 1;
        const options = Array.isArray(this.options) ? this.options.slice(firstButtonIndex).map((option, i) => {
          const action = option.action || '';
          const label = option.label || '';
          return html` <button part="dropdown-button-button-${i + 1}" data-action="${action}" role="menuitem" class="option" ?aria-disabled="${option.disabled}" @click="${this._listItemTrapDisabledClickHandler}"> ${label} </button> `;
        }) : nothing;
        const firstButton = this.singleTarget ? nothing : html`<button class="button" part="dropdown-button-button-0" type="button" data-action="${this.getFirstAction()}" ?disabled="${this.disabled}" @click="${this._firstOptionClickHandler}"> ${this.getFirstLabel()} </button>`;
        return html` <div class="button-group-header"> ${firstButton} <button part="dropdown-button-toggle-button" type="button" class="indicator" ?disabled="${this.disabled}" @click="${this._toggleClickHandler}" @keydown="${this._toggleKeydownHandler}" aria-haspopup="true" aria-expanded="${this.expanded}" aria-label="${this.expanded ? getString('kat-dropdown-button-close') : getString('kat-dropdown-button-open')}"> ${this.getToggleLabel()}<kat-icon name="${this.getToggleIconName()}" size="small"></kat-icon> </button> </div> <div part="${_get(_getPrototypeOf(KatDropdownButton.prototype), "getPartMask", this).call(this, this.expanded)}" @click="${this.handleMaskClick}"> <div class="options" part="${_get(_getPrototypeOf(KatDropdownButton.prototype), "getPartWrapper", this).call(this, this.expanded, 'dropdown-button-options')}"> <div part="${_get(_getPrototypeOf(KatDropdownButton.prototype), "getPartContainer", this).call(this, this.expanded)}"> <div class="options-inner-container" part="${_get(_getPrototypeOf(KatDropdownButton.prototype), "getPartContent", this).call(this, this.expanded)}" role="menu" @click="${this._listItemClickHandler}" @keydown="${this._listKeydownHandler}"> ${options} </div> </div> </div> </div> `;
      }
    }, {
      kind: "method",
      key: "getFirstLabel",
      value: function getFirstLabel() {
        return this.options && this.options.length > 0 ? this.options[0].label || '' : '-- missing option';
      }
    }, {
      kind: "method",
      key: "getFirstAction",
      value: function getFirstAction() {
        return this.options && this.options.length > 0 ? this.options[0].action || '' : '';
      }
    }, {
      kind: "method",
      key: "getToggleLabel",
      value: function getToggleLabel() {
        if (this.singleTarget && this.singleTargetLabel) {
          return this.singleTargetLabel;
        }
        return nothing;
      }
    }, {
      kind: "method",
      key: "getToggleIconName",
      value: function getToggleIconName() {
        if (this.singleTarget) {
          return this.singleTargetIcon || 'more_horiz';
        }
        return this.expanded && this.hasAttribute('drop-up') ? 'chevron-up' : 'chevron-down';
      }
    }, {
      kind: "method",
      key: "_toggleClickHandler",
      value: function _toggleClickHandler() {
        if (!this.disabled) {
          this.toggleExpanded();
        }
      }
    }, {
      kind: "method",
      key: "_toggleKeydownHandler",
      value: function _toggleKeydownHandler(e) {
        if (e.which === Keys.Escape) {
          if (this.expanded) {
            this.toggleExpanded();
          }
        } else if (e.which === Keys.ArrowDown) {
          if (!this.expanded) {
            this.toggleExpanded();
          }
          this._moveMenuOption(1, null);
        }
      }
    }, {
      kind: "method",
      key: "_firstOptionClickHandler",
      value: function _firstOptionClickHandler(evt) {
        if (!this.disabled) {
          this.triggerAction(evt.target);
        }
      }
    }, {
      kind: "method",
      key: "_listKeydownHandler",
      value: function _listKeydownHandler(e) {
        if (e.which === Keys.ArrowDown) {
          this._moveMenuOption(1, e.target);
        } else if (e.which === Keys.ArrowUp) {
          this._moveMenuOption(-1, e.target);
        } else if (e.which === Keys.Escape) {
          if (this.expanded) {
            this.toggleExpanded();
          }
        }
      }
    }, {
      kind: "method",
      key: "_listItemTrapDisabledClickHandler",
      value: function _listItemTrapDisabledClickHandler(e) {
        if (e.target.hasAttribute('aria-disabled')) {
          e.stopPropagation();
        }
      }
    }, {
      kind: "method",
      key: "_listItemClickHandler",
      value: function _listItemClickHandler(e) {
        if (!this.disabled) {
          this.triggerAction(e.target);
        }
      }
    }, {
      kind: "method",
      key: "_moveMenuOption",
      value: function _moveMenuOption(increment, optionsElement) {
        const items = this.shadowRoot.querySelectorAll('.options button');
        if (items.length === 0) {
          return;
        }
        let index = Array.from(items).indexOf(optionsElement);
        if (increment < 0 && index > 0) {
          index -= 1;
        }
        if (increment > 0 && index < items.length - 1) {
          index += 1;
        }
        items[index].focus();
      }
    }, {
      kind: "method",
      key: "setOrUnsetOptionsContainerBottomOffset",
      value: function setOrUnsetOptionsContainerBottomOffset() {
        const optionContainer = this._shadow('.options');
        if (!optionContainer) {
          return;
        }
        const optionInnerContainer = optionContainer.querySelector('.options-inner-container');
        optionContainer.style.display = 'table';
        fitHandler(this, optionInnerContainer, true);
        optionContainer.style.removeProperty('display');
        if (this.hasAttribute('drop-up')) {
          const button = this._shadow('.button-group-header button');
          optionContainer.setAttribute('style', `bottom: ${button.offsetHeight}px`);
        } else {
          optionContainer.removeAttribute('style');
        }
      }
    }, {
      kind: "method",
      key: "toggleExpanded",
      value: function toggleExpanded() {
        this.expanded = !this.expanded;
        this.expanded ? this._expand.emit() : this._collapse.emit();
      }
    }, {
      kind: "method",
      key: "triggerAction",
      value: function triggerAction(element) {
        const button = element.closest('button');
        const action = button.dataset.action;
        this._action.emit({
          action
        });
        if (this.expanded) {
          this.toggleExpanded();
          this._shadow('.indicator').focus();
        }
      }
    }, {
      kind: "method",
      key: "handleMaskClick",
      value: function handleMaskClick(e) {
        const optionsWrapper = this.shadowRoot.querySelector('.options');
        if (!e.composedPath().includes(optionsWrapper)) {
          this.toggleExpanded();
        }
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=dropdown-button.js.map