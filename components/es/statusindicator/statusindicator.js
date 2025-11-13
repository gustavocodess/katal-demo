import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import { ifNotNull } from '../utils/directives';
import getString from './strings';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./statusindicator.lit.css.js";
const ICON_MAP = {
  success: 'checkmark',
  error: 'danger',
  alert: 'warning',
  information: 'info-circle',
  pending: 'clock'
};
var StatusIndicatorVariants = function (StatusIndicatorVariants) {
  StatusIndicatorVariants[StatusIndicatorVariants["success"] = 0] = "success";
  StatusIndicatorVariants[StatusIndicatorVariants["error"] = 1] = "error";
  StatusIndicatorVariants[StatusIndicatorVariants["alert"] = 2] = "alert";
  StatusIndicatorVariants[StatusIndicatorVariants["information"] = 3] = "information";
  StatusIndicatorVariants[StatusIndicatorVariants["pending"] = 4] = "pending";
  StatusIndicatorVariants[StatusIndicatorVariants["loading"] = 5] = "loading";
  return StatusIndicatorVariants;
}(StatusIndicatorVariants || {});
function getIconStringForType(type, label) {
  return getString(`katal-statusindicator-${type}`, {
    label
  });
}
export let KatStatusindicator = _decorate([register('kat-statusindicator')], function (_initialize, _KatLitElement) {
  class KatStatusindicator extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatStatusindicator,
    d: [{
      kind: "field",
      decorators: [property({
        type: String
      })],
      key: "variant",
      value() {
        return 'success';
      }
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
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const icon = this.variant === 'loading' ? html`<kat-spinner class="spinner" aria-hidden="true"></kat-spinner>` : html` <kat-icon class="icon" aria-hidden="true" name="${ICON_MAP[this.variant]}"></kat-icon> `;
        const label = this.katAriaLabel ? this.katAriaLabel : this.label;
        const fullAriaLabel = getIconStringForType(this.variant, label);
        return html` <div class="wrapper" aria-label="${fullAriaLabel}" aria-live="polite"> <div class="icon__container"><slot name="icon">${icon}</slot></div> <span class="label" aria-hidden="true"><slot>${ifNotNull(this.label)}</slot></span> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=statusindicator.js.map