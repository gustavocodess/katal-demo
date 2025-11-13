import _decorate from "@babel/runtime/helpers/esm/decorate";
import { ifDefined } from 'lit-html/directives/if-defined';
import { classMap } from 'lit-html/directives/class-map.js';
import { html, internalProperty, property } from 'lit-element';
import { Keys, KatLitElement, register, event } from '../shared/base';
import { numberOfDaysInMonth, addDay, daysBeforeFirstOfMonth, dateCopy, isSameMonth, applyDay, daysWithinOneYearBefore, daysWithinOneYearAfter } from '../shared/base/date-utils';
import { daysOfWeekByLocale, monthsOfYearByLocale, fullDaysOfMonth } from './date-locale-cache';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./calendar.lit.css.js";
const DATE_NOT_SELECTED = -999;
const DAYS_IN_A_WEEK = 7;
const MAX_DAYS_TO_DISPLAY = DAYS_IN_A_WEEK * 6;
export let KatCalendar = _decorate([register('kat-calendar')], function (_initialize, _KatLitElement) {
  class KatCalendar extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this.today = dateCopy(this.current);
      this._daysShort = daysOfWeekByLocale(this.locale, 'short');
      this._daysLong = daysOfWeekByLocale(this.locale, 'long');
      this._monthsLong = monthsOfYearByLocale(this.locale, 'long');
      this._dayLabelsKey = null;
      this._dayLabels = null;
    }
  }
  return {
    F: KatCalendar,
    d: [{
      kind: "get",
      decorators: [property({
        reflect: false
      })],
      key: "value",
      value: function value() {
        return this._value;
      }
    }, {
      kind: "set",
      key: "value",
      value: function value(_value) {
        const type = typeof _value;
        if (type === 'number' || type === 'string' && _value.match(/^[0-9]+$/)) {
          _value = new Date(parseInt(_value, 10));
        }
        const oldVal = this._value;
        if (_value instanceof Date) {
          this._value = dateCopy(_value);
          this.current = this._value;
          this.requestUpdate('value', oldVal);
        } else if (!_value) {
          this._value = dateCopy(this.today);
          this.current = this._value;
          this.requestUpdate('value', oldVal);
        }
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value() {
        return 'en-US';
      }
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
        attribute: false
      })],
      key: "getDateDecorationConfig",
      value: void 0
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "current",
      value() {
        return new Date();
      }
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('hide')],
      key: "_hide",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('pre-click', true)],
      key: "_preclick",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('fullblur', true)],
      key: "_fullblur",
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
      key: "onClickDay",
      value: function onClickDay(node) {
        const day = +node.textContent;
        const isFuture = node.classList.contains('future');
        const isPast = node.classList.contains('past');
        if (node.classList.contains('disabled')) {
          return;
        }
        if (isFuture) {
          this.navigateMonths(1);
          return;
        }
        if (isPast) {
          this.navigateMonths(-1);
          return;
        }
        this.value = applyDay(this.current, day ? day : 1);
        this._change.emit({
          value: this.value
        });
      }
    }, {
      kind: "method",
      key: "navigateMonths",
      value: function navigateMonths(direction) {
        const date = applyDay(this.current, 1);
        date.setMonth(date.getMonth() + direction);
        date.setDate(Math.min(this.current.getDate(), numberOfDaysInMonth(date)));
        this.current = date;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const month = this.current.getMonth();
        const year = this.current.getFullYear();
        const prevMonthLabel = this._getMonthLabel(month - 1, year);
        const currentMonth = this._getMonthLabel(month, year);
        const nextMonthLabel = this._getMonthLabel(month + 1, year);
        return html` <div class="calendar" @focusout="${this._onFocusOut}"> <div class="cal-header"> <button type="button" class="cal-lft" part="calendar-prev-month" aria-label="${prevMonthLabel}" @click="${this._calendarDirectionClick}" @keydown="${this._monthChangeKeyHandler}"> <kat-icon name="chevron-left" size="small"></kat-icon> </button> <span class="cal-month" role="presentation" part="calendar-month-name"> ${currentMonth} </span> <button type="button" class="cal-rgt" part="calendar-next-month" aria-label="${nextMonthLabel}" @click="${this._calendarDirectionClick}" @keydown="${this._monthChangeKeyHandler}"> <kat-icon name="chevron-right" size="small"></kat-icon> </button> </div> <div class="cal-container" @mousedown="${this._mouseDownEventHandler}" @click="${this._clickEventHandler}" @keydown="${this._keyChangeEventHandler}"> <table class="cal-body"> <thead> <tr> ${this._daysShort.map((dayofWeek, i) => html` <th class="day-of-week" aria-label="${this._daysLong[i]}"> ${dayofWeek} </th> `)} </tr> </thead> <tbody> ${this._renderDays(prevMonthLabel, nextMonthLabel)} </tbody> </table> </div> </div> `;
      }
    }, {
      kind: "method",
      key: "focusDay",
      value: function focusDay() {
        const button = this.shadowRoot.querySelector(`.day.on button[data-day='${this.current.getDate()}']`);
        if (button) {
          button.focus();
        }
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        const calendar = this.shadowRoot.querySelector('.calendar');
        const events = ['keyup', 'keydown', 'keypressed', 'click'];
        events.forEach(key => calendar.addEventListener(key, e => e.stopImmediatePropagation()));
      }
    }, {
      kind: "method",
      key: "shouldUpdate",
      value: function shouldUpdate(changedProps) {
        if (changedProps.has('locale')) {
          this._daysShort = daysOfWeekByLocale(this.locale, 'short');
          this._daysLong = daysOfWeekByLocale(this.locale, 'long');
          this._monthsLong = monthsOfYearByLocale(this.locale, 'long');
        }
        return true;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated() {
        if (this.updateFocus) {
          this.updateFocus = false;
          this.focusDay();
        }
      }
    }, {
      kind: "method",
      key: "_renderDays",
      value: function _renderDays(prevMonth, nextMonth) {
        const dayLabels = this._memoizeDayLabels();
        const weeks = [];
        let weekDay = 0;
        const days = [];
        const daysBeforeFirst = daysBeforeFirstOfMonth(this.current);
        const numberOfDays = numberOfDaysInMonth(this.current);
        const daysAfterLast = MAX_DAYS_TO_DISPLAY - numberOfDays - daysBeforeFirst;
        const dateToday = this.getSelectedDate(this.today, this.current);
        const dateSelected = this.value ? this.getSelectedDate(this.value, this.current) : DATE_NOT_SELECTED;
        const dateHighlighted = this.current.getDate();
        for (let i = 1; i <= daysBeforeFirst; i++) {
          days.push(html` <td class="day off past"> <button type="button" part="calendar-day-before-${i - 1}" aria-label="${prevMonth}" tabindex="-1"></button> </td> `);
          ++weekDay;
        }
        for (let dayOfMonth = 1; dayOfMonth <= numberOfDays; dayOfMonth++) {
          const tabIndex = dayOfMonth === dateHighlighted ? 0 : -1;
          const classes = {
            day: true,
            on: true
          };
          classes.today = dayOfMonth === dateToday;
          classes.selected = dayOfMonth === dateSelected;
          classes['last-day'] = dayOfMonth === numberOfDays;
          classes.disabled = false;
          if (this.isDateDisabled) {
            const date = applyDay(this.current, dayOfMonth);
            classes.disabled = this.isDateDisabled(date);
          }
          let ariaLabel;
          let styleName;
          if (!classes.disabled && this.getDateDecorationConfig) {
            const date = applyDay(this.current, dayOfMonth);
            const decorationConfig = this.getDateDecorationConfig(date);
            styleName = decorationConfig ? decorationConfig.style : null;
            ariaLabel = decorationConfig ? decorationConfig.ariaLabel : null;
            classes[styleName] = styleName;
          }
          const buttonClasses = {
            'kat-no-style': true,
            highlighted: dayOfMonth === dateHighlighted,
            [styleName]: styleName
          };
          const ariaToday = classes.today ? 'date' : undefined;
          days.push(html` <td class="${classMap(classes)}"> <button type="button" part="calendar-day-${dayOfMonth - 1}" aria-disabled="${classes.disabled}" tabindex="${tabIndex}" aria-label="${`${dayLabels[dayOfMonth - 1]}${ariaLabel ? '. ' + ariaLabel : ''}`}" aria-current="${ifDefined(ariaToday)}" aria-pressed="${classes.selected}" data-day="${dayOfMonth}" class="${classMap(buttonClasses)}"> ${dayOfMonth} </button> </td> `);
          if (++weekDay % 7 === 0) {
            weeks.push(html` <tr> ${days.splice(0)} </tr> `);
          }
        }
        for (let i = 1; i <= daysAfterLast; i++) {
          days.push(html` <td class="day off future"> <button type="button" part="calendar-day-after-${i - 1}" aria-label="${nextMonth}" tabindex="-1"></button> </td> `);
          if (++weekDay % 7 === 0) {
            weeks.push(html` <tr> ${days.splice(0)} </tr> `);
          }
        }
        return weeks;
      }
    }, {
      kind: "method",
      key: "_calendarDirectionClick",
      value: function _calendarDirectionClick(e) {
        e.stopPropagation();
        const direction = e.currentTarget.classList.contains('cal-rgt') ? 1 : -1;
        this.navigateMonths(direction);
      }
    }, {
      kind: "method",
      key: "_mouseDownEventHandler",
      value: function _mouseDownEventHandler(e) {
        const node = e.target.closest('.day');
        if (!node) return;
        const isDisabled = node.classList.contains('disabled');
        if (isDisabled) {
          e.preventDefault();
        }
      }
    }, {
      kind: "method",
      key: "_clickEventHandler",
      value: function _clickEventHandler(e) {
        e.stopImmediatePropagation();
        this._preclick.emit(e);
        const node = e.target.closest('.day');
        if (node) {
          this.onClickDay(node);
        }
      }
    }, {
      kind: "method",
      key: "_keyChangeEventHandler",
      value: function _keyChangeEventHandler(e) {
        let days;
        switch (e.keyCode) {
          case Keys.ArrowLeft:
            days = -1;
            break;
          case Keys.ArrowRight:
            days = 1;
            break;
          case Keys.ArrowUp:
            days = -7;
            break;
          case Keys.ArrowDown:
            days = 7;
            break;
          case Keys.PageUp:
            days = numberOfDaysInMonth(this.current);
            break;
          case Keys.PageDown:
            {
              const date = dateCopy(this.current);
              date.setMonth(date.getMonth() - 1);
              days = -numberOfDaysInMonth(date);
              break;
            }
          case Keys.Home:
            days = daysWithinOneYearAfter(this.current);
            break;
          case Keys.End:
            days = -daysWithinOneYearBefore(this.current);
            break;
          case Keys.Escape:
            this._hide.emit();
            return false;
          default:
            return false;
        }
        e.preventDefault();
        e.stopImmediatePropagation();
        this.current = addDay(this.current, days);
        this.updateFocus = true;
        return false;
      }
    }, {
      kind: "method",
      key: "_monthChangeKeyHandler",
      value: function _monthChangeKeyHandler(e) {
        if (e.keyCode === Keys.Escape) {
          this._hide.emit();
          return false;
        }
      }
    }, {
      kind: "method",
      key: "_onFocusOut",
      value: function _onFocusOut(evt) {
        const relatedTarget = evt.relatedTarget;
        const isOffDay = !!evt.target.closest('.day.off');
        if (!this.shadowRoot.contains(relatedTarget) && !isOffDay && !this.updateFocus) {
          this._fullblur.emit();
        }
      }
    }, {
      kind: "method",
      key: "_getMonthLabel",
      value: function _getMonthLabel(month, fullYear) {
        if (month < 0) {
          month += 12;
          fullYear--;
        }
        if (month > 11) {
          month -= 12;
          fullYear++;
        }
        return this._monthsLong[month] + ' ' + fullYear;
      }
    }, {
      kind: "method",
      key: "_memoizeDayLabels",
      value: function _memoizeDayLabels() {
        const key = this.current.getMonth() + '-' + this.current.getFullYear() + '-' + this.locale;
        if (this._dayLabelsKey !== key) {
          this._dayLabels = fullDaysOfMonth(this.current, this.locale);
          this._dayLabelsKey = key;
        }
        return this._dayLabels;
      }
    }, {
      kind: "method",
      key: "getSelectedDate",
      value: function getSelectedDate(date, current) {
        if (isSameMonth(date, current)) {
          return date.getDate();
        }
        return DATE_NOT_SELECTED;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=calendar.js.map