import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./progressbar.lit.css.js";
export let KatProgressbar = _decorate([register('kat-progressbar')], function (_initialize, _KatLitElement) {
  class KatProgressbar extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatProgressbar,
    d: [{
      kind: "field",
      decorators: [property({
        type: Number
      })],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'primary';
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
      key: "_normalizedProgress",
      value: function _normalizedProgress() {
        let progress = parseFloat(this.value);
        if (isNaN(progress) || progress < 0) {
          progress = 0;
        }
        if (progress > 100) {
          progress = 100;
        }
        return progress;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const progress = this._normalizedProgress();
        const label = this.label;
        const labelEl = label ? html`<div class="label">${label}</div>` : nothing;
        const progressEl = progress ? html`<div class="meter" style="${`width: ${progress}%`}"></div>` : nothing;
        return html` ${labelEl} <div class="wrapper"> <div class="bar">${progressEl}</div> <span class="percent">${progress}%</span> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=progressbar.js.map