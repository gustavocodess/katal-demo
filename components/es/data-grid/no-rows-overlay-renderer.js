import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
class CustomNoRowsOverlay {
  constructor() {
    _defineProperty(this, "eGui", void 0);
  }
  init(params) {
    this.eGui = document.createElement('div');
    const {
      filterModule,
      noFilteredResultsMessage,
      noResultsMessage
    } = params;
    if (filterModule.isFilterApplied()) {
      this.eGui.innerHTML = `<span class="no-filtered-results-message">${noFilteredResultsMessage}</span>`;
    } else {
      this.eGui.innerHTML = `<span class="no-results-message">${noResultsMessage}</span>`;
    }
  }
  refresh() {
    return false;
  }
  getGui() {
    return this.eGui;
  }
}
export { CustomNoRowsOverlay };
//# sourceMappingURL=no-rows-overlay-renderer.js.map