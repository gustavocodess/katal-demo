import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
class GridSelectionModule {
  constructor(grid) {
    _defineProperty(this, "grid", void 0);
    _defineProperty(this, "previousSelectionKeys", void 0);
    _defineProperty(this, "onRowSelected", () => {
      this.grid._selectedRows = this.grid.gridOptions.api.getSelectedNodes();
    });
    _defineProperty(this, "selectDisplayedRows", () => {
      if (this.grid.gridOptions.rowSelection === 'single' || this.grid.gridOptions.rowSelection === 'multiple') {
        this.grid.gridOptions.api.getRenderedNodes().forEach(node => {
          node.setSelected(true);
        });
      }
    });
    _defineProperty(this, "deselectAllRows", () => {
      this.grid.gridOptions.api.deselectAll();
      this.grid.querySelectorAll('.dg-group-checkbox').forEach(el => {
        el.setAttribute('checked', 'false');
        el.setAttribute('indeterminate', 'false');
      });
    });
    _defineProperty(this, "onSelectionChanged", event => {
      if (this.grid.editMode === 'bulk' && event.api.getSelectedNodes().length > 0) {
        this.grid.cancelBulkEdit();
      }
      if (this.selectionHasChanged(this.previousSelectionKeys, event.api.getSelectedRows())) {
        this.previousSelectionKeys = event.api.getSelectedRows().map(s => s[this.grid.primaryKeyField]);
        this.grid._selectionChanged.emit({
          selectedRows: event.api.getSelectedRows(),
          selectedNodes: event.api.getSelectedNodes()
        });
      }
    });
    this.grid = grid;
  }
  getGroupHtmlCheckbox(node) {
    return this.grid.querySelector(`.dg-group-checkbox[dg-group-id="${node.id}"]`);
  }
  handleNewRowsSelectionServerside() {
    this.grid.gridOptions.api.forEachNode(node => {
      this.getSelectedGroups().forEach(group => {
        if (node.parent.id === group.id) {
          if (group.isSelected()) {
            node.setSelected(true);
            this.getGroupHtmlCheckbox(node)?.setAttribute('checked', 'true');
          } else {
            node.setSelected(false);
            this.getGroupHtmlCheckbox(node)?.setAttribute('checked', 'false');
          }
        }
      });
    });
  }
  getSelectedGroups() {
    return this.grid.gridOptions.api.getRenderedNodes().filter(node => node.group && node.isSelected());
  }
  selectionHasChanged(previousSelectionKeys, currSelection) {
    if (!previousSelectionKeys) {
      return true;
    }
    const prevSelectionHash = previousSelectionKeys.join('');
    const currSelectionHash = currSelection.map(s => s[this.grid.primaryKeyField]).join('');
    return prevSelectionHash !== currSelectionHash;
  }
}
export { GridSelectionModule };
//# sourceMappingURL=grid-selection-module.js.map