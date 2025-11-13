import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
class BaseCellRenderer {
  constructor() {
    _defineProperty(this, "eGui", void 0);
  }
  init(params) {
    this.eGui = document.createElement('div');
    if (!params.node.data) return;
    this.eGui.setAttribute('part', 'base-cell-renderer');
    if (params.renderCustomContent) {
      params.renderCustomContent(this.eGui, params.node.data, params.node.rowIndex);
    }
  }
  getGui() {
    return this.eGui;
  }
  refresh() {
    return true;
  }
}
export { BaseCellRenderer };
//# sourceMappingURL=base-cell-renderer.js.map