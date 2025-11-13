import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
export class DataGridConfigurationBuilder {
  constructor(dataGrid) {
    _defineProperty(this, "dataGrid", void 0);
    _defineProperty(this, "columns", []);
    _defineProperty(this, "server", void 0);
    _defineProperty(this, "agGridOptionValues", void 0);
    _defineProperty(this, "isRowEditableCondition", void 0);
    _defineProperty(this, "actionColumnRenderer", null);
    _defineProperty(this, "saveOnExit", false);
    _defineProperty(this, "primaryKeyField", void 0);
    _defineProperty(this, "enableRowEdit", false);
    _defineProperty(this, "isRowDisabledCondition", void 0);
    this.dataGrid = dataGrid;
  }
  configure(required = {
    columns: null
  }) {
    this.primaryKeyField = required.primaryKeyField;
    this.columns = required.columns;
    if (required.server) {
      this.server = required.server;
    }
    if (!required.columns) {
      throw new Error('Columns must be defined');
    }
    const _apply = () => {
      this.dataGrid.applyConfig({
        primaryKeyField: this.primaryKeyField,
        columns: this.columns,
        server: this.server ? this.server : undefined,
        isRowEditableCondition: this.isRowEditableCondition,
        saveOnExit: this.saveOnExit,
        actionColumnRenderer: this.actionColumnRenderer,
        enableRowEdit: this.enableRowEdit,
        isRowDisabledCondition: this.isRowDisabledCondition,
        agGridOptionValues: this.agGridOptionValues
      });
    };
    const _agGridOptionValues = agGridOptionValues => {
      this.agGridOptionValues = agGridOptionValues;
      return {
        apply: _apply
      };
    };
    const builder = {
      enableRowEditing: ({
        isRowEditableCondition,
        saveOnExit = false
      } = {
        saveOnExit: false
      }) => {
        if (isRowEditableCondition) {
          this.isRowEditableCondition = isRowEditableCondition;
        }
        this.enableRowEdit = true;
        this.saveOnExit = saveOnExit;
        delete builder.enableRowEditing;
        return builder;
      },
      disabledRows: isRowDisabledCondition => {
        this.isRowDisabledCondition = isRowDisabledCondition;
        delete builder.disabledRows;
        return builder;
      },
      actionColumnRenderer: actionColumnRenderer => {
        this.actionColumnRenderer = actionColumnRenderer;
        delete builder.actionColumnRenderer;
        return builder;
      },
      agGridOptionValues: _agGridOptionValues,
      apply: _apply
    };
    return builder;
  }
}
//# sourceMappingURL=data-grid-configuration-builder.js.map