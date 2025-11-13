import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatTable = _decorate([register('kat-table')], function (_initialize, _KatalComponent) {
  class KatTable extends _KatalComponent {
    constructor() {
      super(KatTable.observedAttributes);
      _initialize(this);
    }
  }
  return {
    F: KatTable,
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
        _get(_getPrototypeOf(KatTable.prototype), "connectedCallback", this).call(this);
        this.setAttribute('role', 'table');
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=table.js.map