import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property, state } from 'lit-element';
import { nothing } from 'lit-html';
import { repeat } from 'lit-html/directives/repeat.js';
import { cache } from 'lit-html/directives/cache.js';
import { ifNotNull } from '../utils/directives';
import { Keys, register, nextUniqueId, KatLitMobileElement } from '../shared/base';
import { formInputMap } from '../utils/form-input-map';
import { fitHandler } from '../dropdown/fit-handler';
import baseStyles from "../shared/base/base.lit.css.js";
import formItemStyles from "../shared/base/form-item.base.lit.css.js";
import { debounce } from '../utils/debounce';
import { isMobile, mobileMediaQuery } from '../utils/mobile-helpers';
import _styles from "./predictive-input.lit.css.js";
import optionStyles from "./option.lit.css.js";
const VISIBLE_ITEM_COUNT_BUFFER = 10;
const OPTION_HEIGHT = 33;
export let KatPredictiveInput = _decorate([register('kat-predictive-input')], function (_initialize, _KatLitMobileElement) {
  class KatPredictiveInput extends _KatLitMobileElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatPredictiveInput,
    d: [{
      kind: "field",
      key: "_customOptionsFilter",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Number
      })],
      key: "maxLength",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'virtual-scroll',
        type: Boolean
      })],
      key: "virtualScroll",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "readOnly",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-clear',
        type: Boolean
      })],
      key: "showClear",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "autofocus",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "required",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'filter-type'
      })],
      key: "filterType",
      value() {
        return 'contains';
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
      decorators: [state()],
      key: "visibleOptions",
      value() {
        return [];
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "placeholder",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'max-height'
      })],
      key: "maxHeight",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "name",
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
      decorators: [property()],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "size",
      value() {
        return 'large';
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
      decorators: [property({
        attribute: 'unique-id'
      })],
      key: "uniqueId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'constraint-emphasis'
      })],
      key: "constraintEmphasis",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'constraint-label'
      })],
      key: "constraintLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "state",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'state-emphasis'
      })],
      key: "stateEmphasis",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'state-label'
      })],
      key: "stateLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "autocomplete",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-text'
      })],
      key: "tooltipText",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-position'
      })],
      key: "tooltipPosition",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'tooltip-trigger-icon'
      })],
      key: "tooltipTriggerIcon",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-spellcheck',
        type: Boolean
      })],
      key: "katSpellcheck",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'is-loading',
        type: Boolean
      })],
      key: "isLoading",
      value: void 0
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatPredictiveInput.prototype), "connectedCallback", this).call(this);
        mobileMediaQuery.addEventListener('change', () => {
          this.requestUpdate();
        });
      }
    }, {
      kind: "method",
      key: "addCustomFilter",
      value: function addCustomFilter(filter) {
        this._customOptionsFilter = filter;
      }
    }, {
      kind: "method",
      key: "removeCustomFilter",
      value: function removeCustomFilter() {
        this._customOptionsFilter = undefined;
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, formItemStyles, optionStyles, _styles];
      }
    }, {
      kind: "method",
      key: "_onSearchClear",
      value: function _onSearchClear(e) {
        e.preventDefault();
        this.value = '';
        this.toggleExpanded(false);
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatPredictiveInput.prototype), "firstUpdated", this).call(this);
        this.addEventListener('focusout', e => {
          const container = this.shadowRoot.querySelector('.kat-select-container');
          const newFocus = e.relatedTarget;
          if (!this.disabled && !container.contains(newFocus)) {
            this.dispatchCustomEvent('blur', {}, false);
            this.toggleExpanded(false);
          }
        });
      }
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'input',
        name: component => component.name,
        isNeeded: component => component.isFormInputNeeded(),
        setup: (component, input) => component.setupFormInput(input)
      }])],
      key: "updated",
      value: function updated(changedProperties) {
        _get(_getPrototypeOf(KatPredictiveInput.prototype), "updated", this).call(this, changedProperties);
        if (changedProperties.has('expanded')) {
          this.dispatchCustomEvent('onLoadItems', {
            type: {
              expanded: this.expanded
            }
          });
          if (this.virtualScroll) {
            this.visibleOptions = [];
          }
          this.setOrUnsetOptionsContainerBottomOffset();
          if (this.expanded && isMobile()) {
            const modalInput = this.shadowRoot.querySelector('[part~=mobile-emulated-modal-container] input');
            modalInput?.focus();
          }
        }
        if (changedProperties.has('options') && this.isLoading) {
          this.setOrUnsetOptionsContainerBottomOffset();
        }
        if (changedProperties.has('value')) {
          if (this.virtualScroll) {
            const optionContainer = this.shadowRoot.querySelector('.select-options');
            const optionInnerContainer = optionContainer.querySelector('.option-inner-container');
            optionInnerContainer.scrollTop = 0;
            this.visibleOptions = [];
          }
          this.dispatchCustomEvent('onLoadItems', {
            type: {
              value: this.value
            }
          });
        }
      }
    }, {
      kind: "method",
      key: "isFormInputNeeded",
      value: function isFormInputNeeded() {
        return !(this.disabled || !this.name);
      }
    }, {
      kind: "method",
      key: "setupFormInput",
      value: function setupFormInput(input) {
        input.value = this.value;
        this.readOnly && input.setAttribute('readonly', 'readonly');
        this.required && input.setAttribute('required', 'required');
      }
    }, {
      kind: "method",
      key: "calculateVisibleItemCount",
      value: function calculateVisibleItemCount() {
        const viewportHeight = window.innerHeight;
        const inputBottom = this.getBoundingClientRect().bottom;
        const optionContainer = this.shadowRoot.querySelector('.select-options');
        const optionInnerContainer = optionContainer.querySelector('.option-inner-container');
        const availableHeight = Math.max(viewportHeight - inputBottom, 0);
        const maxVisibleOptions = Math.floor((this.maxHeight ? optionInnerContainer.clientHeight : availableHeight) / OPTION_HEIGHT);
        return maxVisibleOptions + VISIBLE_ITEM_COUNT_BUFFER;
      }
    }, {
      kind: "method",
      key: "calculateFirstVisibleOptionIndex",
      value: function calculateFirstVisibleOptionIndex() {
        const optionContainer = this.shadowRoot.querySelector('.select-options');
        const optionInnerContainer = optionContainer.querySelector('.option-inner-container');
        const optionIndex = Math.floor((optionInnerContainer.scrollTop - VISIBLE_ITEM_COUNT_BUFFER / 2 * OPTION_HEIGHT) / OPTION_HEIGHT);
        return optionIndex > 0 ? optionIndex : 0;
      }
    }, {
      kind: "method",
      key: "virtualizeOptions",
      value: function virtualizeOptions() {
        const start = this.calculateFirstVisibleOptionIndex();
        const limit = this.calculateVisibleItemCount();
        const end = Math.min(start + limit, this.filterOptions().length);
        return this.filterOptions().slice(start, end);
      }
    }, {
      kind: "method",
      key: "assignVisibleOptions",
      value: function assignVisibleOptions() {
        if (this.virtualScroll) {
          this.visibleOptions = this.virtualizeOptions();
        }
        if (this.isLoading) {
          const optionContainer = this.shadowRoot.querySelector('.select-options');
          const optionInnerContainer = optionContainer.querySelector('.option-inner-container');
          if (optionInnerContainer.scrollTop + optionInnerContainer.offsetHeight >= optionInnerContainer.scrollHeight) {
            this.dispatchCustomEvent('onLoadItems', {
              type: 'scroll'
            });
          }
        }
      }
    }, {
      kind: "method",
      key: "renderLoadingStateTop",
      value: function renderLoadingStateTop(options = []) {
        return !options && this.isLoading ? html`<kat-progress type="circular" size="small" indeterminate="true" tabindex="-1" part="loading-state" class="is-loading-state"></kat-progress>` : nothing;
      }
    }, {
      kind: "method",
      key: "handleFocus",
      value: function handleFocus(e) {
        const progress = e.target;
        const sibling = progress.previousElementSibling;
        if (sibling) {
          sibling.addEventListener('focus', e => {
            e.preventDefault();
            progress.scrollIntoView();
          });
          e.preventDefault();
          sibling.focus();
        }
      }
    }, {
      kind: "method",
      key: "renderLoadingStateBottom",
      value: function renderLoadingStateBottom(options = []) {
        return options && this.isLoading ? html`<kat-progress type="circular" size="small" indeterminate="true" tabindex="-1" @focus="${this.handleFocus}" part="loading-state" class="is-loading-state"></kat-progress>` : nothing;
      }
    }, {
      kind: "field",
      key: "renderOption",
      value() {
        return (index, option) => html` <div class="option" part="predictive-input-option-${index}" tabindex="-1" data-value="${option.name ? option.name : option}"> <div class="content">${option.name ? option.name : option}</div> <span class="ring"></span> </div> `;
      }
    }, {
      kind: "method",
      key: "renderOptions",
      value: function renderOptions() {
        const options = this.filterOptions();
        let topPadding = 0;
        let bottomPadding = 0;
        if (this.virtualScroll) {
          if (!this.visibleOptions.length) {
            this.visibleOptions = options.slice(0, this.calculateVisibleItemCount());
          }
          topPadding = this.calculateFirstVisibleOptionIndex() * OPTION_HEIGHT;
          bottomPadding = Math.max(options.length * OPTION_HEIGHT - topPadding - this.visibleOptions.length * OPTION_HEIGHT, 0);
        }
        return html` <div style="height:${topPadding}px"></div> ${this.renderLoadingStateTop(options)} ${repeat(!this.virtualScroll ? options : this.visibleOptions, item => typeof item === 'string' ? item : item.name, (option, index) => this.renderOption(index, option))} ${this.renderLoadingStateBottom(options)} <div style="height:${bottomPadding}px"></div> `;
      }
    }, {
      kind: "method",
      key: "renderInput",
      value: function renderInput(isVisible = true) {
        let inputClass = 'header-row-text value ';
        if (this.state) {
          inputClass += this.state;
        }
        return isVisible ? html` <div class="select-header"> <input class="${inputClass}" part="predictive-input-input" id="${this.uniqueId}" type="text" name="${ifNotNull(this.name)}" placeholder="${ifNotNull(this.placeholder)}" .value="${ifNotNull(this.value)}" spellcheck="${this.katSpellcheck}" maxlength="${ifNotNull(this.maxLength)}" autocomplete="${ifNotNull(this.autocomplete)}" ?disabled="${this.disabled}" ?virtual-scroll="${this.virtualScroll}" ?readonly="${this.readOnly}" ?autofocus="${this.autofocus}" ?required="${this.required}" @focus="${this.inputFocus}" @keydown="${this.inputKeyPress}" @input="${this.onInput}" aria-label="${ifNotNull(this.katAriaLabel)}"> ${this.showClear && this.value ? html` <button class="close-icon" part="close-button" @click="${this._onSearchClear}"> <kat-icon name="close" size="small"></kat-icon> </button> ` : ''} <span class="ring"></span> </div> ` : nothing;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const formLabel = this.label ? html` <kat-label class="form-label" part="predictive-input-label" for="${this.uniqueId}" text="${ifNotNull(this.label)}" .tooltipText="${ifNotNull(this.tooltipText)}" .tooltipPosition="${ifNotNull(this.tooltipPosition)}" .tooltipTriggerIcon="${ifNotNull(this.tooltipTriggerIcon)}"></kat-label> ` : nothing;
        const constraintLabel = this.constraintLabel ? html` <kat-label class="constraint-label" part="predictive-input-constraint-label" for="${this.uniqueId}" variant="constraint" emphasis="${ifNotNull(this.constraintEmphasis)}" text="${this.constraintLabel}"></kat-label> ` : nothing;
        const stateLabel = this.stateLabel || this.stateEmphasis ? html` <kat-label class="state-label" part="predictive-input-state-label" variant="constraint" text="${ifNotNull(this.stateLabel)}" emphasis="${ifNotNull(this.stateEmphasis)}" state="${this.state}"></kat-label> ` : nothing;
        const containerClass = 'kat-select-container ' + this.size;
        return html` ${formLabel} <div class="${containerClass}" @change="${this.selectContainerChange}"> ${this.renderInput()} <div part="${_get(_getPrototypeOf(KatPredictiveInput.prototype), "getPartMask", this).call(this, this.expanded)}"> <div part="${_get(_getPrototypeOf(KatPredictiveInput.prototype), "getPartWrapper", this).call(this, this.expanded)}"> <div part="${_get(_getPrototypeOf(KatPredictiveInput.prototype), "getPartContainer", this).call(this, this.expanded)}"> ${this.renderInput(!!this.expanded && isMobile())} <div class="select-options" part="${_get(_getPrototypeOf(KatPredictiveInput.prototype), "getPartContent", this).call(this, this.expanded, 'predictive-input-options')}" @click="${this.selectOptionClick}" @keydown="${this.selectOptionKeydown}"> <div class="option-inner-container" @scroll="${this.assignVisibleOptions}" tabindex="-1" style="${ifNotNull(this.maxHeight && 'max-height:' + this.maxHeight + ';overflow:auto;')}"> ${cache(this.expanded ? this.renderOptions() : nothing)} </div> </div> </div> </div> </div> </div> <div class="metadata">${constraintLabel} ${stateLabel}</div> `;
      }
    }, {
      kind: "method",
      key: "selectContainerChange",
      value: function selectContainerChange(e) {
        e.stopPropagation();
        const target = e.target;
        this.value = e.detail ? e.detail.value : target.value;
        this.dispatchCustomEvent('change', {
          value: this.value
        });
      }
    }, {
      kind: "method",
      key: "selectOptionClick",
      value: function selectOptionClick(event) {
        if (!this.disabled) {
          this.selectOption(event.target);
        }
      }
    }, {
      kind: "method",
      key: "selectOptionKeydown",
      value: function selectOptionKeydown(evt) {
        const option = evt.target;
        if (this.disabled || !option) return;
        if (evt.keyCode === Keys.Space || evt.keyCode === Keys.Enter) {
          evt.preventDefault();
          this.selectOption(option);
        } else if (evt.keyCode === Keys.ArrowUp) {
          evt.preventDefault();
          const prevEl = option.previousElementSibling;
          if (prevEl) {
            prevEl.focus();
          } else {
            const input = this.shadowRoot.querySelector('input');
            input.focus();
          }
        } else if (evt.keyCode === Keys.ArrowDown) {
          evt.preventDefault();
          const nextEl = option.nextElementSibling;
          nextEl?.focus();
        }
      }
    }, {
      kind: "method",
      key: "inputKeyPress",
      value: function inputKeyPress(e) {
        const keyCode = e.keyCode || e.which;
        if (keyCode === Keys.ArrowDown && this.options.length > 0) {
          this.shadowRoot.querySelector('.option').focus();
        } else if (keyCode === Keys.Backspace && !this.expanded) {
          e.preventDefault();
          this.toggleExpanded(true);
        } else if ((keyCode === Keys.Enter || keyCode === Keys.Escape) && this.expanded) {
          this.toggleExpanded(false);
        }
      }
    }, {
      kind: "method",
      decorators: [debounce(150)],
      key: "updateValue",
      value: function updateValue(value) {
        this.value = value;
      }
    }, {
      kind: "method",
      key: "onInput",
      value: function onInput(evt) {
        if (evt.stopPropagation) evt.stopPropagation();
        this.dispatchCustomEvent('input', {
          value: evt.target.value
        });
        this.updateValue(evt.target.value);
      }
    }, {
      kind: "method",
      key: "inputFocus",
      value: function inputFocus(e) {
        const container = this.shadowRoot.querySelector('.kat-select-container');
        const newFocus = e.relatedTarget;
        if (!this.disabled && !container.contains(newFocus)) {
          this.toggleExpanded(true);
        }
        this.dispatchCustomEvent('focus', {
          value: this.value
        }, false);
      }
    }, {
      kind: "method",
      key: "toggleExpanded",
      value: async function toggleExpanded(newState) {
        if (this.expanded !== newState) {
          this.expanded = newState;
          await this.updateComplete;
          this.dispatchCustomEvent(this.expanded ? 'expand' : 'collapse', {}, false);
        }
      }
    }, {
      kind: "method",
      key: "fitDropDownWindow",
      value: function fitDropDownWindow() {
        const optionContainer = this.shadowRoot.querySelector('.select-options');
        const optionInnerContainer = optionContainer.querySelector('.option-inner-container');
        optionContainer.style.display = 'table';
        fitHandler(this, optionInnerContainer, true);
        optionContainer.style.removeProperty('display');
      }
    }, {
      kind: "method",
      key: "setOrUnsetOptionsContainerBottomOffset",
      value: function setOrUnsetOptionsContainerBottomOffset() {
        const selectOptionsElement = this.shadowRoot.querySelector('.select-options');
        if (!selectOptionsElement) {
          return;
        }
        this.fitDropDownWindow();
        if (this.hasAttribute('drop-up')) {
          const offset = this.shadowRoot.querySelector('div.select-header').offsetHeight;
          selectOptionsElement.setAttribute('style', `bottom: ${offset}px`);
        } else {
          selectOptionsElement.removeAttribute('style');
        }
      }
    }, {
      kind: "method",
      key: "selectOption",
      value: function selectOption(element) {
        const intialValue = this.value;
        const newValue = element.closest('.option').dataset.value;
        if (intialValue !== newValue) {
          this.value = newValue;
          this.dispatchCustomEvent('change', {
            value: this.value
          });
        }
        this.toggleExpanded(false);
        this.shadowRoot.querySelector('input').focus();
      }
    }, {
      kind: "method",
      key: "filterOptions",
      value: function filterOptions() {
        if (this._customOptionsFilter) {
          return this.options.filter(this._customOptionsFilter);
        }
        if (!this.value) {
          return this.options;
        }
        const filter = o => {
          const name = o.name || o;
          return this.filterType === 'startsWith' ? name.toLowerCase().startsWith(this.value.toLowerCase()) : name.toLowerCase().indexOf(this.value.toLowerCase()) !== -1;
        };
        return this.options.filter(filter);
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=predictive-input.js.map