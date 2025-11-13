class DetailCellRenderer {
  init(params) {
    this.eGui = document.createElement('div');
    if (!params.katDataGrid.detailRenderer) return;
    const el = params.katDataGrid.detailRenderer(params);
    if (typeof el === 'object') {
      this.eGui.append(el);
    } else {
      this.eGui.innerHTML = el;
    }
  }
  getGui() {
    return this.eGui;
  }
}
export { DetailCellRenderer };
//# sourceMappingURL=detail-cell-renderer.js.map