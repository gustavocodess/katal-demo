import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, property, state } from 'lit-element';
import { classMap } from 'lit-html/directives/class-map';
import { set, get, cloneDeep, debounce } from 'lodash';
import { Grid, LicenseManager } from '@amzn/ag-grid-enterprise';
import baseStyles from "../shared/base/base.lit.css.js";
import { event, KatLitElement, register } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import _styles from "./data-grid.lit.css.js";
import './actionBar/action-bar';
import './filter/filter';
import { _Emitter, _stringToArray, _stringToBoolean, _stringToNumber } from './utils';
import { DataGridConfigurationBuilder } from './data-grid-configuration-builder';
import { ActionColumnRenderer } from './action-column-renderer';
import { SelectionActionBarHandler } from './actionBar/selection-action-bar-handler';
import { EditActionBarHandler } from './actionBar/edit-action-bar-handler';
import { BaseCellRenderer } from './base-cell-renderer';
import { GridFilterModule } from './grid-filter-module';
import { GridSelectionModule } from './grid-selection-module';
import { CLASS_NAME, DEFAULT_GRID_OPTIONS, DEFAULT_COL_DEF, ACTION_COLUMN_ID } from './constants';
import getString, { strings } from './strings';
import { AutoWidthAdjustingCellRenderer } from './auto-width-adjusting-cell-renderer';
const GENERATED_UNIQUE_KEY_FIELD = '_dg__id';
export const PAGINATION_PREFIX_CLASS = 'kat-data-grid-pagination-label';
export let KatDataGrid = _decorate([register('kat-data-grid')], function (_initialize, _KatLitElement) {
  class KatDataGrid extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatDataGrid,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_grid",
      value: void 0
    }, {
      kind: "field",
      key: "_gridContainer",
      value: void 0
    }, {
      kind: "field",
      key: "_primaryKeyField",
      value: void 0
    }, {
      kind: "field",
      key: "_pageSize",
      value: void 0
    }, {
      kind: "field",
      key: "_resultsPerPageOptions",
      value: void 0
    }, {
      kind: "field",
      key: "_rowEditDone",
      value() {
        return new _Emitter();
      }
    }, {
      kind: "field",
      key: "_bulkEditDone",
      value() {
        return new _Emitter();
      }
    }, {
      kind: "field",
      key: "_paginationPrefixElement",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_resultsPerPageDropdown",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_paginationGtpInputElement",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_goToPageElement",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_isDestroyed",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_actionColumnConfig",
      value() {
        return {
          flex: 0,
          colId: ACTION_COLUMN_ID,
          headerName: getString('dg-action-column'),
          lockPosition: 'right',
          field: 'value',
          headerClass: 'sr-only',
          cellRenderer: ActionColumnRenderer,
          filter: false,
          cellRendererParams: {
            isRowEditingEnabled: () => this.isRowEditingEnabled(),
            getOptions: () => ({
              primaryKeyField: this.primaryKeyField,
              onEditRow: this.editRow,
              onCancelRow: this.cancelRowEdit,
              onSaveRow: this.saveRowEdit,
              customRenderer: this.actionColumnRenderer,
              isRowDisabled: this.isRowDisabled,
              isRowEditable: this.isRowEditable
            })
          }
        };
      }
    }, {
      kind: "field",
      key: "_actionBarIntersectionObserver",
      value() {
        return new IntersectionObserver(([entry]) => {
          const actionBar = this.shadowRoot.querySelector(`.${CLASS_NAME.ACTION_BAR_CONTAINER}`);
          if (!actionBar) return;
          if (!entry.isIntersecting || window.innerHeight - this.getBoundingClientRect().bottom < 0) {
            actionBar.classList.add('float');
          } else {
            actionBar.classList.remove('float');
          }
        }, {
          root: null,
          threshold: [1],
          rootMargin: '-1px'
        });
      }
    }, {
      kind: "get",
      key: "gridContainer",
      value: function gridContainer() {
        if (!this._gridContainer) {
          this._gridContainer = document.createElement('div');
          this._gridContainer.setAttribute('slot', 'grid-container');
        }
        if (!this.contains(this._gridContainer)) {
          this.appendChild(this._gridContainer);
        }
        return this._gridContainer;
      }
    }, {
      kind: "get",
      key: "agGridOptions",
      value: function agGridOptions() {
        return this.gridOptions;
      }
    }, {
      kind: "get",
      decorators: [property({
        attribute: 'primary-key-field',
        type: String
      })],
      key: "primaryKeyField",
      value: function primaryKeyField() {
        return this._primaryKeyField ?? GENERATED_UNIQUE_KEY_FIELD;
      }
    }, {
      kind: "set",
      key: "primaryKeyField",
      value: function primaryKeyField(value) {
        const oldValue = this._primaryKeyField;
        this._primaryKeyField = value;
        this.requestUpdate('primaryKeyField', oldValue);
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'client-side-data',
        type: Boolean
      })],
      key: "clientSideData",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'always-auto-size-columns',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "alwaysAutoSizeColumns",
      value: void 0
    }, {
      kind: "get",
      decorators: [property({
        attribute: 'page-size',
        reflect: true,
        type: Number
      })],
      key: "pageSize",
      value: function pageSize() {
        if (typeof this._pageSize === 'number' && this.resultsPerPageOptions.includes(this._pageSize)) {
          return this._pageSize;
        }
        const middleIndex = Math.floor(this.resultsPerPageOptions.length / 2);
        return this.resultsPerPageOptions[middleIndex];
      }
    }, {
      kind: "set",
      key: "pageSize",
      value: function pageSize(value) {
        const oldValue = this.pageSize;
        this._pageSize = value;
        if (!this.resultsPerPageOptions.includes(value)) {
          console.warn(`pageSize must be a value in resultsPerPageOptions. \`resultsPerPageOptions\` did not include value \`${value}\` .`);
        }
        this.requestUpdate('pageSize', oldValue);
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'debug',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "isDebugMode",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'action-col-min-width',
        reflect: true,
        type: Number
      })],
      key: "actionColMinWidth",
      value() {
        return 350;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'license-key',
        type: String
      })],
      key: "licenseKey",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "gridConfigurationBuilder",
      value() {
        return new DataGridConfigurationBuilder(this);
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'no-results-message'
      })],
      key: "noResultsMessage",
      value() {
        return getString('dg-no-data');
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'no-filtered-results-message'
      })],
      key: "noFilteredResultsMessage",
      value() {
        return getString('dg-no-search-results');
      }
    }, {
      kind: "field",
      decorators: [property({
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "pagination",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        reflect: true,
        attribute: 'indefinite-results-size',
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "indefiniteResultsSize",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'pagination-prefix'
      })],
      key: "paginationPrefix",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'search',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "enableSearch",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: true,
        type: Array
      })],
      key: "columns",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'total-row-count',
        type: Number
      })],
      key: "totalRowCount",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Number,
        attribute: 'total-row-count-after-filter'
      })],
      key: "totalRowCountAfterFilter",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'auto-height',
        reflect: true,
        type: Boolean,
        converter: _stringToBoolean
      })],
      key: "autoHeight",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'is-loading',
        reflect: true,
        type: Boolean,
        converter: _stringToBoolean
      })],
      key: "isLoading",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'loading-text',
        reflect: true,
        type: String
      })],
      key: "loadingText",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'height'
      })],
      key: "height",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'width'
      })],
      key: "width",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'show-search-drop-down',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "showSearchDropDown",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'bulk-edit',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "bulkEdit",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'row-edit',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "rowEdit",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'master-detail',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "masterDetail",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'detail-row-height',
        reflect: true,
        converter: _stringToNumber,
        type: Number
      })],
      key: "detailRowHeight",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'auto-filter-row-count',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "autoFilterRowCount",
      value() {
        return true;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'all-filter',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "showAllFilterButton",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'row-data',
        type: Array
      })],
      key: "rowData",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "server",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        reflect: true
      })],
      key: "selection",
      value() {
        return 'none';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'search-options',
        type: Array
      })],
      key: "searchOptions",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'search-term'
      })],
      key: "searchTerm",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'search-placeholder'
      })],
      key: "searchPlaceholder",
      value: void 0
    }, {
      kind: "get",
      decorators: [property({
        attribute: false
      })],
      key: "gridOptions",
      value: function gridOptions() {
        return this._gridOptions;
      }
    }, {
      kind: "set",
      key: "gridOptions",
      value: function gridOptions(incomingOptions) {
        const {
          api,
          columnApi,
          ...rest
        } = incomingOptions;
        Object.assign(this._gridOptions, rest);
        this.requestUpdate('gridOptions');
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: false,
        type: Promise
      })],
      key: "gridReady",
      value() {
        return new Promise(resolve => this.addEventListener('gridReady', () => resolve(this.gridOptions)));
      }
    }, {
      kind: "get",
      decorators: [property({
        attribute: 'results-per-page-options',
        reflect: true,
        type: [Number],
        converter: _stringToArray
      })],
      key: "resultsPerPageOptions",
      value: function resultsPerPageOptions() {
        return this._resultsPerPageOptions || [10, 25, 50, 100];
      }
    }, {
      kind: "set",
      key: "resultsPerPageOptions",
      value: function resultsPerPageOptions(value) {
        const oldValue = this.resultsPerPageOptions;
        this._resultsPerPageOptions = value;
        this.requestUpdate('resultsPerPageOptions', oldValue);
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'additional-filter',
        reflect: true,
        converter: _stringToBoolean,
        type: Boolean
      })],
      key: "additionalFilter",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "actionColumnRenderer",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "advancedFilterRenderer",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "isRowEditable",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "isRowDisabled",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: false
      })],
      key: "saveOnExit",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "editMode",
      value() {
        return 'inactive';
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "_selectedRows",
      value() {
        return [];
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "actionBarWidth",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "currentPage",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "filterIsPresent",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "displayedRowCount",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "selectedSearchOption",
      value() {
        return undefined;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "serverSideSearchApplied",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "changedRows",
      value() {
        return {};
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "originalRows",
      value() {
        return {};
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "toolPanelVisible",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [event('gridReady', false)],
      key: "_dataGridReady",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('selectionChanged', false)],
      key: "_selectionChanged",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('filtersCleared', false)],
      key: "_filtersCleared",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('customFilterChanged', false)],
      key: "_customFilterChanged",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('rowsEdited', false)],
      key: "_rowsEdited",
      value: void 0
    }, {
      kind: "field",
      key: "filterModule",
      value() {
        return new GridFilterModule(this);
      }
    }, {
      kind: "field",
      key: "selectionModule",
      value() {
        return new GridSelectionModule(this);
      }
    }, {
      kind: "method",
      key: "applyCustomFilter",
      value: function applyCustomFilter(filterName, callBack = undefined) {
        this.filterModule.externalFilterStore[filterName] = callBack;
        this.filterModule.applyCurrentFilterInStore();
      }
    }, {
      kind: "method",
      key: "applySingleCustomFilter",
      value: function applySingleCustomFilter(filterName, callBack) {
        this.filterModule.externalFilterStore = {
          [filterName]: callBack
        };
        this.filterModule.applyCurrentFilterInStore();
      }
    }, {
      kind: "method",
      key: "applyConfig",
      value: function applyConfig({
        primaryKeyField,
        columns,
        isRowEditableCondition,
        server,
        enableRowEdit = false,
        saveOnExit,
        actionColumnRenderer,
        isRowDisabledCondition,
        agGridOptionValues
      }) {
        if (primaryKeyField) {
          this.primaryKeyField = primaryKeyField;
        }
        if (actionColumnRenderer) {
          this.actionColumnRenderer = actionColumnRenderer;
        }
        this.rowEdit = enableRowEdit ? enableRowEdit : this.rowEdit;
        this.saveOnExit = saveOnExit;
        this.saveOnExit = saveOnExit;
        this.isRowEditable = isRowEditableCondition;
        this.isRowDisabled = isRowDisabledCondition;
        if (agGridOptionValues) {
          this.gridOptions = agGridOptionValues;
        }
        if (server) {
          this.setServerSideServer(server);
        }
        this.columns = columns;
      }
    }, {
      kind: "field",
      key: "clearAllCustomFilters",
      value() {
        return this.filterModule.clearAllCustomFilters;
      }
    }, {
      kind: "field",
      key: "clearCustomFilters",
      value() {
        return this.filterModule.clearCustomFilters;
      }
    }, {
      kind: "field",
      key: "clearCustomFilter",
      value() {
        return this.filterModule.clearCustomFilter;
      }
    }, {
      kind: "method",
      key: "getSelections",
      value: function getSelections() {
        const {
          api
        } = this.gridOptions;
        if (!api) return [];
        const data = api.getSelectedRows();
        return data.map(data => ({
          data: data.data
        }));
      }
    }, {
      kind: "method",
      key: "setAdvancedFilterRenderer",
      value: function setAdvancedFilterRenderer(arg) {
        this.advancedFilterRenderer = arg;
      }
    }, {
      kind: "method",
      key: "setRowData",
      value: function setRowData(rowData, manuallyTurnOffLoading) {
        if (manuallyTurnOffLoading) {
          this.isLoading = false;
        }
        this.rowData = rowData;
      }
    }, {
      kind: "method",
      key: "setServerSideServer",
      value: async function setServerSideServer(server) {
        const {
          api
        } = await this.gridReady;
        api.setServerSideDatasource(this._createDatasource(server));
      }
    }, {
      kind: "method",
      key: "setTotalRowCount",
      value: function setTotalRowCount(count) {
        this.totalRowCount = count;
      }
    }, {
      kind: "method",
      key: "setFilteredRowCount",
      value: function setFilteredRowCount(count) {
        this.totalRowCountAfterFilter = count;
      }
    }, {
      kind: "field",
      key: "selectDisplayedRows",
      value() {
        return this.selectionModule.selectDisplayedRows;
      }
    }, {
      kind: "field",
      key: "isRowEditingEnabled",
      value() {
        return () => {
          const {
            api
          } = this.gridOptions;
          if (!api) return false;
          return !!(this.rowEdit && this.columns?.some(c => 'editable' in c && c.editable));
        };
      }
    }, {
      kind: "field",
      key: "editRow",
      value() {
        return async node => {
          const {
            api
          } = await this.gridReady;
          this.editMode = 'row';
          try {
            const editableColumns = this.columns?.filter(c => !!c.editable && !c.hide && !c.rowGroup);
            if (!editableColumns?.length) return;
            const lastEditableColumn = editableColumns[editableColumns.length - 1];
            const rowIndex = api.getRowNode(node.id)?.rowIndex;
            if (typeof rowIndex !== 'number') return;
            api.startEditingCell({
              rowIndex,
              colKey: lastEditableColumn.field
            });
            const {
              cellEditRequests,
              type
            } = await this._rowEditingStopped(node.id);
            if (type === 'cancelled') return;
            if (type !== 'saved' && !this.saveOnExit) return;
            const newData = cellEditRequests.reduce((acc, {
              colDef,
              newValue
            }) => {
              const {
                field
              } = colDef;
              if (!field) return acc;
              const oldValue = get(node.data, field);
              if (oldValue === newValue) return acc;
              return set(cloneDeep(acc), field, newValue);
            }, node.data);
            if (newData === node.data) return;
            node.setData(newData);
            this._rowsEdited.emit({
              changedRows: {
                [node.id]: newData
              }
            });
          } finally {
            this.editMode = 'inactive';
          }
        };
      }
    }, {
      kind: "field",
      key: "saveRowEdit",
      value() {
        return async rowId => {
          const {
            api
          } = await this.gridReady;
          this._rowEditDone.emit({
            rowId,
            type: 'saved'
          });
          api.stopEditing();
        };
      }
    }, {
      kind: "field",
      key: "cancelRowEdit",
      value() {
        return async rowId => {
          const {
            api
          } = await this.gridReady;
          this._rowEditDone.emit({
            rowId,
            type: 'cancelled'
          });
          api.stopEditing();
        };
      }
    }, {
      kind: "field",
      key: "editBulk",
      value() {
        return async () => {
          const {
            api,
            columnApi
          } = await this.gridReady;
          if (this.editMode === 'bulk') return;
          this.editMode = 'bulk';
          const snapshots = {};
          const changeTracker = {};
          const handleCellEditRequest = ({
            node,
            column,
            colDef,
            newValue
          }) => {
            const {
              field
            } = colDef;
            if (!field) {
              console.warn('Found a colDef without a field. This is not supported.');
              return;
            }
            if (!(node.id in snapshots)) {
              snapshots[node.id] = cloneDeep(node.data);
            }
            const columnId = column.getId();
            const rowId = node.id;
            const path = JSON.stringify([rowId, columnId]);
            changeTracker[path] = newValue;
            node.setDataValue(columnId, newValue);
          };
          try {
            this.selectionModule.deselectAllRows();
            columnApi.setColumnVisible(ACTION_COLUMN_ID, false);
            api.refreshCells({
              force: true,
              columns: [ACTION_COLUMN_ID]
            });
            api.addEventListener('cellEditRequest', handleCellEditRequest);
            const result = await this._bulkEditFinished();
            if (result === 'saved') {
              const changedRows = Object.entries(changeTracker).reduce((acc, [path, newValue]) => {
                const [rowId, columnId] = JSON.parse(path);
                const {
                  field
                } = columnApi.getColumn(columnId).getColDef();
                const snapshot = snapshots[rowId];
                const oldValue = get(snapshot, field);
                if (newValue === oldValue) return acc;
                acc[rowId] = set(cloneDeep(acc[rowId] ?? snapshot), field, newValue);
                return acc;
              }, {});
              this._rowsEdited.emit({
                changedRows
              });
            } else {
              for (const path of Object.keys(changeTracker)) {
                const [rowId] = JSON.parse(path);
                if (rowId in snapshots) {
                  api.getRowNode(rowId).setData(snapshots[rowId]);
                }
              }
            }
          } finally {
            this.editMode = 'inactive';
            api.removeEventListener('cellEditRequest', handleCellEditRequest);
            columnApi.setColumnVisible(ACTION_COLUMN_ID, true);
            api.refreshCells({
              force: true,
              columns: [ACTION_COLUMN_ID]
            });
          }
        };
      }
    }, {
      kind: "field",
      key: "cancelBulkEdit",
      value() {
        return () => this._bulkEditDone.emit('cancelled');
      }
    }, {
      kind: "field",
      key: "saveBulkEdit",
      value() {
        return () => this._bulkEditDone.emit('saved');
      }
    }, {
      kind: "method",
      key: "isRowGroupPresent",
      value: function isRowGroupPresent() {
        return !!this.columns?.some(c => 'rowGroup' in c && c.rowGroup);
      }
    }, {
      kind: "field",
      key: "handlePaginationChanged",
      value() {
        return ({
          api,
          newPage
        }) => {
          if (!this.clientSideData && this.editMode === 'bulk' && newPage) {
            this.cancelBulkEdit();
          }
          this.currentPage = api.paginationGetCurrentPage() + 1;
        };
      }
    }, {
      kind: "field",
      key: "handleFilterChanged",
      value() {
        return ({
          api
        }) => {
          if (this.clientSideData) {
            if (this.isLoading) {
              api.showLoadingOverlay();
            } else {
              if (api.getRenderedNodes().length) {
                api.hideOverlay();
              } else {
                api.showNoRowsOverlay();
              }
            }
          }
          if (this.autoFilterRowCount) this._recalculateFilteredRowCount();
          this.filterModule.handleAdvancedFilterVisual(this);
          if (!this.clientSideData) api.refreshServerSide();
        };
      }
    }, {
      kind: "field",
      key: "handleDisplayedRowsChanged",
      value() {
        return () => {
          const {
            api
          } = this.gridOptions;
          if (!api) return;
          this.displayedRowCount = api.getRenderedNodes().length;
          if (this.autoFilterRowCount) this._recalculateFilteredRowCount();
          this.selectionModule.handleNewRowsSelectionServerside();
        };
      }
    }, {
      kind: "field",
      key: "handleGridReady",
      value() {
        return ({
          api
        }) => {
          const event = {
            configurationBuilder: new DataGridConfigurationBuilder(this),
            api
          };
          this._dataGridReady.emit(event);
        };
      }
    }, {
      kind: "field",
      key: "getQuickFilterText",
      value() {
        return ({
          colDef,
          value
        }) => {
          if (this.selectedSearchOption) {
            if (colDef.field === this.selectedSearchOption) {
              return value;
            }
            return '';
          }
          return value;
        };
      }
    }, {
      kind: "field",
      key: "getRowId",
      value() {
        return ({
          data
        }) => data[this.primaryKeyField];
      }
    }, {
      kind: "field",
      key: "handleVirtualColumnsChanged",
      value() {
        return debounce(({
          columnApi
        }) => {
          if (!this.alwaysAutoSizeColumns) return;
          columnApi.autoSizeColumns(columnApi.getAllDisplayedColumns(), true);
        }, 100);
      }
    }, {
      kind: "field",
      key: "handleFirstDataRendered",
      value() {
        return async ({
          columnApi,
          api
        }) => {
          for (let i = 0; i < 5; i++) {
            await new Promise(resolve => requestAnimationFrame(resolve));
          }
          if (this._isDestroyed) return;
          if (this.alwaysAutoSizeColumns) {
            columnApi.autoSizeAllColumns(true);
          } else {
            api.sizeColumnsToFit();
          }
        };
      }
    }, {
      kind: "field",
      key: "handleToolPanelVisibleChanged",
      value() {
        return ({
          api
        }) => {
          this.toolPanelVisible = api.isToolPanelShowing();
        };
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        if (this.licenseKey) {
          LicenseManager.setLicenseKey(this.licenseKey);
        }
        _get(_getPrototypeOf(KatDataGrid.prototype), "firstUpdated", this).call(this);
        this._actionBarIntersectionObserver.observe(this.shadowRoot.querySelector(`.${CLASS_NAME.ACTION_BAR_CONTAINER}`));
      }
    }, {
      kind: "method",
      key: "renderControlBar",
      value: function renderControlBar() {
        let displayedSearchOptions;
        if (this.searchOptions) {
          displayedSearchOptions = this.searchOptions.map(opt => ({
            name: opt,
            value: opt
          }));
        } else {
          displayedSearchOptions = this.columns?.filter(col => col.colId !== ACTION_COLUMN_ID).map(col => ({
            name: col.headerName ? col.headerName : col.field,
            value: col.field
          })) || [];
        }
        displayedSearchOptions.unshift({
          name: getString('dg-all'),
          value: 'all'
        });
        const slots = checkSlots(this);
        const hasContent = !this.filterModule.isFilterBarEmpty(this) || this.bulkEdit || slots['custom-controls'] || this.showAllFilterButton;
        if (!hasContent) return null;
        return html`<div class="${CLASS_NAME.CONTROL_BAR_CONTAINER}"> ${this.filterModule?.isFilterBarEmpty(this) ? null : html`<div class="filters-container"> <kat-data-grid-filter @search-term-changed="${this.filterModule.handleSearch}" @clear-all-filter-search="${this.filterModule.handleClearAllFilterAndSearch}" .additionalFilter="${this.additionalFilter}" .clientSideData="${this.clientSideData}" .showSearchDropDown="${this.showSearchDropDown}" .totalRowCount="${this.totalRowCount}" .totalRowCountAfterFilter="${this.totalRowCountAfterFilter}" .enableSearch="${this.enableSearch}" .isFilterApplied="${this.filterModule.isFilterApplied()}" .advancedFilterRenderer="${this.advancedFilterRenderer}" .katDataGrid="${this}" .appendAdvancedFilterComponents="${this.filterModule.appendAdvancedFilterComponents}" .searchOptions="${displayedSearchOptions}" .searchTerm="${this.searchTerm}" .searchPlaceholder="${this.searchPlaceholder}"> <slot name="filter" slot="filter" @slotchange="${this.requestUpdate.bind(this)}"></slot> </kat-data-grid-filter> </div>`} <div class="custom-controls-container"> ${this.showAllFilterButton ? html` <div class="all-filter-button"> <kat-button @click="${this.filterModule.handleAllFilterButtonClicked}" variant="utility" part="all-filters-button"> <span class="all-filters-content"> <kat-icon name="all_filters" size="tiny" slot="icon"></kat-icon> <span>${getString('dg-all-filters')}</span> </span> </kat-button> </div>` : null} ${this.bulkEdit ? html` <div class="static-buttons"> <kat-button class="${classMap({
          'bulk-edit': true,
          'with-custom-controls': slots['customControls']
        })}" label="${getString('dg-bulk-edit')}" .disabled="${this.editMode === 'row'}" @click="${this.editBulk}" part="bulk-edit-button"></kat-button> </div> ` : null} <slot name="custom-controls"></slot> </div> </div>`;
      }
    }, {
      kind: "method",
      key: "renderActionBar",
      value: function renderActionBar() {
        return html` <span class="${CLASS_NAME.ACTION_BAR_CONTAINER}"> ${this.editMode === 'bulk' ? html` <kat-data-grid-action-bar .handler="${new EditActionBarHandler()}" @cancel-bulk-edit="${this.cancelBulkEdit}" @save-bulk-edit="${this.saveBulkEdit}"></kat-data-grid-action-bar> ` : null} ${this._selectedRows?.length && this.selection === 'multi' ? html` <kat-data-grid-action-bar class="selection-action-bar" .handler="${new SelectionActionBarHandler(this._selectedRows.length)}" @action-bar-closed="${this.selectionModule.deselectAllRows}"> <slot name="selection-actionbar" slot="selection-actionbar"></slot> </kat-data-grid-action-bar> ` : null} </span> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        this._updateAgGridContainer();
        return html` <div class="kat-data-grid-container"> ${this.renderControlBar()} <slot name="grid-container"></slot> ${this.renderActionBar()} </div> `;
      }
    }, {
      kind: "method",
      key: "updated",
      value: async function updated(changedProperties) {
        if (!this._grid) {
          if (changedProperties.has('gridOptions') || changedProperties.has('columns')) {
            this._grid = new Grid(this.gridContainer, this.gridOptions);
            this._appendPaginationComponent();
            await this.gridReady;
          } else {
            return;
          }
        }
        let {
          api
        } = this.gridOptions;
        if (!api) {
          const readyResponse = await this.gridReady;
          api = readyResponse.api;
        }
        if (changedProperties.has('alwaysAutoSizeColumns')) {
          this._autoSizeColumns();
        }
        if (changedProperties.has('advancedFilterRenderer')) {
          this.filterModule.appendFiltersInSideBar();
        }
        if (changedProperties.has('pageSize') && this._resultsPerPageDropdown) {
          this._resultsPerPageDropdown.setAttribute('value', this.pageSize.toString());
          api.paginationSetPageSize(0);
        }
        if (changedProperties.has('server')) {
          this.setServerSideServer(this.server);
        }
        if (changedProperties.has('rowData')) {
          if (this.rowData === undefined) {
            api.showLoadingOverlay();
          }
          if (this.rowData && this.clientSideData) {
            this._updateAgGridClientRowData(this.rowData);
          }
        }
        if (changedProperties.has('isLoading')) {
          if (this.isLoading) {
            api.showLoadingOverlay();
          } else {
            if (this.rowData?.length) {
              api.hideOverlay();
            }
            if (this.rowData && this.clientSideData && !changedProperties.has('rowData')) {
              this._updateAgGridClientRowData(this.rowData);
            }
          }
        }
        if (changedProperties.has('currentPage') && typeof this.currentPage === 'number') {
          api.paginationGoToPage(this.currentPage - 1);
        }
        if (changedProperties.has('columns') || changedProperties.has('actionColumnRenderer') || changedProperties.has('actionColMinWidth')) {
          if (this.columns) {
            this._normalizeColumns(this.columns);
          }
          api.setColumnDefs(this.columns);
        }
        if (changedProperties.has('paginationPrefix')) {
          if (!this._paginationPrefixElement) {
            this._appendPaginationComponent();
          }
          if (this._paginationPrefixElement) {
            this._paginationPrefixElement.textContent = this.paginationPrefix ?? '';
          }
        }
        if (changedProperties.has('resultsPerPageOptions') && this._resultsPerPageDropdown) {
          const dropdownOptions = this.resultsPerPageOptions.map(val => ({
            name: val.toString(),
            value: val.toString()
          }));
          this._resultsPerPageDropdown.setAttribute('options', JSON.stringify(dropdownOptions));
        }
        if (changedProperties.has('currentPage') && this._paginationGtpInputElement) {
          if (this.currentPage) {
            this._paginationGtpInputElement.setAttribute('value', this.currentPage.toString());
          } else {
            this._paginationGtpInputElement.removeAttribute('value');
          }
        }
        if (changedProperties.has('indefiniteResultsSize')) {
          if (this.indefiniteResultsSize) {
            this._goToPageElement?.remove();
            this._goToPageElement = null;
          } else {
            this._appendPaginationComponent();
          }
        }
        if (changedProperties.has('actionColumnRenderer') || changedProperties.has('isRowEditable') || changedProperties.has('isRowDisabled')) {
          api.refreshCells({
            force: true,
            columns: [ACTION_COLUMN_ID]
          });
        }
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatDataGrid.prototype), "disconnectedCallback", this).call(this);
        this._grid?.destroy();
        this._isDestroyed = true;
        this._actionBarIntersectionObserver?.disconnect();
      }
    }, {
      kind: "method",
      key: "_updateAgGridContainer",
      value: function _updateAgGridContainer() {
        const containerClassEntries = Object.entries({
          'auto-height': this.autoHeight,
          'ag-grid-container': true,
          'ag-theme-alpine': true,
          'ag-theme-katal': true,
          'filter-applied': this.filterModule.isFilterApplied(),
          'bulk-editing-grid': this.editMode === 'bulk',
          'single-selection': this.selection === 'single',
          'multi-selection': this.selection === 'multi',
          'tool-panel-visible': this.toolPanelVisible
        });
        for (const [className, applies] of containerClassEntries) {
          if (applies) this.gridContainer.classList.add(className);else this.gridContainer.classList.remove(className);
        }
        if (this.width === undefined && this.gridContainer.style.width) {
          this.gridContainer.style.removeProperty('width');
        } else if (this.width !== undefined && this.gridContainer.style.width !== this.width) {
          this.gridContainer.style.width = this.width;
        }
        if (this.height) {
          this.gridContainer.style.maxHeight = this.height;
          this.gridContainer.style.height = this.height;
        } else if (this.autoHeight) {
          this.gridContainer.style.height = 'auto';
          this.gridContainer.style.maxHeight = 'unset';
        } else if (!this.autoHeight) {
          this.gridContainer.style.height = '100%';
          this.gridContainer.style.maxHeight = 'unset';
        }
      }
    }, {
      kind: "field",
      key: "_columnIsEditable",
      value() {
        return ({
          node,
          data
        }) => {
          if (node?.group) return false;
          if (!data) return false;
          if (this.isRowDisabled?.(data)) return false;
          if (!this.isRowEditable) return true;
          return this.isRowEditable(data);
        };
      }
    }, {
      kind: "field",
      key: "_bulkEditFinished",
      value() {
        return async () => {
          const {
            api
          } = await this.gridReady;
          const result = await new Promise(resolve => {
            const handler = e => {
              this._bulkEditDone.removeListener(handler);
              resolve(e);
            };
            this._bulkEditDone.addListener(handler);
          });
          const finalEdits = new Promise(resolve => {
            if (!api.getEditingCells().length) {
              resolve();
              return;
            }
            const handler = () => {
              api.removeEventListener('rowEditingStopped', handler);
              resolve();
            };
            api.addEventListener('rowEditingStopped', handler);
          });
          api.stopEditing();
          await finalEdits;
          return result;
        };
      }
    }, {
      kind: "method",
      key: "_rowEditingStopped",
      value: async function _rowEditingStopped(rowId) {
        const {
          api
        } = await this.gridReady;
        const cellEditRequests = [];
        const handleCellEditRequest = cellEditRequests.push.bind(cellEditRequests);
        api.addEventListener('cellEditRequest', handleCellEditRequest);
        let type;
        const handleRowEditDone = params => {
          if (rowId === params.rowId) {
            type = params.type;
          }
        };
        this._rowEditDone.addListener(handleRowEditDone);
        await new Promise(resolve => {
          const handler = e => {
            if (e.node.id !== rowId) return;
            api.removeEventListener('rowEditingStopped', handler);
            resolve();
          };
          api.addEventListener('rowEditingStopped', handler);
        });
        api.removeEventListener('cellEditRequest', handleCellEditRequest);
        this._rowEditDone.removeListener(handleRowEditDone);
        return {
          cellEditRequests,
          type
        };
      }
    }, {
      kind: "field",
      key: "_autoSizeColumns",
      value() {
        return debounce(() => {
          const {
            columnApi,
            api
          } = this.gridOptions;
          if (!columnApi || !api || this._isDestroyed) return;
          if (this.alwaysAutoSizeColumns) {
            columnApi.autoSizeAllColumns(true);
          }
        }, 100);
      }
    }, {
      kind: "method",
      key: "_normalizeColumns",
      value: function _normalizeColumns(columns) {
        for (const column of columns) {
          if (column.renderCustomContent) {
            column.cellRenderer = BaseCellRenderer;
            column.cellRendererParams = {
              ...column.cellRendererParams,
              renderCustomContent: column.renderCustomContent.bind(column)
            };
          }
          if (column.cellRenderer && column.cellRenderer !== AutoWidthAdjustingCellRenderer && typeof column.cellRenderer !== 'string') {
            column.cellRendererParams = {
              ...column.cellRendererParams,
              renderer: column.cellRenderer
            };
            column.cellRenderer = AutoWidthAdjustingCellRenderer;
          }
          if (column.field === this.primaryKeyField) {
            column.editable = false;
          }
          if (column.editable === true) {
            column.editable = this._columnIsEditable;
            if (!column.cellClass) {
              column.cellClass = params => this._columnIsEditable(params) ? ['kat-editable-cell'] : undefined;
            }
          }
        }
        for (let i = columns.length - 1; i >= 0; i--) {
          const col = columns[i];
          if (col.colId === ACTION_COLUMN_ID) {
            columns.splice(i, 1);
          }
        }
        if (this.actionColumnRenderer || this.isRowEditingEnabled()) {
          columns.push({
            minWidth: this.actionColMinWidth,
            ...this._actionColumnConfig
          });
        }
      }
    }, {
      kind: "method",
      key: "_updateAgGridClientRowData",
      value: function _updateAgGridClientRowData(rowData) {
        const {
          api
        } = this.gridOptions;
        if (!api) return;
        if (rowData?.length && !(this.primaryKeyField in rowData[0])) {
          for (let rowIndex = 0; rowIndex < rowData.length; rowIndex++) {
            const row = rowData[rowIndex];
            row[this.primaryKeyField] = rowIndex.toString();
          }
        }
        if (rowData) {
          api.setRowData(rowData);
        }
        this.totalRowCount = rowData?.length || 0;
      }
    }, {
      kind: "method",
      key: "_recalculateFilteredRowCount",
      value: function _recalculateFilteredRowCount() {
        const {
          api
        } = this.gridOptions;
        if (!api) return;
        if (this.isRowGroupPresent() && this.clientSideData) {
          let filteredRowCount = 0;
          api.forEachNode(node => {
            if (node.allChildrenCount) filteredRowCount += node.allChildrenCount;
          });
          this.setFilteredRowCount(filteredRowCount);
        } else if (this.clientSideData) {
          this.setFilteredRowCount(api.getModel().getRowCount());
        } else {}
      }
    }, {
      kind: "method",
      key: "_createDatasource",
      value: function _createDatasource(server) {
        if (server) {
          return {
            getRows: async ({
              api,
              request,
              success,
              fail
            }) => {
              api.hideOverlay();
              try {
                const requestParams = {
                  ...request
                };
                requestParams['customSearch'] = {
                  searchTerm: this.searchTerm,
                  searchOption: this.selectedSearchOption
                };
                requestParams.primaryKeyField = this.primaryKeyField;
                requestParams['customFilter'] = Object.keys(this.filterModule.externalFilterStore);
                const response = await server.getRows(requestParams);
                if (requestParams.rowGroupCols.length > requestParams.groupKeys.length) {
                  response.results.forEach(row => {
                    if (!row[this.primaryKeyField] || row[this.primaryKeyField] === 'undefined') {
                      console.warn(`Please set primaryKeyField: ${this.primaryKeyField} for`, row);
                    }
                  });
                }
                response.results = JSON.parse(JSON.stringify(response.results));
                if (response.results) {
                  if (!response.results || response.results.length === 0) {
                    api.showNoRowsOverlay();
                  } else {
                    api.hideOverlay();
                  }
                  success({
                    rowData: response.results,
                    rowCount: response.lastRowIndex
                  });
                  if (this.searchTerm) {
                    this.serverSideSearchApplied = true;
                  } else {
                    this.serverSideSearchApplied = false;
                  }
                  this.setTotalRowCount(response.totalResultsSize);
                  this.setFilteredRowCount(response.filteredResultsSize);
                } else {
                  console.debug(response);
                  fail();
                }
              } catch (e) {
                console.error(e);
                fail();
              }
            }
          };
        }
        return {
          getRows: () => null
        };
      }
    }, {
      kind: "method",
      key: "_appendPaginationComponent",
      value: function _appendPaginationComponent() {
        const resultsPerPage = this.querySelector('.results-per-page');
        const goToPage = this.querySelector('.go-to-page');
        const paginationPrefix = this.querySelector(`.${PAGINATION_PREFIX_CLASS}`);
        if (resultsPerPage) resultsPerPage.remove();
        if (goToPage) goToPage.remove();
        if (paginationPrefix) paginationPrefix.remove();
        this._paginationPrefixElement = null;
        this._resultsPerPageDropdown = null;
        this._paginationGtpInputElement = null;
        this._goToPageElement = null;
        const agPagingRowSummaryPanel = this.querySelector('.ag-paging-row-summary-panel');
        const agPagingPanel = this.querySelector('.ag-paging-panel');
        if (this.paginationPrefix && agPagingRowSummaryPanel) {
          const paginationPrefix = document.createElement('span');
          paginationPrefix.classList.add(PAGINATION_PREFIX_CLASS);
          paginationPrefix.textContent = this.paginationPrefix;
          agPagingRowSummaryPanel.prepend(paginationPrefix);
          this._paginationPrefixElement = paginationPrefix;
        }
        if (agPagingPanel) {
          const resultsPerPage = document.createElement('div');
          resultsPerPage.classList.add('results-per-page');
          resultsPerPage.innerHTML = `
        <div>${getString('dg-results-per-page')}</div>
        <div class="pagination-dropdown-container"></div>
      `;
          const dropdownContainer = resultsPerPage.querySelector('.pagination-dropdown-container');
          const dropDown = document.createElement('kat-dropdown');
          const dropdownOptions = this.resultsPerPageOptions.map(val => ({
            name: val.toString(),
            value: val.toString()
          }));
          dropDown.setAttribute('options', JSON.stringify(dropdownOptions));
          dropDown.setAttribute('value', this.pageSize.toString());
          dropDown.addEventListener('change', e => {
            const value = Number(e.target.value);
            this.pageSize = value;
          });
          dropdownContainer.append(dropDown);
          agPagingPanel.append(resultsPerPage);
          this._resultsPerPageDropdown = dropDown;
        }
        if (!this.indefiniteResultsSize) {
          const agPagingPageSummaryPanel = this.querySelector('.ag-paging-page-summary-panel');
          if (agPagingPageSummaryPanel) {
            const goToPage = document.createElement('div');
            goToPage.classList.add('go-to-page');
            goToPage.innerHTML = `
          <div class="pagination-vertical-line"></div>
          <div>${getString('dg-go-to-page')}</div>
        `;
            const paginationGtpInput = document.createElement('kat-input');
            paginationGtpInput.setAttribute('type', 'text');
            paginationGtpInput.setAttribute('kat-aria-label', getString('dg-page-number'));
            if (typeof this.currentPage === 'number') {
              paginationGtpInput.setAttribute('value', this.currentPage.toString());
            }
            paginationGtpInput.addEventListener('change', e => {
              const value = Number(e.target.value);
              this.currentPage = value;
            });
            goToPage.append(paginationGtpInput);
            agPagingPageSummaryPanel.append(goToPage);
            this._paginationGtpInputElement = paginationGtpInput;
            this._goToPageElement = goToPage;
          }
        }
      }
    }, {
      kind: "method",
      key: "_createPropertyAlias",
      value: function _createPropertyAlias(selfName, name) {
        const property = {
          enumerable: true,
          get: () => this[selfName],
          set: value => this[selfName] = value
        };
        return {
          [name || selfName]: property
        };
      }
    }, {
      kind: "method",
      key: "_createComputedProperty",
      value: function _createComputedProperty(name, get) {
        const property = {
          enumerable: true,
          configurable: true,
          get,
          set: value => {
            delete this._gridOptions[name];
            this._gridOptions[name] = value;
          }
        };
        return {
          [name]: property
        };
      }
    }, {
      kind: "field",
      key: "_gridOptions",
      value() {
        return Object.defineProperties({
          ...DEFAULT_GRID_OPTIONS,
          defaultColDef: {
            ...DEFAULT_COL_DEF,
            getQuickFilterText: this.getQuickFilterText
          },
          getRowId: this.getRowId,
          onDisplayedRowsChanged: this.handleDisplayedRowsChanged,
          onFilterChanged: this.handleFilterChanged,
          onFirstDataRendered: this.handleFirstDataRendered,
          onGridReady: this.handleGridReady,
          onGridSizeChanged: this._autoSizeColumns,
          onPaginationChanged: this.handlePaginationChanged,
          onRowSelected: this.selectionModule.onRowSelected,
          onSelectionChanged: this.selectionModule.onSelectionChanged,
          onSortChanged: this._autoSizeColumns,
          onToolPanelVisibleChanged: this.handleToolPanelVisibleChanged,
          onVirtualColumnsChanged: this.handleVirtualColumnsChanged,
          getLocaleText: params => {
            if (strings[`ag-${params.key}`]) {
              return getString(`ag-${params.key}`);
            }
            if (params.defaultValue) {
              return params.defaultValue;
            }
          }
        }, {
          ...this._createComputedProperty('cacheBlockSize', () => this.pageSize),
          ...this._createPropertyAlias('columns', 'columnDefs'),
          ...this._createPropertyAlias('detailRowHeight'),
          ...this._createComputedProperty('detailRowAutoHeight', () => !this.detailRowHeight),
          ...this._createComputedProperty('domLayout', () => this.autoHeight ? 'autoHeight' : 'normal'),
          ...this._createComputedProperty('editType', () => 'fullRow'),
          ...this._createPropertyAlias('isDebugMode', 'debug'),
          ...this._createComputedProperty('loadingCellRendererParams', () => Object.defineProperties({}, this._createPropertyAlias('loadingText', 'loadingMessage'))),
          ...this._createPropertyAlias('masterDetail'),
          ...this._createComputedProperty('noRowsOverlayComponentParams', () => Object.defineProperties({}, {
            ...this._createPropertyAlias('filterModule'),
            ...this._createPropertyAlias('noFilteredResultsMessage'),
            ...this._createPropertyAlias('noResultsMessage')
          })),
          ...this._createComputedProperty('overlayLoadingTemplate', () => `
        <div class="dg-overlay-loading-template">
          <div class="dg-overlay-message-wrapper">
            <kat-spinner class="dg-overlay-loading-spinner" size="small" variant="default"></kat-spinner>
            <span class="message">${this.loadingText ? this.loadingText : 'Loading...'}</span>
            </div>
            <hr>
        </div>
      `),
          ...this._createPropertyAlias('pagination'),
          paginationPageSize: {
            enumerable: true,
            get: () => this.pageSize,
            set: value => {
              if (value !== 0) {
                console.warn('Tried to set property `paginationPageSize` but this property is ' + 'computed and readonly. Set `pageSize` on the element instead.');
              }
            }
          },
          ...this._createComputedProperty('readOnlyEdit', () => true),
          ...this._createComputedProperty('rowClassRules', () => ({
            'disabled-rows': rowNode => rowNode.data && this.isRowDisabled ? this.isRowDisabled(rowNode.data) : false
          })),
          ...this._createComputedProperty('rowModelType', () => this.clientSideData ? undefined : 'serverSide'),
          ...this._createComputedProperty('rowSelection', () => this.selection === 'none' ? null : this.selection === 'multi' ? 'multiple' : 'single'),
          ...this._createComputedProperty('serverSideInfiniteScroll', () => this.clientSideData ? undefined : true),
          ...this._createComputedProperty('suppressClickEdit', () => this.editMode !== 'bulk'),
          ...this._createComputedProperty('suppressPaginationPanel', () => !!this.indefiniteResultsSize)
        });
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=data-grid.js.map
