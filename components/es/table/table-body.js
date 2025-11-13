import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatTableBody = _decorate([register('kat-table-body')], function (_initialize, _KatalComponent) {
  class KatTableBody extends _KatalComponent {
    constructor() {
      super(KatTableBody.observedAttributes);
      _initialize(this);
    }
  }
  return {
    F: KatTableBody,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return [];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatTableBody.prototype), "connectedCallback", this).call(this);
        this.setAttribute('role', 'rowgroup');
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=table-body.js.map