import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatTileGrid = _decorate([register('kat-tile-grid')], function (_initialize, _KatalComponent) {
  class KatTileGrid extends _KatalComponent {
    constructor() {
      super(KatTileGrid.observedAttributes);
      _initialize(this);
    }
  }
  return {
    F: KatTileGrid,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['grid-width'];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatTileGrid.prototype), "connectedCallback", this).call(this);
        this.render();
      }
    }, {
      kind: "get",
      key: "gridWidth",
      value: function gridWidth() {
        return this.getAttributeOrDefault('grid-width', '');
      }
    }, {
      kind: "set",
      key: "gridWidth",
      value: function gridWidth(value) {
        this.setAttribute('grid-width', value);
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        this.setAttribute('style', 'width:' + this.gridWidth);
      }
    }, {
      kind: "method",
      key: "attributeChangedCallback",
      value: function attributeChangedCallback() {
        this.render();
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=tile-grid.js.map