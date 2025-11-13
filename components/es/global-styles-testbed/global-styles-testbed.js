import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitElement, register } from '../shared/base';
export let KatGlobalStylesTestbed = _decorate([register('kat-global-styles-testbed')], function (_initialize, _KatLitElement) {
  class KatGlobalStylesTestbed extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatGlobalStylesTestbed,
    d: []
  };
}, KatLitElement);
//# sourceMappingURL=global-styles-testbed.js.map