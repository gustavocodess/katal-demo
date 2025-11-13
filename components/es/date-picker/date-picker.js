import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, internalProperty, state, property } from 'lit-element';
import { classMap } from 'lit-html/directives/class-map.js';
import { nothing } from 'lit-html';
import { Keys, register, nextUniqueId, event, KatLitMobileElement } from '../shared/base';
import { ifNotNull } from '../utils/directives';
import { formInputMap } from '../utils/form-input-map';
import { formatDateObject, isValidDateObject, getDateFormatFromLocale, createDateFromStringAndFormat } from '../shared/base/date-utils';
import { isMobile } from '../utils/mobile-helpers';
import getModalString from '../modal/strings';
import getString from './strings';
import baseStyles from "../shared/base/base.lit.css.js";
import formItemStyles from "../shared/base/form-item.base.lit.css.js";
import _styles from "./date-picker.lit.css.js";
export let KatDatePicker = _decorate([register('kat-date-picker')], function (_initialize, _KatLitMobileElement) {
  class KatDatePicker extends _KatLitMobileElement {
    constructor() {
      super();
      _initialize(this);
      this._uniqueLabelId = nextUniqueId();
      this.addEventListener('focusin', this._onFocusIn);
      this.addEventListener('click', this._onClick);
      this.addEventListener('focusout', this._onFocusOut);
      this._listeners = [{
        target: window,
        listeners: [['resize', () => this.handleWindowResize()]]
      }];
      this.expandedPropertyName = 'showing';
    }
  }
  return {
    F: KatDatePicker,
    d: [{
      kind: "get",
      decorators: [property()],
      key: "value",
      value: function value() {
        return this._value || '';
      }
    }, {
      kind: "set",
      key: "value",
      value: function value(_value) {
        const oldValue = this.value;
        this.rawValue = _value;
        if (!this.locale) return;
        if (_value == null || _value === '' || !(_value instanceof Date || typeof _value === 'string' || typeof _value === 'number')) {
          this.updateValueAndDate(null, null);
          return;
        }
        if (typeof _value === 'string') {
          if (_value.match(/^[0-9]+$/)) {
            _value = new Date(parseInt(_value, 10));
          } else if (_value.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/)) {
            _value = new Date(_value);
          }
        } else if (typeof _value === 'number') {
          _value = new Date(_value);
        }
        let dateObject = _value;
        let formattedValue = _value;
        if (_value instanceof Date) {
          formattedValue = formatDateObject(_value, this.placeholder);
        } else {
          dateObject = createDateFromStringAndFormat(_value, this.placeholder);
        }
        if (dateObject && this.isDateDisabled && this.isDateDisabled(dateObject)) {
          this.focus();
          return;
        }
        if (!isValidDateObject(dateObject)) {
          this._invalid.emit({
            value: _value
          });
          this.updateValueAndDate(null, null);
          return;
        }
        this.updateValueAndDate(formattedValue, dateObject);
        this.requestUpdate('value', oldValue);
      }
    }, {
      kind: "get",
      decorators: [property({
        type: String,
        reflect: false
      })],
      key: "dateValue",
      value: function dateValue() {
        return this._dateObject;
      }
    }, {
      kind: "set",
      key: "dateValue",
      value: function dateValue(value) {
        this.value = value;
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_dateObject",
      value() {
        return null;
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "showing",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "focused",
      value() {
        return false;
      }
    }, {
      kind: "get",
      decorators: [property()],
      key: "locale",
      value: function locale() {
        return this._locale;
      }
    }, {
      kind: "set",
      key: "locale",
      value: function locale(_locale) {
        const oldLocale = this._locale;
        this._locale = _locale;
        if (this.rawValue && !this.value) {
          this.value = this.rawValue;
        } else if (this.value?.length && oldLocale && _locale) {
          const oldFormatString = getDateFormatFromLocale(oldLocale);
          const newFormatString = getDateFormatFromLocale(_locale);
          const currentDate = createDateFromStringAndFormat(this.value, oldFormatString);
          this.value = formatDateObject(currentDate, newFormatString);
        }
        this.requestUpdate('locale', oldLocale);
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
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
      key: "disabled",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "isDateDisabled",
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
      key: "size",
      value() {
        return 'large';
      }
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
        attribute: false
      })],
      key: "getDateDecorationConfig",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "autocomplete",
      value() {
        return 'off';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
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
        attribute: 'show-clear',
        type: Boolean
      })],
      key: "showClear",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "isMobileView",
      value() {
        return isMobile();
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
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('invalid', true)],
      key: "_invalid",
      value: void 0
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatDatePicker.prototype), "firstUpdated", this).call(this);
        if (!this.locale) {
          this.locale = 'en-US';
        }
      }
    }, {
      kind: "method",
      key: "handleWindowResize",
      value: function handleWindowResize() {
        this.isMobileView = isMobile();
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
      value: function updated(changedProps) {
        _get(_getPrototypeOf(KatDatePicker.prototype), "updated", this).call(this, changedProps);
        if (changedProps.has('showing')) {
          if (this.showing && isMobile()) {
            this.calendarFocus();
          }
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
      }
    }, {
      kind: "method",
      key: "updateValueAndDate",
      value: function updateValueAndDate(val, datObj) {
        this._dateObject = datObj;
        this._value = val;
        this.lastValue = this._value;
      }
    }, {
      kind: "get",
      key: "placeholder",
      value: function placeholder() {
        return getDateFormatFromLocale(this.locale);
      }
    }, {
      kind: "method",
      key: "show",
      value: function show() {
        if (this.showing || this.disabled) {
          return;
        }
        this.showing = true;
      }
    }, {
      kind: "method",
      key: "hide",
      value: function hide() {
        if (this.static || !this.showing) {
          return;
        }
        this.showing = false;
      }
    }, {
      kind: "method",
      key: "emitChangeEvent",
      value: function emitChangeEvent(value) {
        if (value === this.lastValue) {
          return;
        }
        this.value = value;
        const isoValue = this._dateObject ? this._dateObject.toISOString() : '';
        this._change.emit({
          value,
          isoValue,
          dateObject: this._dateObject
        });
      }
    }, {
      kind: "method",
      key: "handleMobileHeaderClick",
      value: function handleMobileHeaderClick(e) {
        e.stopPropagation();
        this.hide();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const calendarClasses = {
          show: this.showing
        };
        const groupClasses = {
          input__container: true,
          focused: this.focused
        };
        const label = this.label ? html`<kat-label for="${this._uniqueLabelId}" class="date-label" part="date-picker-label" text="${this.label}" .tooltipText="${ifNotNull(this.tooltipText)}" .tooltipPosition="${ifNotNull(this.tooltipPosition)}" .tooltipTriggerIcon="${ifNotNull(this.tooltipTriggerIcon)}"></kat-label>` : nothing;
        const mobileLabel = _get(_getPrototypeOf(KatDatePicker.prototype), "getMobileHeader", this).call(this, this.showing, this.handleMobileHeaderClick, getModalString('kat-modal-close', null, this.locale), this.label);
        const ariaLabel = this.katAriaLabel ? this.katAriaLabel : this.label;
        const constraintLabel = this.constraintLabel ? html` <kat-label class="constraint-label" part="date-picker-constraint-label" for="${this.uniqueId}" variant="constraint" emphasis="${ifNotNull(this.constraintEmphasis)}" text="${ifNotNull(this.constraintLabel)}"></kat-label> ` : nothing;
        const stateLabel = (this.stateLabel || this.stateEmphasis) && this.state ? html` <kat-label class="state-label" part="date-picker-state-label" variant="constraint" text="${ifNotNull(this.stateLabel)}" emphasis="${ifNotNull(this.stateEmphasis)}" state="${ifNotNull(this.state)}"></kat-label> ` : nothing;
        return html`<div class="container"> ${label} <div class="${classMap(groupClasses)}"> <kat-icon name="calendar-alt" part="date-picker-icon" class="icon" role="button" tabindex="-1" aria-label="${this.getAriaLabel()}" aria-expanded="${this.showing}" @click="${this.show}"></kat-icon> <kat-input type="text" part="date-picker-input" class="input" placeholder="${ifNotNull(this.placeholder)}" name="${ifNotNull(this.name)}" value="${ifNotNull(this.value)}" autocomplete="${ifNotNull(this.autocomplete)}" ?disabled="${this.disabled}" kat-aria-label="${ariaLabel}" unique-id="${this._uniqueLabelId}" size="${this.size}" @change="${this._onInputChange}" @keydown="${this._onInputKey}" @click="${this._onClick}" @focusin="${this._onInputFocusIn}" ?show-clear="${this.showClear !== undefined ? this.showClear : this.isMobileView}"></kat-input> </div> <div class="metadata">${constraintLabel} ${stateLabel}</div> </div> <div part="${this.getPartMask(this.showing)}"> <div part="${this.getPartWrapper(this.showing)}"> <div part="${this.getPartContainer(this.showing)}"> <div part="${this.getPartContent(this.showing)}"> ${mobileLabel} <kat-calendar tabindex="0" part="${_get(_getPrototypeOf(KatDatePicker.prototype), "getPartItem", this).call(this, this.showing, 'date-picker-calendar')}" class="${classMap(calendarClasses)}" locale="${ifNotNull(this.locale)}" .isDateDisabled="${this.isDateDisabled}" .getDateDecorationConfig="${this.getDateDecorationConfig}" .value="${this._dateObject}" @hide="${this._onCalendarHide}" @change="${this._onCalendarChange}" @focusin="${this._onCalendarFocus}" @fullblur="${this._onCalendarBlur}"></kat-calendar> </div> </div> </div> </div>`;
      }
    }, {
      kind: "method",
      key: "_onClick",
      value: function _onClick(e) {
        const clearIcon = this.shadowRoot.querySelector('kat-input').shadowRoot.querySelector('button.close-icon');
        if (e?.composedPath().includes(clearIcon)) {
          return;
        }
        this.show();
        if (isMobile()) {
          this.calendarFocus();
        } else {
          this.inputFocus();
        }
      }
    }, {
      kind: "method",
      key: "_onInputChange",
      value: function _onInputChange(e) {
        e.stopImmediatePropagation();
        this.emitChangeEvent(e.target.value);
      }
    }, {
      kind: "method",
      key: "_onFocusIn",
      value: function _onFocusIn() {
        this.focused = true;
      }
    }, {
      kind: "method",
      key: "_onInputFocusIn",
      value: function _onInputFocusIn(e) {
        if (isMobile()) {
          this._onClick(e);
        }
      }
    }, {
      kind: "method",
      key: "_onFocusOut",
      value: function _onFocusOut(e) {
        e.stopImmediatePropagation();
        const relatedTarget = e.relatedTarget;
        const relatedTargetInsideComponent = relatedTarget && this.shadowRoot.contains(relatedTarget);
        if (!relatedTargetInsideComponent) {
          this.hide();
          this.focused = false;
        }
      }
    }, {
      kind: "method",
      key: "_onCalendarChange",
      value: function _onCalendarChange(e) {
        e.stopImmediatePropagation();
        const formattedDate = formatDateObject(e.detail.value, this.placeholder);
        this.emitChangeEvent(formattedDate);
        this.hide();
        if (!isMobile()) {
          this.focus();
        }
      }
    }, {
      kind: "method",
      key: "_onCalendarHide",
      value: function _onCalendarHide(e) {
        e.stopImmediatePropagation();
        this.hide();
        this.focus();
      }
    }, {
      kind: "method",
      key: "_onCalendarFocus",
      value: function _onCalendarFocus(e) {
        e.stopImmediatePropagation();
      }
    }, {
      kind: "method",
      key: "_onInputKey",
      value: function _onInputKey(e) {
        if (e.keyCode === Keys.Enter) {
          this.show();
        }
        if (e.keyCode === Keys.Escape) {
          this.hide();
        }
      }
    }, {
      kind: "method",
      key: "focus",
      value: function focus() {
        if (this.showing) {
          this.calendarFocus();
        } else {
          this.inputFocus();
        }
      }
    }, {
      kind: "method",
      key: "calendarFocus",
      value: function calendarFocus() {
        const calendar = this.shadowRoot.querySelector('kat-calendar');
        this.show();
        calendar.focus();
      }
    }, {
      kind: "method",
      key: "inputFocus",
      value: function inputFocus() {
        const input = this.shadowRoot.querySelector('kat-input');
        input.focus();
      }
    }, {
      kind: "method",
      key: "getAriaLabel",
      value: function getAriaLabel() {
        return getString('date-picker-calendar-button-aria-label', null, this.locale);
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=date-picker.js.map