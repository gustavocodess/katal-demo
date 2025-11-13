import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { nothing } from 'lit-html';
import { html, internalProperty, property } from 'lit-element';
import { classMap } from 'lit-html/directives/class-map.js';
import { ifNotNull } from '../utils/directives';
import { checkSlots, cleanDefaultSlot } from '../shared/slot-utils';
import { KatLitMobileElement, register, event, KeyboardConstants } from '../shared/base';
import { formInputMap } from '../utils/form-input-map';
import { nextUniqueId } from '../shared/base/unique-id';
import { getFirstMatchingParent, getContentOfFirstTextNode } from '../shared/utils';
import getModalString from '../modal/strings';
import baseStyles from "../shared/base/base.lit.css.js";
import formItemStyles from "../shared/base/form-item.base.lit.css.js";
import { debounce } from '../utils/debounce';
import _styles from "./dropdown.lit.css.js";
import { fitHandler } from './fit-handler';
import getString from './strings';
export let KatDropdown = _decorate([register('kat-dropdown')], function (_initialize, _KatLitMobileElement) {
  class KatDropdown extends _KatLitMobileElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [{
        target: window,
        listeners: [['resize', () => this.onResizeDebounced()]]
      }, ['focusout', e => {
        const container = this._shadow(`.${this._rootContainerClassname}`);
        const newFocus = e.relatedTarget;
        if (this.expanded && !this.disabled && !container.contains(newFocus) && !this.contains(newFocus)) {
          this.collapse();
        }
      }]];
      cleanDefaultSlot(this);
      this.observeChildren(this, () => this.requestUpdate());
    }
  }
  return {
    F: KatDropdown,
    d: [{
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
      decorators: [property({
        type: Array,
        reflect: true
      })],
      key: "values",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'rich-selection-label',
        type: Boolean
      })],
      key: "richSelectionLabel",
      value() {
        return false;
      }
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
      key: "multiple",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'multiple-show-apply',
        type: Boolean
      })],
      key: "multipleShowApply",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'multiple-sticky-apply',
        type: Boolean
      })],
      key: "multipleStickyApply",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'multiple-hide-select',
        type: Boolean
      })],
      key: "multipleHideSelect",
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
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'mobile-label'
      })],
      key: "mobileLabel",
      value: void 0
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
        type: Boolean
      })],
      key: "searchable",
      value: void 0
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_searchTerm",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Function,
        attribute: false
      })],
      key: "selectionSummaryOverride",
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
      kind: "method",
      key: "focus",
      value: function focus() {
        const header = this._shadow('.select-header');
        header?.focus();
      }
    }, {
      kind: "method",
      key: "selectOption",
      value: async function selectOption(element) {
        if (element.tagName !== this._katOptionTagname.toUpperCase()) {
          return;
        }
        this.setOptionSelected(element, true);
        await this.requestUpdateAndEmitValues();
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, formItemStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_jumpToSearch",
      value() {
        return '';
      }
    }, {
      kind: "field",
      key: "_jumpToSearchTimeout",
      value() {
        return 300;
      }
    }, {
      kind: "field",
      key: "_timeoutId",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      key: "_uniqueId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      key: "_selectAllOptionId",
      value() {
        return 'select-all';
      }
    }, {
      kind: "field",
      key: "_pendingApplyButtonId",
      value() {
        return 'pending-apply';
      }
    }, {
      kind: "field",
      key: "_pendingCancelButtonId",
      value() {
        return 'pending-cancel';
      }
    }, {
      kind: "field",
      key: "_searchInputId",
      value() {
        return 'search-input';
      }
    }, {
      kind: "field",
      key: "_selectedOptionSlotName",
      value() {
        return 'selected-option';
      }
    }, {
      kind: "field",
      key: "_selectHeaderSelector",
      value() {
        return 'div.select-header';
      }
    }, {
      kind: "field",
      key: "_rootContainerClassname",
      value() {
        return 'kat-select-container';
      }
    }, {
      kind: "field",
      key: "_katOptionTagname",
      value() {
        return 'kat-option';
      }
    }, {
      kind: "field",
      key: "_katOptgroupTagname",
      value() {
        return 'kat-optgroup';
      }
    }, {
      kind: "field",
      key: "_allOptionsAreHidden",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_pendingOptionSelections",
      value() {
        return [];
      }
    }, {
      kind: "field",
      key: "_lastSelectedSummary",
      value() {
        return [];
      }
    }, {
      kind: "field",
      key: "_fitHandler",
      value: void 0
    }, {
      kind: "method",
      decorators: [debounce(150)],
      key: "onInputDebounced",
      value: function onInputDebounced(searchTerm) {
        this._searchTerm = searchTerm;
        if (this._hasSlottedOptions()) {
          this.toggleElementVisibility();
        }
      }
    }, {
      kind: "method",
      key: "updateOptionsAndSelectedSingle",
      value: function updateOptionsAndSelectedSingle() {
        this.setSelectedBasedOnValue();
        if (this.richSelectionLabel) {
          this._setSelectionAsRichLabel();
        }
      }
    }, {
      kind: "method",
      key: "updateOptionAndSelectedMultiple",
      value: function updateOptionAndSelectedMultiple() {
        this.setSelectedBasedOnValues();
        this._updateSelectedSummaryOverflow();
      }
    }, {
      kind: "method",
      key: "setSelectedBasedOnValue",
      value: function setSelectedBasedOnValue() {
        this._getOptionsRendered().forEach(option => {
          option.selected = !!option.value && option.value === this.value;
        });
      }
    }, {
      kind: "method",
      key: "setSelectedBasedOnValues",
      value: function setSelectedBasedOnValues() {
        this._getSelectablesRendered().forEach(option => {
          if (this.isOptgroupElement(option)) {
            const childOptions = Array.from(option.querySelectorAll(this._katOptionTagname));
            option.selected = childOptions.every(childOption => !!childOption.value && this.values?.includes(childOption.value));
            option.indeterminate = !option.selected && childOptions.some(childOption => !!childOption.value && this.values?.includes(childOption.value));
          } else {
            option.selected = !!option.value && this.values?.includes(option.value);
          }
        });
      }
    }, {
      kind: "method",
      key: "calculateGroupClasses",
      value: function calculateGroupClasses() {
        const defaultSlots = Array.from(this.shadowRoot.querySelectorAll('slot:not([name])'));
        const slottedElements = defaultSlots.flatMap(slot => slot.assignedElements({
          flatten: true
        })).filter(slottedElement => !slottedElement.classList.contains('search-term-hidden') && !slottedElement.attributes.getNamedItem('hidden'));
        slottedElements.forEach((currSlot, index, allSlots) => {
          if (index >= 1 && this.isOptgroupElement(currSlot) && this.isOptgroupElement(allSlots[index - 1])) {
            currSlot.classList.add('sibling');
          } else {
            currSlot.classList.remove('sibling');
          }
          currSlot.classList.remove('last');
          if (index === allSlots.length - 1 && this.isOptgroupElement(currSlot)) {
            currSlot.classList.add('last');
          }
        });
      }
    }, {
      kind: "method",
      decorators: [debounce(150)],
      key: "onResizeDebounced",
      value: function onResizeDebounced() {
        this._updateSelectedSummaryOverflow();
      }
    }, {
      kind: "method",
      key: "shouldUpdate",
      value: function shouldUpdate(changedProperties) {
        if (changedProperties.has('value')) {
          this.setSelectedBasedOnValue();
        }
        if (changedProperties.has('values')) {
          this.setSelectedBasedOnValues();
        }
        if (this.multipleShowApply) {
          this._getSelectablesRendered().forEach(selectable => {
            if (this.isOptgroupElement(selectable)) {
              const renderedChildOptions = Array.from(selectable.querySelectorAll(this._katOptionTagname));
              if (renderedChildOptions.length) {
                selectable.selected = renderedChildOptions.every(childOption => childOption.selected);
                selectable.indeterminate = renderedChildOptions.some(childOption => childOption.selected) && !selectable.selected;
              }
            }
          });
        }
        return true;
      }
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'select',
        name: component => component.name,
        isNeeded: component => component.isFormInputNeeded(),
        setup: (component, select) => component.setupFormInput(select)
      }])],
      key: "updated",
      value: function updated(changedProperties) {
        _get(_getPrototypeOf(KatDropdown.prototype), "updated", this).call(this, changedProperties);
        if (changedProperties.has('_searchTerm')) {
          this.calculateGroupClasses();
        }
        if (changedProperties.has('expanded')) {
          this.setOrUnsetOptionsContainerBottomOffset();
        }
        if (changedProperties.has('value') || changedProperties.has('locale') || !this.multiple && changedProperties.has('options') && !this._hasSlottedOptions()) {
          this.updateOptionsAndSelectedSingle();
        }
        if (changedProperties.has('values') || changedProperties.has('locale') || this.multiple && changedProperties.has('options') && !this._hasSlottedOptions()) {
          this.updateOptionAndSelectedMultiple();
        }
        if (this.multiple && this.richSelectionLabel) {
          console.warn('Using rich-selection-label with multiple is not supported.');
        }
      }
    }, {
      kind: "method",
      key: "isFormInputNeeded",
      value: function isFormInputNeeded() {
        return !!(!this.disabled && this.name && (this.value || this.values?.length > 0));
      }
    }, {
      kind: "method",
      key: "setupFormInput",
      value: function setupFormInput(select) {
        const items = this.multiple ? this.values : [this.value];
        select.multiple = this.multiple;
        select.innerHTML = items.map(val => `<option value='${val}' selected>${val}</option>`).join('');
      }
    }, {
      kind: "method",
      key: "_setSelectionAsRichLabel",
      value: function _setSelectionAsRichLabel() {
        const selectedOption = this._getOptionsSelected()[0];
        const previousSlotContent = this.querySelector(`[slot="${this._selectedOptionSlotName}"]`);
        if (previousSlotContent) {
          this.removeChild(previousSlotContent);
        }
        if (!selectedOption) {
          return;
        }
        let richSelectionElement;
        if (selectedOption.firstElementChild) {
          richSelectionElement = selectedOption.firstElementChild.cloneNode(true);
        } else {
          const span = document.createElement('span');
          span.innerText = selectedOption.innerText;
          richSelectionElement = span;
        }
        richSelectionElement.setAttribute('slot', this._selectedOptionSlotName);
        this.appendChild(richSelectionElement);
      }
    }, {
      kind: "method",
      key: "toggleElementVisibility",
      value: function toggleElementVisibility() {
        let hasVisibleOptions = false;
        const options = Array.from(this.getElementsByTagName(this._katOptionTagname));
        const optgroups = Array.from(this.getElementsByTagName(this._katOptgroupTagname));
        [...options, ...optgroups].forEach(element => {
          const searchKey = element.searchkey;
          let textContent;
          if (this.isOptgroupElement(element)) {
            textContent = element.firstElementChild.textContent;
          } else {
            textContent = element.textContent;
          }
          const shouldDisplayOptGroup = this.isOptgroupElement(element) && Array.from(element.getElementsByTagName(this._katOptionTagname)).some(childEl => this.matchesSearchTerm(childEl.textContent));
          const shouldDisplayChild = element.parentElement.tagName === this._katOptgroupTagname.toUpperCase() && this.matchesSearchTerm(element.parentElement.firstElementChild.textContent);
          if (this._searchTerm && (!searchKey && !this.matchesSearchTerm(textContent) && !shouldDisplayOptGroup && !shouldDisplayChild || searchKey && !this.matchesSearchTerm(searchKey) && !shouldDisplayOptGroup && !shouldDisplayChild)) {
            element.classList.add('search-term-hidden');
          } else {
            element.classList.remove('search-term-hidden');
            hasVisibleOptions = true;
          }
        });
        this._allOptionsAreHidden = !hasVisibleOptions;
      }
    }, {
      kind: "method",
      key: "toggleExpanded",
      value: async function toggleExpanded() {
        if (this.expanded) {
          this.collapse();
        } else {
          this.expanded = true;
          await this.updateComplete;
          this.moveFocus();
          this._expand.emit();
        }
      }
    }, {
      kind: "method",
      key: "collapseAndFocus",
      value: async function collapseAndFocus() {
        this.focus();
        await this.collapse();
      }
    }, {
      kind: "method",
      key: "collapse",
      value: async function collapse() {
        if (this.searchable) {
          this._searchTerm = '';
          this.toggleElementVisibility();
        }
        this._pendingOptionSelections.forEach(option => option.selected = !option.selected);
        this._pendingOptionSelections = [];
        this.expanded = false;
        await this.updateComplete;
        this._collapse.emit();
      }
    }, {
      kind: "method",
      key: "matchesSearchTerm",
      value: function matchesSearchTerm(optionText) {
        return optionText.toLowerCase().includes(this._searchTerm.toLowerCase());
      }
    }, {
      kind: "method",
      key: "searchOptions",
      value: async function searchOptions(autoselect) {
        const search = this._jumpToSearch.toLowerCase();
        const options = this._getSelectablesRendered();
        const matching = options.find(opt => {
          const text = getContentOfFirstTextNode(opt);
          return text?.toLowerCase().startsWith(search) && !opt.disabled;
        });
        if (matching) {
          if (autoselect && this.expanded !== true) {
            this.setOptionSelected(matching, true);
            await this.requestUpdateAndEmitValues();
          } else {
            if (!this.expanded) {
              this.expanded = true;
              await this.updateComplete;
            }
            matching.focus();
          }
        }
      }
    }, {
      kind: "method",
      key: "updateValuesFromOption",
      value: function updateValuesFromOption(option) {
        if (this.isOptgroupElement(option)) {
          return;
        }
        if (option.selected) {
          this.values = [...(this.values || []), option.value];
        } else {
          this.values = this.values.filter(value => value !== option.value);
        }
      }
    }, {
      kind: "method",
      key: "setOptionSelected",
      value: function setOptionSelected(option, selected) {
        if (option.disabled) {
          return;
        }
        if (!!option.selected === selected) {
          return;
        }
        option.selected = selected;
        if (this.multiple) {
          if (this.multipleShowApply) {
            const inPendingSelections = this._pendingOptionSelections.some(o => option === o);
            if (inPendingSelections) {
              this._pendingOptionSelections = this._pendingOptionSelections.filter(o => option !== o);
            } else {
              this._pendingOptionSelections = [...this._pendingOptionSelections, option];
            }
          } else {
            this.updateValuesFromOption(option);
          }
        } else if (!this.isOptgroupElement(option)) {
          this.value = option.selected ? option.value : undefined;
        }
      }
    }, {
      kind: "method",
      key: "requestUpdateAndEmitValues",
      value: async function requestUpdateAndEmitValues() {
        await this.requestUpdate();
        this.emitValues();
        if (!this.multiple) {
          this.collapseAndFocus();
        }
      }
    }, {
      kind: "method",
      key: "emitValues",
      value: function emitValues(bypassMultipleShowApply = false) {
        if (this.multiple && this.multipleShowApply && !bypassMultipleShowApply) {
          return;
        }
        this._change.emit({
          value: this.value,
          values: this.values
        });
      }
    }, {
      kind: "method",
      key: "clearAllOptions",
      value: async function clearAllOptions() {
        await this.setAllOptions(false);
      }
    }, {
      kind: "method",
      key: "setAllOptions",
      value: async function setAllOptions(selected) {
        this._getOptionsRendered().forEach(option => this.setOptionSelected(option, selected));
        await this.updateComplete;
        this.emitValues();
      }
    }, {
      kind: "method",
      key: "focusOptionByValue",
      value: function focusOptionByValue(value) {
        const foundOption = this._getOptionsRendered().find(option => option.value === value);
        if (foundOption && !foundOption.disabled) {
          foundOption.focus();
          return true;
        }
        return false;
      }
    }, {
      kind: "method",
      key: "moveFocus",
      value: function moveFocus(key = KeyboardConstants.ARROW_DOWN, target) {
        const linkedList = [...this._getSelectablesRendered().filter(option => !option.classList.contains('search-term-hidden'))];
        if (this.multiple && !this.multipleHideSelect && !this._searchTerm) {
          linkedList.unshift(this.shadowRoot.getElementById(this._selectAllOptionId));
        }
        if (this.searchable) {
          linkedList.unshift(this.shadowRoot.getElementById(this._searchInputId));
        }
        if (this.multiple && this.multipleShowApply) {
          linkedList.push(this.shadowRoot.getElementById(this._pendingCancelButtonId));
          linkedList.push(this.shadowRoot.getElementById(this._pendingApplyButtonId));
        }
        if (!target) {
          if (this.values?.length > 0 && this.focusOptionByValue(this.values[this.values.length - 1])) {
            return;
          }
          if (this.value && this.focusOptionByValue(this.value)) {
            return;
          }
          if (linkedList.length > 0) {
            const firstNonDisabledOption = linkedList.find(selectable => !selectable.hasAttribute('disabled'));
            if (firstNonDisabledOption) {
              firstNonDisabledOption.focus();
            }
            return;
          }
        }
        if (key === KeyboardConstants.ARROW_UP) {
          linkedList.reverse();
        }
        let skipElement = true;
        const foundElementToFocus = linkedList.some(element => {
          if (skipElement) {
            skipElement = element !== target;
            return false;
          }
          if (element && !element.hasAttribute('disabled') && !element.hasAttribute('hidden')) {
            if (this.isOptgroupElement(element)) {
              element.shadowRoot.querySelector('.header-wrapper').focus();
            } else {
              element.focus();
            }
            return true;
          }
        });
        if (!foundElementToFocus) {
          this.collapseAndFocus();
        }
      }
    }, {
      kind: "method",
      key: "fitDropDownWindow",
      value: function fitDropDownWindow() {
        const optionContainer = this._shadow('.select-options');
        const optionInnerContainer = optionContainer.querySelector('.option-inner-container');
        const searchContainer = optionContainer.querySelector('.search-wrapper');
        const searchContainerHeight = searchContainer?.offsetHeight || 0;
        optionContainer.style.display = 'table';
        this._fitHandler = fitHandler(this, optionInnerContainer, !this.searchable, {
          additionalPaddingBelow: searchContainerHeight
        });
        optionContainer.style.removeProperty('display');
      }
    }, {
      kind: "method",
      key: "setOrUnsetOptionsContainerBottomOffset",
      value: function setOrUnsetOptionsContainerBottomOffset() {
        const selectOptionsElement = this._shadow('.select-options');
        this.fitDropDownWindow();
        if (this.hasAttribute('drop-up')) {
          const header = this._shadow(this._selectHeaderSelector);
          selectOptionsElement.setAttribute('style', `bottom: ${header.offsetHeight}px`);
        } else {
          selectOptionsElement.removeAttribute('style');
        }
      }
    }, {
      kind: "method",
      key: "jumpToSearch",
      value: async function jumpToSearch(key, autoselect) {
        this._jumpToSearch += key;
        clearTimeout(this._timeoutId);
        await this.searchOptions(autoselect);
        this._timeoutId = window.setTimeout(() => this._jumpToSearch = '', this._jumpToSearchTimeout);
      }
    }, {
      kind: "method",
      key: "isOptionHidden",
      value: function isOptionHidden(option) {
        if (!this.searchable || !this._searchTerm) {
          return false;
        }
        if (this.isOptgroupInput(option)) {
          return !option.options.some(childOption => this.matchesSearchTerm(childOption.name)) && !this.matchesSearchTerm(option.label);
        }
        return !this.matchesSearchTerm(option.name);
      }
    }, {
      kind: "method",
      key: "_hasSlottedOptions",
      value: function _hasSlottedOptions() {
        return !!checkSlots(this).default;
      }
    }, {
      kind: "method",
      key: "_getOptionsSelected",
      value: function _getOptionsSelected() {
        return this._getOptionsRendered().filter(option => option.selected);
      }
    }, {
      kind: "method",
      key: "_getOptionsRendered",
      value: function _getOptionsRendered() {
        const elements = this._hasSlottedOptions() ? this.getElementsByTagName(this._katOptionTagname) : this.shadowRoot.querySelectorAll(`.option-inner-container ${this._katOptionTagname}:not([id=${this._selectAllOptionId}])`);
        return Array.from(elements);
      }
    }, {
      kind: "method",
      key: "_getSelectablesRendered",
      value: function _getSelectablesRendered() {
        if (!this.multiple) {
          return this._getOptionsRendered();
        }
        if (this._hasSlottedOptions()) {
          const elements = this.querySelectorAll(`${this._katOptionTagname}, ${this._katOptgroupTagname}`);
          return Array.from(elements);
        }
        const elements = this.shadowRoot.querySelectorAll(`.option-inner-container ${this._katOptionTagname}:not([id=${this._selectAllOptionId}]), ${this._katOptgroupTagname}`);
        return Array.from(elements);
      }
    }, {
      kind: "method",
      key: "isOptgroupInput",
      value: function isOptgroupInput(option) {
        return 'options' in option;
      }
    }, {
      kind: "method",
      key: "isOptgroupElement",
      value: function isOptgroupElement(optionElement) {
        return optionElement.tagName === 'KAT-OPTGROUP';
      }
    }, {
      kind: "method",
      key: "handleHeaderClick",
      value: function handleHeaderClick(event) {
        const container = this._shadow(`.${this._rootContainerClassname}`);
        const newFocus = event.relatedTarget;
        if (!this.disabled && !container.contains(newFocus)) {
          this.toggleExpanded();
        }
      }
    }, {
      kind: "method",
      key: "handleHeaderClearClick",
      value: async function handleHeaderClearClick(event) {
        event.stopImmediatePropagation();
        await this.clearAllOptions();
      }
    }, {
      kind: "method",
      key: "handleSearchBarInput",
      value: function handleSearchBarInput(event) {
        this.onInputDebounced(event.target.value);
      }
    }, {
      kind: "method",
      key: "handleSearchClearClick",
      value: function handleSearchClearClick(event) {
        event.preventDefault();
        this._searchTerm = '';
        const input = this._shadow("input[part='search-input']");
        input.value = '';
        if (this._hasSlottedOptions()) {
          this.toggleElementVisibility();
        }
      }
    }, {
      kind: "method",
      key: "handleSlotChange",
      value: function handleSlotChange() {
        if (this.values) {
          this.updateOptionAndSelectedMultiple();
        } else if (this.value) {
          this.updateOptionsAndSelectedSingle();
        } else {
          this._getOptionsSelected().forEach(option => this.updateValuesFromOption(option));
        }
      }
    }, {
      kind: "method",
      key: "handleSelectAllClick",
      value: async function handleSelectAllClick(event) {
        const currentlySelected = !!event.target.selected;
        event.target.selected = !event.target.selected;
        await this.setAllOptions(!currentlySelected);
        await this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "handleOptionClick",
      value: async function handleOptionClick(event) {
        if (this.disabled) {
          return;
        }
        const element = getFirstMatchingParent(event.target, el => el.hasAttribute('value') || this.isOptgroupElement(el) && this.multiple);
        let collapseAndFocusHandled = false;
        if (element && element !== this) {
          const option = element;
          if (option.disabled) {
            return;
          }
          const newSelectedValue = !option.selected;
          if (this.multiple || !this.multiple && newSelectedValue) {
            const childOptions = Array.from(option.querySelectorAll(this._katOptionTagname));
            if (childOptions.length) {
              childOptions.forEach(childOption => this.setOptionSelected(childOption, newSelectedValue));
            }
            this.setOptionSelected(option, newSelectedValue);
            await this.requestUpdateAndEmitValues();
            collapseAndFocusHandled = true;
          }
        }
        if (!this.multiple && !collapseAndFocusHandled) {
          this.collapseAndFocus();
        }
      }
    }, {
      kind: "method",
      key: "handlePendingCancelClick",
      value: async function handlePendingCancelClick() {
        await this.collapse();
      }
    }, {
      kind: "method",
      key: "handlePendingApplyClick",
      value: function handlePendingApplyClick() {
        this._pendingOptionSelections.forEach(option => this.updateValuesFromOption(option));
        this._pendingOptionSelections = [];
        this.emitValues(true);
        this.collapseAndFocus();
      }
    }, {
      kind: "method",
      key: "handleHeaderKeydown",
      value: async function handleHeaderKeydown(event) {
        const {
          key
        } = event;
        if (key === KeyboardConstants.ARROW_DOWN || key === KeyboardConstants.ENTER || key === KeyboardConstants.SPACE && !this._jumpToSearch) {
          event.preventDefault();
          this.expanded = true;
          await this.updateComplete;
          this.moveFocus();
        } else {
          this.jumpToSearch(key, true);
        }
      }
    }, {
      kind: "method",
      key: "handlerHeaderClearKeydown",
      value: async function handlerHeaderClearKeydown(event) {
        const {
          key
        } = event;
        if (key === KeyboardConstants.ENTER || key === KeyboardConstants.SPACE) {
          event.stopImmediatePropagation();
          await this.clearAllOptions();
        }
      }
    }, {
      kind: "method",
      key: "handleCommonKeydownEvents",
      value: function handleCommonKeydownEvents(event) {
        const {
          key,
          target
        } = event;
        if (key === KeyboardConstants.ARROW_UP || key === KeyboardConstants.ARROW_DOWN) {
          event.preventDefault();
          this.moveFocus(key, target);
          return true;
        }
        if (key === KeyboardConstants.ESCAPE) {
          this.collapseAndFocus();
          return true;
        }
        if (key === KeyboardConstants.TAB) {
          return true;
        }
        return false;
      }
    }, {
      kind: "method",
      key: "handleSearchBarKeydown",
      value: function handleSearchBarKeydown(event) {
        this.handleCommonKeydownEvents(event);
      }
    }, {
      kind: "method",
      key: "handleSelectAllKeydown",
      value: function handleSelectAllKeydown(event) {
        const {
          key
        } = event;
        if (key === KeyboardConstants.SPACE || key === KeyboardConstants.ENTER) {
          this.handleSelectAllClick(event);
        } else {
          this.handleCommonKeydownEvents(event);
        }
      }
    }, {
      kind: "method",
      key: "handleOptionKeydown",
      value: async function handleOptionKeydown(event) {
        const {
          key,
          target
        } = event;
        if (this.disabled || !target) {
          return;
        }
        if (key === KeyboardConstants.SPACE && !this._jumpToSearch || key === KeyboardConstants.ENTER) {
          event.preventDefault();
          await this.handleOptionClick(event);
        } else if (!this.handleCommonKeydownEvents(event)) {
          this.jumpToSearch(key, true);
        }
      }
    }, {
      kind: "method",
      key: "renderMobileHeader",
      value: function renderMobileHeader() {
        const header = this.mobileLabel || this.label || this.placeholder;
        if (!header) {
          return nothing;
        }
        return _get(_getPrototypeOf(KatDropdown.prototype), "getMobileHeader", this).call(this, this.expanded, this.toggleExpanded, getModalString('kat-modal-close', null, this.locale), header);
      }
    }, {
      kind: "method",
      key: "renderOption",
      value: function renderOption(option, index, hidden, parentDisabled = false) {
        const {
          name,
          value,
          icon,
          disabled
        } = option;
        const selected = value && this.value === value;
        const iconElement = icon ? html`<kat-icon name="${icon}" size="tiny"></kat-icon>` : nothing;
        return html` <kat-option part="dropdown-option${index}" ?selected="${selected}" tabindex="-1" value="${value}" ?disabled="${parentDisabled || disabled}" ?multiple="${this.multiple}" ?hidden="${hidden}"> <div class="standard-option-content"> <div class="standard-option-name">${name}</div> <div class="standard-option-icon">${iconElement}</div> </div> </kat-option> `;
      }
    }, {
      kind: "method",
      key: "renderOptgroup",
      value: function renderOptgroup(optgroup, index, hidden) {
        const {
          label,
          options,
          icon,
          disabled
        } = optgroup;
        const showAllChildren = this.searchable && this._searchTerm && this.matchesSearchTerm(label);
        const renderedChildOptions = options.map((childOption, childIndex) => this.renderOption(childOption, `${index}-${childIndex}`, showAllChildren ? false : this.isOptionHidden(childOption), disabled));
        const selected = renderedChildOptions.every(option => !option.getTemplateElement().hasAttribute('disabled') && option.getTemplateElement().hasAttribute('selected'));
        const indeterminate = renderedChildOptions.some(option => option.getTemplateElement().hasAttribute('selected')) && !selected;
        return html` <kat-optgroup part="dropdown-optgroup${index}" label="${label}" .icon="${icon}" ?disabled="${disabled}" ?selected="${selected}" ?multiple="${this.multiple}" ?hidden="${hidden}" ?indeterminate="${indeterminate}"> ${renderedChildOptions} </kat-optgroup> `;
      }
    }, {
      kind: "method",
      key: "renderOptions",
      value: function renderOptions() {
        if (this._hasSlottedOptions()) {
          return nothing;
        }
        const options = this.options.map((option, index) => {
          if (this.isOptgroupInput(option)) {
            return this.renderOptgroup(option, index, this.isOptionHidden(option));
          }
          return this.renderOption(option, index, this.isOptionHidden(option));
        });
        const hasVisibleOption = this.options.some(option => !this.isOptionHidden(option));
        this._allOptionsAreHidden = this.searchable && this._searchTerm && !hasVisibleOption;
        return options;
      }
    }, {
      kind: "method",
      key: "renderSelectHeader",
      value: function renderSelectHeader() {
        if (!this.multiple || this.multipleHideSelect || this._searchTerm) {
          return nothing;
        }
        const options = this._getOptionsRendered();
        const someSelected = options.some(option => option.selected);
        const allSelected = options.every(option => !option.disabled && option.selected);
        const indeterminate = someSelected && !allSelected;
        return html`<kat-option id="${this._selectAllOptionId}" ?multiple="${true}" ?indeterminate="${indeterminate}" ?selected="${allSelected}" @click="${this.handleSelectAllClick}" @keydown="${this.handleSelectAllKeydown}">${getString('select_all', null, this.locale)}</kat-option>`;
      }
    }, {
      kind: "method",
      key: "renderSelectFooter",
      value: function renderSelectFooter() {
        if (!this.multiple || !this.multipleShowApply) {
          return nothing;
        }
        const cancelButton = html`<kat-button variant="tertiary" id="${this._pendingCancelButtonId}" @click="${this.handlePendingCancelClick}" @keydown="${this.handleCommonKeydownEvents}">${getString('pending_cancel', null, this.locale)}</kat-button>`;
        const applyButtonDisabled = this._pendingOptionSelections.length === 0;
        const applyButton = html`<kat-button id="${this._pendingApplyButtonId}" ?disabled="${applyButtonDisabled}" @click="${this.handlePendingApplyClick}" @keydown="${this.handleCommonKeydownEvents}">${getString('pending_apply', null, this.locale)}</kat-button>`;
        return html`<div class="select-actions" part="mobile-emulated-modal-footer dropdown-actions"> <div>${cancelButton}</div> <div>${applyButton}</div> </div>`;
      }
    }, {
      kind: "method",
      key: "renderNoOptionsMsg",
      value: function renderNoOptionsMsg() {
        if (!this._allOptionsAreHidden) {
          return nothing;
        }
        return html` <kat-option disabled="true"> <div class="standard-option-content"> <div class="standard-option-name"> ${getString('no_options', null, this.locale)} </div> </div> </kat-option> `;
      }
    }, {
      kind: "get",
      key: "_searchInputEmpty",
      value: function _searchInputEmpty() {
        return this._searchTerm?.length > 0;
      }
    }, {
      kind: "get",
      key: "_searchActionIcon",
      value: function _searchActionIcon() {
        return this._searchInputEmpty ? 'close' : 'search';
      }
    }, {
      kind: "get",
      key: "_searchActionAriaLabel",
      value: function _searchActionAriaLabel() {
        return this._searchInputEmpty ? getString('clear', null, this.locale) : getString('search', null, this.locale);
      }
    }, {
      kind: "method",
      key: "renderSearchBar",
      value: function renderSearchBar() {
        if (!this.searchable) {
          return nothing;
        }
        if (!this.expanded) {
          return nothing;
        }
        return html` <div class="search-wrapper" part="${this.getPartSearch(this.expanded)}"> <input id="${this._searchInputId}" part="search-input" class="search-input" @input="${this.handleSearchBarInput}" @keydown="${this.handleSearchBarKeydown}" aria-label="${getString('search', null, this.locale)}"> <button aria-label="${this._searchActionAriaLabel}" class="search-icon" tabindex="${ifNotNull(this._searchInputEmpty ? null : '-1')}" @click="${this.handleSearchClearClick}" @mousedown="${e => e.preventDefault()}"> <kat-icon name="${this._searchActionIcon}" size="small"></kat-icon> </button> </div> `;
      }
    }, {
      kind: "get",
      key: "_renderLabels",
      value: function _renderLabels() {
        const formLabel = this.label ? html` <kat-label unique-id="form-label" class="form-label" part="dropdown-label" text="${this.label}" for="${this._uniqueId}" .tooltipText="${ifNotNull(this.tooltipText)}" .tooltipPosition="${ifNotNull(this.tooltipPosition)}" .tooltipTriggerIcon="${ifNotNull(this.tooltipTriggerIcon)}"></kat-label> ` : nothing;
        const constraintLabel = this.constraintLabel ? html` <kat-label class="constraint-label" variant="constraint" emphasis="${ifNotNull(this.constraintEmphasis)}" text="${this.constraintLabel}" part="dropdown-constraint-label"></kat-label> ` : nothing;
        const stateLabel = this.stateLabel ? html` <kat-label class="state-label" variant="constraint" text="${this.stateLabel}" emphasis="${ifNotNull(this.stateEmphasis)}" state="${this.state}" part="dropdown-state-label"></kat-label> ` : nothing;
        return {
          formLabel,
          constraintLabel,
          stateLabel
        };
      }
    }, {
      kind: "method",
      key: "_updateSelectedSummaryOverflow",
      value: function _updateSelectedSummaryOverflow() {
        const estimatedOverflowWidth = 26;
        const headerRowOverflow = this._shadow('.header-row-overflow');
        let invisibleCounter = 0;
        if (this.multiple && this.values?.length > 0) {
          const availableWidth = this._shadow('.header-row-text').getBoundingClientRect().width - estimatedOverflowWidth;
          const spans = Array.from(this.shadowRoot.querySelectorAll(`slot[name="${this._selectedOptionSlotName}"] > span`));
          const lastVisibleClass = 'last-visible';
          const hasEllipsisClass = 'has-ellipsis';
          let runningWidth = 0;
          let spanLastVisible;
          spans.forEach((span, idx) => {
            const {
              width
            } = span.getBoundingClientRect();
            runningWidth += width;
            const invisible = availableWidth < runningWidth;
            span.classList.remove(lastVisibleClass, hasEllipsisClass);
            if (!invisible) {
              spanLastVisible = span;
            }
            if (idx > 0) {
              span.classList.toggle('invisible', invisible);
              invisibleCounter += invisible ? 1 : 0;
            } else if (invisible) {
              span.classList.add(hasEllipsisClass);
            }
          });
          (spanLastVisible || spans[spans.length - 1])?.classList.add(lastVisibleClass);
        }
        headerRowOverflow.innerHTML = invisibleCounter > 0 ? `+${invisibleCounter}` : '';
      }
    }, {
      kind: "method",
      key: "filterSelectedOptions",
      value: function filterSelectedOptions(options) {
        return options.flatMap(option => {
          if (this.isOptgroupInput(option)) {
            return option.options;
          }
          return option;
        }).filter(option => this.values.includes(option.value));
      }
    }, {
      kind: "method",
      key: "filterSelectedOption",
      value: function filterSelectedOption(options) {
        return options.flatMap(option => {
          if (this.isOptgroupInput(option)) {
            return option.options;
          }
          return option;
        }).filter(option => option.value === this.value);
      }
    }, {
      kind: "method",
      key: "renderSelectedSummary",
      value: function renderSelectedSummary() {
        if (this._pendingOptionSelections.length !== 0) {
          return this._lastSelectedSummary;
        }
        const suffix = this.multiple ? html`<i>, </i>` : nothing;
        if (this._hasSlottedOptions()) {
          const optionsSelected = this._getOptionsSelected();
          const optionsSelectedSuffix = optionsSelected.length > 1 ? suffix : '';
          this._lastSelectedSummary = optionsSelected.map(option => {
            const text = this.selectionSummaryOverride ? this.selectionSummaryOverride(option) : getContentOfFirstTextNode(option)?.trim();
            return html`<span>${text}${optionsSelectedSuffix}</span>`;
          });
        } else if (this.multiple && this.values) {
          this._lastSelectedSummary = this.filterSelectedOptions(this.options).map(option => {
            const text = this.selectionSummaryOverride ? this.selectionSummaryOverride(option) : option.name;
            return html`<span>${text}${suffix}</span>`;
          });
        } else if (this.value) {
          const selected = this.filterSelectedOption(this.options);
          if (selected.length > 1) {
            console.warn('Dropdown contains multiple options with the same value.');
          }
          if (selected.length > 0) {
            const text = this.selectionSummaryOverride ? this.selectionSummaryOverride(selected[0]) : selected[0].name;
            this._lastSelectedSummary = [html`${text}`];
          }
        } else {
          this._lastSelectedSummary = [];
        }
        return this._lastSelectedSummary;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        if (this._hasSlottedOptions()) {
          this._getSelectablesRendered().forEach(option => option.multiple = this.multiple);
        }
        this.calculateGroupClasses();
        const {
          formLabel,
          constraintLabel,
          stateLabel
        } = this._renderLabels;
        const showClearButton = this.showClear && (this.multiple && !this.multipleShowApply && this.values?.length > 0 || !this.multiple && this.value);
        const clearButton = showClearButton ? html`<button type="button" part="clear-btn" @click="${this.handleHeaderClearClick}" @keydown="${this.handlerHeaderClearKeydown}" aria-label="${getString('clear', null, this.locale)}"> <kat-icon name="close" size="tiny"></kat-icon> </button>` : nothing;
        const chevronName = `chevron-${this.expanded ? 'up' : 'down'}`;
        const renderedSelectedTitle = this._getOptionsSelected().map(option => getContentOfFirstTextNode(option)?.trim()).join(', ');
        const renderedOptions = this.renderOptions();
        const renderedSelectedSummary = this.renderSelectedSummary();
        const hasSelectedOptions = renderedSelectedSummary.length > 0;
        const selectionTextClasses = {
          ['selection-text']: true,
          ['has-rich-selection-label']: this.richSelectionLabel,
          hidden: !hasSelectedOptions
        };
        const placeholderTextClasses = {
          ['placeholder-text']: true,
          hidden: hasSelectedOptions
        };
        const headerRowTextClasses = {
          ['header-row-text']: true,
          placeholder: !hasSelectedOptions,
          value: hasSelectedOptions
        };
        return html` ${formLabel} <div class="${this._rootContainerClassname}" aria-labelledby="${ifNotNull(formLabel === nothing ? null : 'form-label')}" aria-label="${ifNotNull(this.katAriaLabel)}" title="${renderedSelectedTitle}"> <div id="${this._uniqueId}" class="select-header" part="dropdown-header" tabindex="${ifNotNull(this.disabled ? null : '0')}" @click="${this.handleHeaderClick}" @keydown="${this.handleHeaderKeydown}"> <div class="header-row"> <div class="${classMap(headerRowTextClasses)}"> <div class="${classMap(selectionTextClasses)}"> <slot name="${this._selectedOptionSlotName}">${renderedSelectedSummary}</slot> </div> <div class="${classMap(placeholderTextClasses)}"> <slot name="placeholder">${this.placeholder}</slot> </div> <div class="header-row-overflow"></div> </div> ${clearButton} <div class="indicator"> <kat-icon name="${chevronName}" size="small"></kat-icon> </div> </div> </div> <span class="ring"></span> <div part="${_get(_getPrototypeOf(KatDropdown.prototype), "getPartMask", this).call(this, this.expanded)}"> <div class="select-options" part="${_get(_getPrototypeOf(KatDropdown.prototype), "getPartWrapper", this).call(this, this.expanded)} dropdown-options"> ${this.renderMobileHeader()}${this.renderSearchBar()} <div class="option-inner-container" part="${_get(_getPrototypeOf(KatDropdown.prototype), "getPartContainer", this).call(this, this.expanded)}"> <div @click="${this.handleOptionClick}" @keydown="${this.handleOptionKeydown}" class="option-inner-content" part="${_get(_getPrototypeOf(KatDropdown.prototype), "getPartContent", this).call(this, this.expanded)}" tabindex="-1" style="${ifNotNull(this.maxHeight ? 'max-height:' + this.maxHeight + ';overflow:auto;' : null)}"> <slot name="select-header">${this.renderSelectHeader()}</slot> <slot role="listbox" aria-multiselectable="${ifNotNull(this.multiple ? 'true' : null)}" @slotchange="${this.handleSlotChange}">${renderedOptions}</slot> ${this.renderNoOptionsMsg()} </div> <slot name="select-footer">${this.renderSelectFooter()}</slot> </div> </div> </div> <div class="metadata">${constraintLabel} ${stateLabel}</div> </div> `;
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=dropdown.js.map