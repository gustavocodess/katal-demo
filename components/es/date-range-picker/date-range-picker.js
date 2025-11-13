import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property, query } from 'lit-element';
import { register, dateToStringConverter, event, KatLitMobileElement } from '../shared/base';
import { formInputMap } from '../utils/form-input-map';
import { ifNotNull } from '../utils/directives';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./date-range-picker.lit.css.js";
import getString from './strings';
export let KatDateRangePicker = _decorate([register('kat-date-range-picker')], function (_initialize, _KatLitMobileElement) {
  class KatDateRangePicker extends _KatLitMobileElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatDateRangePicker,
    d: [{
      kind: "field",
      decorators: [property({
        type: String,
        attribute: 'start-value',
        converter: dateToStringConverter
      })],
      key: "startValue",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: String,
        attribute: 'end-value',
        converter: dateToStringConverter
      })],
      key: "endValue",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'start-name'
      })],
      key: "startName",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'end-name'
      })],
      key: "endName",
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
      key: "locale",
      value() {
        return 'en-US';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'end-label'
      })],
      key: "endLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'start-label'
      })],
      key: "startLabel",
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
      value: void 0
    }, {
      kind: "field",
      decorators: [query('.start')],
      key: "startPicker",
      value: void 0
    }, {
      kind: "field",
      decorators: [query('.end')],
      key: "endPicker",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "get",
      key: "updateComplete",
      value: function updateComplete() {
        return _get(_getPrototypeOf(KatDateRangePicker.prototype), "updateComplete", this).then(() => Promise.all([this.startPicker.updateComplete, this.endPicker.updateComplete]));
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "_startDateChange",
      value: function _startDateChange(e) {
        e.stopImmediatePropagation();
        this.startValue = e.detail.value;
        this._change.emit(this._getRangeState());
      }
    }, {
      kind: "method",
      key: "_endDateChange",
      value: function _endDateChange(e) {
        e.stopImmediatePropagation();
        this.endValue = e.detail.value;
        this._change.emit(this._getRangeState());
      }
    }, {
      kind: "method",
      key: "_getRangeState",
      value: function _getRangeState() {
        const start = this.startPicker.dateValue;
        const end = this.endPicker.dateValue;
        return {
          startValue: this.startValue,
          endValue: this.endValue,
          startDate: start ? start.toISOString() : '',
          endDate: end ? end.toISOString() : ''
        };
      }
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'input',
        name: component => component.startName,
        isNeeded: component => !!component.startName,
        setup: (component, input) => {
          component.startValue && (input.value = `${component.startValue}`);
        }
      }, {
        tag: 'input',
        name: component => component.endName,
        isNeeded: component => !!component.endName,
        setup: (component, input) => {
          component.endValue && (input.value = `${component.endValue}`);
        }
      }])],
      key: "updated",
      value: function updated(changedProperties) {
        _get(_getPrototypeOf(KatDateRangePicker.prototype), "updated", this).call(this, changedProperties);
        if (changedProperties.has('startValue')) {
          this.startPicker.value = this.startValue;
        }
        if (changedProperties.has('endValue')) {
          this.endPicker.value = this.endValue;
        }
        if (changedProperties.has('getDateDecorationConfig')) {
          this.startPicker.getDateDecorationConfig = this.getDateDecorationConfig;
          this.endPicker.getDateDecorationConfig = this.getDateDecorationConfig;
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <kat-date-picker include-exportparts class="start" part="${ifNotNull(this.startName)}" locale="${ifNotNull(this.locale)}" label="${ifNotNull(this.startLabel)}" size="${this.size}" kat-aria-label="${ifNotNull(this.startLabel ? null : getString('kat_date_range_picker_start_date', null, this.locale))}" getDateDecorationConfig="${this.getDateDecorationConfig}" autocomplete="${ifNotNull(this.autocomplete)}" @change="${this._startDateChange}"></kat-date-picker> <kat-date-picker include-exportparts class="end" part="${ifNotNull(this.endName)}" locale="${ifNotNull(this.locale)}" label="${ifNotNull(this.endLabel)}" size="${this.size}" kat-aria-label="${ifNotNull(this.endLabel ? null : getString('kat_date_range_picker_end_date', null, this.locale))}" getDateDecorationConfig="${this.getDateDecorationConfig}" autocomplete="${ifNotNull(this.autocomplete)}" @change="${this._endDateChange}"></kat-date-picker> `;
      }
    }]
  };
}, KatLitMobileElement);
//# sourceMappingURL=date-range-picker.js.map