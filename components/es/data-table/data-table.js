import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register, nextUniqueId } from '../shared/base';
import { has } from '../shared/utils';
import getString from './strings';
const SELECTION_METHODS_TO_PROXY = ['isRowSelected', 'isAllSelected', 'getSelectedRows', 'setSelectedRows', 'selectRow', 'unselectRow', 'selectAll', 'unselectAll'];
const SELECTION_METHOD_ERROR = "To enable this method set config option 'enableSelectionColumn' to true";
const HEADER_INNER_ELEMENT = 'kat-table-cell-inner';
const SORTING_CONTAINING_CLASS = 'kat-table-sorting-controls';
const SORT_ASCENDING = 'asc';
const SORT_DESCENDING = 'desc';
export class KatalTableSelection {
  constructor(table) {
    this._table = table;
    this._selectedRows = {};
    this._attachedRowFormatter = this._rowFormatter.bind(this);
    this._table.addRowFormatter(this._attachedRowFormatter);
  }
  isRowSelected(rowIndex) {
    return !!this._selectedRows[rowIndex];
  }
  isAllSelected() {
    const rowData = this._table.rowData || [];
    return rowData.every((rowData, index) => index in this._selectedRows && this._selectedRows[index]);
  }
  getSelectedRows() {
    return Object.keys(this._selectedRows).filter(rowIndex => this._selectedRows[rowIndex]).map(rowIndex => ({
      index: rowIndex,
      data: this._table.rowData[rowIndex]
    }));
  }
  setSelectedRows(rowIndices) {
    if (!Array.isArray(rowIndices)) {
      throw new Error('KatalDataTable:setSelectedRows - expect rowIndices to be an array');
    }
    this._selectedRows = {};
    rowIndices.forEach(index => {
      this._selectedRows[index] = true;
    });
    this._dispatchSelectedChanged();
  }
  selectRow(rowIndex, dispatchEvent = false) {
    this._selectedRows[rowIndex] = true;
    this._rowUpdate(rowIndex);
    if (dispatchEvent) {
      this._table.dispatchEvent(new CustomEvent('selectRow', {
        bubbles: true,
        detail: {
          rowIndex
        }
      }));
    }
  }
  unselectRow(rowIndex, dispatchEvent = false) {
    this._selectedRows[rowIndex] = false;
    this._rowUpdate(rowIndex);
    if (dispatchEvent) {
      this._table.dispatchEvent(new CustomEvent('unselectRow', {
        bubbles: true,
        detail: {
          rowIndex
        }
      }));
    }
  }
  _rowUpdate(rowIndex) {
    this._table.updateRow(rowIndex);
    this._table.deferredUpdateWrapper(() => {
      this._table.updateHeader();
      this._dispatchSelectedChanged();
    });
  }
  selectAll(dispatchEvent = false) {
    const rowData = this._table.rowData || [];
    for (let i = 0; i < rowData.length; i++) {
      this._selectedRows[i] = true;
    }
    this._tableUpdate();
    if (dispatchEvent) {
      this._table.dispatchEvent(new CustomEvent('selectAll', {
        bubbles: true
      }));
    }
  }
  unselectAll(dispatchEvent = false) {
    this._selectedRows = {};
    this._tableUpdate();
    if (dispatchEvent) {
      this._table.dispatchEvent(new CustomEvent('unselectAll', {
        bubbles: true
      }));
    }
  }
  _tableUpdate() {
    this._table.updateForMassSelectionChange();
    this._dispatchSelectedChanged();
  }
  _dispatchSelectedChanged() {
    this._table.dispatchEvent(new CustomEvent('selectionChanged', {
      bubbles: true,
      detail: {
        selectedRows: this.getSelectedRows()
      }
    }));
  }
  createCheckboxColumn() {
    return {
      headerFormatter: this._headerFormatter.bind(this),
      formatter: this._cellFormatter.bind(this),
      useHeader: false
    };
  }
  onRowDataChanged() {
    this._selectedRows = {};
  }
  _headerFormatter() {
    const element = document.createElement('kat-checkbox');
    let checked = false;
    let indeterminate = false;
    let allUnchecked = true;
    let allChecked = true;
    const rowData = this._table.rowData || [];
    for (let i = 0; i < rowData.length; i++) {
      if (i in this._selectedRows && this._selectedRows[i]) {
        allUnchecked = false;
      } else {
        allChecked = false;
      }
    }
    if (allUnchecked) {
      checked = false;
    } else if (allChecked) {
      checked = true;
    } else {
      indeterminate = true;
    }
    element.checked = checked;
    element.indeterminate = indeterminate;
    let label = '';
    if (checked) {
      label = getString('selectAllCheckboxAllLabel');
    } else if (indeterminate) {
      label = getString('selectAllCheckboxSomeLabel');
    } else {
      label = getString('selectAllCheckboxNoneLabel');
    }
    element.setAttribute('kat-aria-label', label);
    element.addEventListener('change', evt => {
      if (evt.detail.checked) {
        this.selectAll(true);
      } else {
        this.unselectAll(true);
      }
    });
    return {
      element,
      attributes: {
        class: 'kat-checkbox-column'
      }
    };
  }
  _cellFormatter(rowIndex) {
    const element = document.createElement('kat-checkbox');
    element.checked = !!this._selectedRows[rowIndex];
    const label = getString('rowCheckboxLabel', {
      rowIndex: rowIndex + 1
    });
    element.setAttribute('kat-aria-label', label);
    element.addEventListener('change', this._checkBoxHandler.bind(this, rowIndex));
    return {
      element,
      attributes: {
        class: 'kat-checkbox-column'
      }
    };
  }
  _rowFormatter(rowIndex) {
    const attributes = {};
    if (this._selectedRows[rowIndex]) {
      attributes['class'] = 'kat-data-table-selected-row';
    }
    return attributes;
  }
  _checkBoxHandler(rowIndex, evt) {
    if (evt.detail.checked) {
      this.selectRow(rowIndex, true);
    } else {
      this.unselectRow(rowIndex, true);
    }
  }
  cleanUp() {
    this._table.removeRowFormatter(this._attachedRowFormatter);
  }
}
export let KatDataTable = _decorate([register('kat-data-table')], function (_initialize, _KatalComponent) {
  class KatDataTable extends _KatalComponent {
    constructor() {
      super([...KatDataTable.observedAttributes, 'rowData', 'columns', 'config']);
      _initialize(this);
      this._ariaTitleId = nextUniqueId();
      this.SORT_ASCENDING = SORT_ASCENDING;
      this.SORT_DESCENDING = SORT_DESCENDING;
      this._needsFullRender = true;
      this._columnFormatters = [];
      this._rowFormatters = [];
      this._columns = [];
      this._rowData = [];
      this._internalColumns = {};
      _resetSortedState(this, false);
      this.addColumnFormatter(_sortedColumnFormatter.bind(null, this));
      this._selection = null;
      _proxyMethodsThrough(this, '_selection', SELECTION_METHODS_TO_PROXY, SELECTION_METHOD_ERROR);
      this._rowTemplate = null;
      this._isConnected = false;
      this._wasRenderedBeforeConnected = false;
      this._isStructureReady = false;
    }
  }
  return {
    F: KatDataTable,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['title-label'];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatDataTable.prototype), "connectedCallback", this).call(this);
        this._isConnected = true;
        if (!this._wasRenderedBeforeConnected) {
          this.render();
        }
      }
    }, {
      kind: "get",
      key: "titleLabel",
      value: function titleLabel() {
        return this.getAttribute('title-label') || '';
      }
    }, {
      kind: "set",
      key: "titleLabel",
      value: function titleLabel(value) {
        this.setAttribute('title-label', value);
      }
    }, {
      kind: "get",
      key: "columns",
      value: function columns() {
        return this._columns;
      }
    }, {
      kind: "set",
      key: "columns",
      value: function columns(_columns) {
        if (Array.isArray(_columns)) {
          const oldColumnCount = this._columns.length;
          this._columns = _columns;
          if (this._columns.length !== oldColumnCount) {
            _updateRowTemplate(this);
          }
        } else {
          throw new Error('KatalDataTable - unrecognized columns format provided.');
        }
        _resetSortedState(this);
        this._needsFullRender = true;
        this.render();
      }
    }, {
      kind: "get",
      key: "rowData",
      value: function rowData() {
        return this._rowData;
      }
    }, {
      kind: "set",
      key: "rowData",
      value: function rowData(_rowData2) {
        if (Array.isArray(_rowData2)) {
          this._rowData = _rowData2;
          _syncElementsWithData(this);
        } else {
          throw new Error('KatalDataTable - unrecognized rowData format provided.');
        }
        if (this._selection) {
          this._selection.onRowDataChanged();
        }
        this.render();
        this.dispatchEvent(new CustomEvent('rowDataChanged', {
          bubbles: true,
          detail: {
            rowData: _rowData2
          }
        }));
      }
    }, {
      kind: "method",
      key: "addColumnFormatter",
      value: function addColumnFormatter(formatter) {
        this._columnFormatters.push(formatter);
        this.updateAll();
      }
    }, {
      kind: "method",
      key: "removeColumnFormatter",
      value: function removeColumnFormatter(formatter) {
        const index = this._columnFormatters.indexOf(formatter);
        if (index > -1) {
          this._columnFormatters.splice(index, 1);
          this.updateAll();
        }
      }
    }, {
      kind: "method",
      key: "addRowFormatter",
      value: function addRowFormatter(formatter) {
        this._rowFormatters.push(formatter);
        this.updateRows();
      }
    }, {
      kind: "method",
      key: "removeRowFormatter",
      value: function removeRowFormatter(formatter) {
        const index = this._rowFormatters.indexOf(formatter);
        if (index > -1) {
          this._rowFormatters.splice(index, 1);
          this.updateRows();
        }
      }
    }, {
      kind: "get",
      key: "config",
      value: function config() {
        return this._config;
      }
    }, {
      kind: "set",
      key: "config",
      value: function config(newConfig) {
        this._config = newConfig;
        if (this._config?.enableSelectionColumn && !this._selection) {
          this._selection = new KatalTableSelection(this);
          this._internalColumns.selectionColumn = this._selection.createCheckboxColumn();
          _updateRowTemplate(this);
          this._needsFullRender = true;
        } else if (!this._config?.enableSelectionColumn && this._selection) {
          this._selection.cleanUp();
          this._selection = null;
          delete this._internalColumns.selectionColumn;
          _updateRowTemplate(this);
          this._needsFullRender = true;
        }
        this.render();
      }
    }, {
      kind: "method",
      key: "getSortDirection",
      value: function getSortDirection() {
        return {
          column: this._sortedState.column,
          direction: this._sortedState.direction
        };
      }
    }, {
      kind: "method",
      key: "setSortDirection",
      value: function setSortDirection(columnIndex, sortDirection) {
        if (sortDirection !== SORT_ASCENDING && sortDirection !== SORT_DESCENDING) {
          throw new Error(`KatalDataTable:setSortDirection - sortDirection must either be "asc" or "desc"`);
        }
        const column = this._columns[columnIndex];
        if (!column) {
          throw new Error(`KatalDataTable:setSortDirection - No column at index $columnIndex`);
        }
        if (!column.sortable) {
          throw new Error(`KatalDataTable:setSortDirection - Column at index $columnIndex is not sortable according to column configuration`);
        }
        this._sortedState.column = column;
        this._sortedState.direction = sortDirection;
        const columnLabel = _getColumnLabel(columnIndex, column);
        const direction = _getSortDirectionString(sortDirection);
        _ariaCustomUpdateMessage(this, getString('columnSortedMessage', {
          columnLabel,
          direction
        }));
        this.deferredUpdateWrapper(() => {
          this.updateAll();
          _dispatchSortChanged(this);
        });
      }
    }, {
      kind: "method",
      key: "removeSort",
      value: function removeSort() {
        this.deferredUpdateWrapper(() => {
          _resetSortedState(this);
          this.updateAll();
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        if (this._isConnected) {
          _performRender(this);
        } else {
          this._wasRenderedBeforeConnected = false;
          if (!this._backgroundRenderTimeout) {
            this._backgroundRenderTimeout = setTimeout(() => {
              this._backgroundRenderTimeout = null;
              if (!this._isConnected) {
                _performRender(this);
              }
            }, 300);
          }
        }
      }
    }, {
      kind: "method",
      key: "updateAll",
      value: function updateAll(updateRowElements = true, updateRowCells = true) {
        if (!this._isStructureReady) {
          return;
        }
        if (this._updatesDeferred) {
          this._updateAllDeferred = true;
          return;
        }
        _syncElementsWithData(this);
        this.updateHeader();
        this.updateRows(updateRowElements, updateRowCells);
      }
    }, {
      kind: "method",
      key: "updateRows",
      value: function updateRows(updateRowElements = true, updateRowCells = true) {
        if (!this._isStructureReady) {
          return;
        }
        if (this._updatesDeferred) {
          this._updateRowsDeferred = true;
          return;
        }
        if (!this._rowData) {
          return;
        }
        for (let i = 0; i < this._rowData.length; i++) {
          this.updateRow(i, updateRowElements, updateRowCells);
        }
      }
    }, {
      kind: "method",
      key: "updateHeader",
      value: function updateHeader() {
        if (!this._isStructureReady) {
          return;
        }
        if (this._updatesDeferred) {
          this._updateHeadersDeferred = true;
          return;
        }
        const columns = _getFullColumns(this);
        if (columns.length === 0) {
          return;
        }
        const headers = this.querySelector('thead > tr').children;
        columns.forEach((column, columnIndex) => {
          if (headers.length - 1 < columnIndex) {
            return;
          }
          const {
            label,
            headerFormatter
          } = column;
          const header = headers[columnIndex];
          const textContainer = header.querySelector(HEADER_INNER_ELEMENT + ' .kat-table-header-text');
          _applyFormatterToCell(this, header, textContainer, columnIndex, column, label, headerFormatter);
          _createOrUpdateSortControls(this, header, columnIndex, column);
        });
      }
    }, {
      kind: "method",
      key: "updateRow",
      value: function updateRow(rowIndex, _updateRow = true, updateCells = true) {
        if (!this._isStructureReady) {
          return;
        }
        const columns = _getFullColumns(this);
        const {
          _rowData,
          _rowFormatters
        } = this;
        const rowElements = this.querySelector('tbody').children;
        if (rowIndex < 0 || rowElements.length - 1 < rowIndex || _rowData.length - 1 < rowIndex) {
          return;
        }
        const rowElement = rowElements[rowIndex];
        const thisRowData = _rowData[rowIndex];
        if (_updateRow) {
          const attributes = _applyFormatters(_rowFormatters, rowIndex, thisRowData);
          _applyAttributesToElement(rowElement, attributes);
        }
        if (updateCells) {
          columns.forEach((column, columnIndex) => {
            const {
              property,
              formatter
            } = column;
            if (Array.isArray(updateCells)) {
              if (updateCells.indexOf(columnIndex) === -1 && updateCells.indexOf(column) === -1) {
                return;
              }
            }
            const cells = rowElement.children;
            if (cells.length - 1 < columnIndex) {
              return;
            }
            const cell = cells[columnIndex];
            const simpleFormatter = formatter ? formatter.bind(null, rowIndex, thisRowData) : null;
            _applyFormatterToCell(this, cell, cell, columnIndex, column, thisRowData[property], simpleFormatter);
          });
        }
      }
    }, {
      kind: "method",
      key: "deferredUpdateWrapper",
      value: function deferredUpdateWrapper(callback) {
        if (typeof callback !== 'function') {
          const type = typeof callback;
          throw new Error(`KatalDataTable:deferredUpdateWrapper - expected "function" but callback param was "${type}"`);
        }
        this._updatesDeferred = true;
        try {
          callback();
        } finally {
          _updateDeferred(this);
        }
      }
    }, {
      kind: "method",
      key: "updateForMassSelectionChange",
      value: function updateForMassSelectionChange() {
        this.updateAll(true, [this._internalColumns.selectionColumn]);
      }
    }, {
      kind: "method",
      key: "attributeChangedCallback",
      value: function attributeChangedCallback(attr, oldValue, newValue) {
        if (oldValue === null) {
          return;
        }
        if (oldValue !== newValue) {
          if (attr === 'title-label') {
            _updateTitleLabel(this, newValue);
            _updateSummaryAttribute(this, newValue);
          } else {
            this.render();
          }
        }
      }
    }]
  };
}, KatalComponent);
function _getFullColumns(table) {
  const leftColumns = [];
  if (table._internalColumns.selectionColumn) {
    leftColumns.push(table._internalColumns.selectionColumn);
  }
  return leftColumns.concat(table._columns);
}
function _updateTitleLabel(table, newLabel) {
  const title = table.querySelector('kat-table-title');
  if (title) {
    title.innerText = newLabel;
  }
}
function _updateSummaryAttribute(table, newSummary) {
  const innerTable = table.querySelector('table');
  if (innerTable.summary) {
    innerTable.summary = newSummary;
  }
}
function _performRender(table) {
  if (table._needsFullRender) {
    _renderStructure(table);
    table._needsFullRender = false;
  }
  if (table._rowData.length > 0 || table._columns.length > 0) {
    table.updateAll();
  }
  table._wasRenderedBeforeConnected = true;
}
function _renderStructure(table) {
  const {
    titleLabel
  } = table;
  table.innerHTML = '';
  const newDOM = document.createDocumentFragment();
  const titleEle = document.createElement('kat-table-title');
  titleEle.setAttribute('id', table._ariaTitleId);
  titleEle.textContent = titleLabel;
  newDOM.appendChild(titleEle);
  const innerTable = document.createElement('table');
  innerTable.setAttribute('aria-labelledby', table._ariaTitleId);
  if (titleLabel) {
    innerTable.setAttribute('summary', titleLabel);
  }
  innerTable.innerHTML = `
        <thead>
            <tr></tr>
        </thead>
    `;
  const body = document.createElement('tbody');
  innerTable.appendChild(body);
  const ariaUpdateMessage = document.createElement('div');
  ariaUpdateMessage.setAttribute('class', 'kat-aria-update-message kat-visually-hidden');
  ariaUpdateMessage.setAttribute('aria-live', 'polite');
  newDOM.appendChild(innerTable);
  newDOM.appendChild(document.createElement('kat-table-footer'));
  newDOM.appendChild(ariaUpdateMessage);
  table.appendChild(newDOM);
  _populateHeaders(table);
  _populateRows(table);
  table._isStructureReady = true;
}
function _populateHeaders(table) {
  const columns = _getFullColumns(table);
  const header = table.querySelector('thead tr');
  const columnTemplate = document.createElement('th');
  const inner = document.createElement('kat-table-cell-inner');
  const textContainer = document.createElement('span');
  textContainer.setAttribute('class', 'kat-table-header-text');
  inner.appendChild(textContainer);
  columnTemplate.appendChild(inner);
  const columnNoHeaderTemplate = document.createElement('td');
  columnNoHeaderTemplate.appendChild(inner.cloneNode(true));
  columns.forEach(column => {
    if (column.useHeader === false) {
      header.appendChild(columnNoHeaderTemplate.cloneNode(true));
    } else {
      header.appendChild(columnTemplate.cloneNode(true));
    }
  });
}
function _populateRows(table) {
  if (!table._rowTemplate) {
    return;
  }
  const {
    _rowData
  } = table;
  const body = table.querySelector('tbody');
  for (let i = 0; i < _rowData.length; i++) {
    body.appendChild(table._rowTemplate.cloneNode(true));
  }
}
function _syncElementsWithData(table) {
  if (!table._isStructureReady) {
    return;
  }
  const body = table.querySelector('tbody');
  const rowElements = body.children;
  if (rowElements.length !== table._rowData.length) {
    _addOrRemoveRows(table, rowElements.length, table._rowData.length);
  }
}
function _applyFormatterToCell(table, cell, innerCell, columnIndex, column, text, formatter) {
  let config = null;
  let lastElement = null;
  if (formatter) {
    lastElement = innerCell.querySelector('*');
    config = formatter(lastElement);
  }
  if (!config) {
    config = {
      text
    };
  }
  if (!config.attributes) {
    config.attributes = {};
  }
  const columnFormatterAttributes = _applyFormatters(table._columnFormatters, columnIndex, column);
  config.attributes = _mergeAttributes(config.attributes, columnFormatterAttributes);
  if (cell.tagName === 'TH') {
    config.attributes.scope = 'col';
    config.attributes.role = 'columnheader';
  }
  if (config.attributes) {
    _applyAttributesToElement(cell, config.attributes);
  }
  if (config.element) {
    if (config.element !== lastElement) {
      innerCell.innerHTML = '';
      innerCell.appendChild(config.element);
    }
  } else {
    innerCell.innerText = _anyToText(config.text);
  }
}
function _anyToText(value) {
  switch (value) {
    case null:
    case undefined:
      return '';
  }
  return '' + value;
}
function _applyAttributesToElement(element, attributes, removeNotFound = true) {
  if (attributes) {
    Object.keys(attributes).forEach(attr => {
      if (element.getAttribute(attr) !== attributes[attr]) {
        element.setAttribute(attr, attributes[attr]);
      }
    });
    if (removeNotFound) {
      const elementAttributes = element.attributes;
      const currentAttributes = [];
      for (let i = 0; i < elementAttributes.length; ++i) {
        currentAttributes.push(elementAttributes[i].name);
      }
      currentAttributes.forEach(attr => {
        if (!has(attributes, attr)) {
          element.removeAttribute(attr);
        }
      });
    }
  }
}
function _applyFormatters(formatters, index, data) {
  return formatters.reduce((attributes, formatter) => {
    const newAttributes = formatter(index, data);
    return _mergeAttributes(attributes, newAttributes);
  }, {});
}
function _mergeAttributes(currentAttrs = {}, newAttrs = {}) {
  const mergedAttrs = {
    ...currentAttrs,
    ...newAttrs
  };
  const className = `${currentAttrs.class || ''} ${newAttrs.class || ''}`.trim();
  if (className) {
    mergedAttrs.class = className;
  }
  return mergedAttrs;
}
function _updateRowTemplate(table) {
  const columns = _getFullColumns(table);
  table._rowTemplate = document.createElement('tr');
  columns.forEach(() => {
    const element = document.createElement('td');
    table._rowTemplate.appendChild(element);
  });
}
function _addOrRemoveRows(table, currentRowCount, newRowCount) {
  if (!table._rowTemplate) {
    return;
  }
  const body = table.querySelector('tbody');
  if (currentRowCount < newRowCount) {
    for (let i = 0; i < newRowCount - currentRowCount; ++i) {
      body.appendChild(table._rowTemplate.cloneNode(true));
    }
  } else if (currentRowCount > newRowCount) {
    for (let i = 0; i < currentRowCount - newRowCount; ++i) {
      body.removeChild(body.firstChild);
    }
  }
}
function _resetSortedState(table, dispatchEvents = true) {
  table._sortedState = {
    column: null,
    direction: null
  };
  if (dispatchEvents) {
    _dispatchSettingsChanged(table);
  }
}
function _createOrUpdateSortControls(table, headerElement, columnIndex, column) {
  let sorting = headerElement.querySelector('.' + SORTING_CONTAINING_CLASS);
  if (!column.sortable) {
    if (sorting) {
      sorting.parentNode.removeChild(sorting);
    }
    return;
  }
  let icon = null;
  if (!sorting) {
    sorting = document.createElement('button');
    sorting.classList.add(SORTING_CONTAINING_CLASS);
    icon = document.createElement('kat-icon');
    icon.setAttribute('name', 'sort');
    icon.setAttribute('size', 'small');
    sorting.appendChild(icon);
    sorting.addEventListener('click', _sortHandler.bind(null, table, columnIndex, column));
    const inner = headerElement.querySelector(HEADER_INNER_ELEMENT);
    inner.appendChild(sorting);
  } else {
    icon = sorting.querySelector('kat-icon');
  }
  const columnLabel = _getColumnLabel(columnIndex, column);
  if (table._sortedState.column === column) {
    if (table._sortedState.direction === SORT_ASCENDING) {
      icon.setAttribute('name', 'arrow-up');
      sorting.setAttribute('aria-label', getString('sortButtonLabelToggle', {
        columnLabel,
        direction: getString('sortDescending')
      }));
      headerElement.setAttribute('aria-sort', 'ascending');
    } else {
      icon.setAttribute('name', 'arrow-down');
      sorting.setAttribute('aria-label', getString('sortButtonLabelToggle', {
        columnLabel,
        direction: getString('sortAscending')
      }));
      headerElement.setAttribute('aria-sort', 'descending');
    }
  } else {
    icon.setAttribute('name', 'sort');
    sorting.setAttribute('aria-label', getString('sortButtonLabelStart', {
      columnLabel
    }));
  }
}
function _sortHandler(table, columnIndex, column) {
  if (table._sortedState.column === column) {
    table._sortedState.direction = table._sortedState.direction === SORT_ASCENDING ? SORT_DESCENDING : SORT_ASCENDING;
    table.deferredUpdateWrapper(() => {
      table.updateHeader();
      _dispatchSortChanged(table);
    });
  } else {
    table._sortedState.column = column;
    table._sortedState.direction = SORT_ASCENDING;
    table.deferredUpdateWrapper(() => {
      table.updateAll();
      _dispatchSortChanged(table);
    });
  }
  const columnLabel = _getColumnLabel(columnIndex, column);
  const direction = _getSortDirectionString(table._sortedState.direction);
  _ariaCustomUpdateMessage(table, getString('columnSortedMessage', {
    columnLabel,
    direction
  }));
}
function _getColumnLabel(columnIndex, column) {
  return column.label || getString('defaultColumnLabel', {
    columnIndex: columnIndex + 1
  });
}
function _getSortDirectionString(sortDirection) {
  if (sortDirection === 'asc') {
    return getString('sortAscending');
  }
  if (sortDirection === 'desc') {
    return getString('sortDescending');
  }
  return 'unknown';
}
function _sortedColumnFormatter(table, columnIndex, column) {
  if (column.sortable && table._sortedState.column === column) {
    return {
      class: 'kat-table-sort-column-highlight'
    };
  }
}
function _dispatchSortChanged(table) {
  const evtData = {
    column: table._sortedState.column,
    sortDirection: table._sortedState.direction
  };
  table.dispatchEvent(new CustomEvent('sortColumnChanged', {
    bubbles: true,
    detail: evtData
  }));
  _dispatchSettingsChanged(table);
}
function _dispatchSettingsChanged(table) {
  const evtData = {
    sortColumn: table._sortedState.column,
    sortDirection: table._sortedState.direction
  };
  table.dispatchEvent(new CustomEvent('settingsChanged', {
    bubbles: true,
    detail: evtData
  }));
}
function _updateDeferred(table) {
  if (!table._updatesDeferred) {
    return;
  }
  table._updatesDeferred = false;
  if (table._updateAllDeferred) {
    table._updateAllDeferred = false;
    table._updateRowsDeferred = false;
    table._updateHeadersDeferred = false;
    table.updateAll();
  }
  if (table._updateRowsDeferred) {
    table._updateRowsDeferred = false;
    table.updateRows();
  }
  if (table._updateHeadersDeferred) {
    table._updateHeadersDeferred = false;
    table.updateHeader();
  }
}
function _ariaCustomUpdateMessage(table, message) {
  const messageContainer = table.querySelector('.kat-aria-update-message');
  messageContainer.innerText = message;
  setTimeout(() => {
    if (messageContainer.textContent === message) {
      messageContainer.innerText = '';
    }
  }, 2000);
}
function _proxyMethodsThrough(table, proxyProperty, methodNames, errorMessage) {
  methodNames.forEach(method => {
    if (has(table, method)) {
      throw new Error(`KatalDataTable - method "${method}" already exists cannot setup proxy`);
    }
    const context = {
      table,
      proxyProperty,
      method,
      errorMessage
    };
    table[method] = function (...args) {
      if (!this.table[this.proxyProperty]) {
        throw new Error(`KataDataTable:${this.method} - this method is not available: ${this.errorMessage}`);
      }
      return this.table[this.proxyProperty][this.method].apply(table[this.proxyProperty], args);
    }.bind(context);
  });
}
//# sourceMappingURL=data-table.js.map