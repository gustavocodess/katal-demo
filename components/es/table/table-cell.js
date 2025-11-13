import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatTableCell = _decorate([register('kat-table-cell')], function (_initialize, _KatalComponent) {
  class KatTableCell extends _KatalComponent {
    constructor() {
      super(KatTableCell.observedAttributes);
      _initialize(this);
    }
  }
  return {
    F: KatTableCell,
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
        _get(_getPrototypeOf(KatTableCell.prototype), "connectedCallback", this).call(this);
        const parentRow = this.parentNode;
        if (!parentRow) return;
        const parentHead = parentRow.parentNode;
        const isHeader = parentHead && parentHead.tagName === 'KAT-TABLE-HEAD';
        this.setAttribute('role', isHeader ? 'columnheader' : 'cell');
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=table-cell.js.map