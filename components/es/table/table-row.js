import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatTableRow = _decorate([register('kat-table-row')], function (_initialize, _KatalComponent) {
  class KatTableRow extends _KatalComponent {
    constructor() {
      super(KatTableRow.observedAttributes);
      _initialize(this);
    }
  }
  return {
    F: KatTableRow,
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
        _get(_getPrototypeOf(KatTableRow.prototype), "connectedCallback", this).call(this);
        this.setAttribute('role', 'row');
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=table-row.js.map