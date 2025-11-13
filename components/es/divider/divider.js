import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatalComponent, register } from '../shared/base';
export let KatDivider = _decorate([register('kat-divider')], function (_initialize, _KatalComponent) {
  class KatDivider extends _KatalComponent {
    constructor() {
      super(KatDivider.observedAttributes);
      _initialize(this);
    }
  }
  return {
    F: KatDivider,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['variant'];
      }
    }, {
      kind: "get",
      key: "variant",
      value: function variant() {
        return this.getAttribute('variant') || 'athens';
      }
    }, {
      kind: "set",
      key: "variant",
      value: function variant(value) {
        this.setAttribute('variant', value);
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=divider.js.map