import { CustomNoRowsOverlay } from './no-rows-overlay-renderer';
import { CustomLoadingCellRenderer } from './custom-loading-cell-renderer.js';
export const CLASS_NAME = {
  MULTI_SELECT_HEADER_CHECKBOX: 'katal-header-checkbox',
  CONTROL_BAR_CONTAINER: 'top-bars-container',
  SELECTION_COLUMN_HEADER: 'selection-column-header',
  ACTION_BAR_CONTAINER: 'dg-select-action-bar'
};
const SIDE_BAR = {
  toolPanels: [{
    id: 'allFilter',
    labelDefault: 'Filters',
    labelKey: 'filters',
    toolPanel: 'agFiltersToolPanel'
  }]
};
export const DEFAULT_GRID_OPTIONS = {
  unSortIcon: true,
  stopEditingWhenCellsLoseFocus: false,
  suppressClickEdit: true,
  singleClickEdit: true,
  suppressRowDeselection: true,
  suppressRowClickSelection: true,
  suppressDragLeaveHidesColumns: true,
  showOpenedGroup: true,
  paginateChildRows: false,
  animateRows: true,
  detailRowAutoHeight: true,
  embedFullWidthRows: true,
  sideBar: SIDE_BAR,
  suppressContextMenu: true,
  isExternalFilterPresent: () => false,
  noRowsOverlayComponent: CustomNoRowsOverlay,
  loadingCellRenderer: CustomLoadingCellRenderer
};
export const DEFAULT_COL_DEF = {
  flex: 1,
  resizable: true,
  filter: true,
  suppressMovable: true,
  icons: {
    sortAscending: '<kat-icon name="arrow-up" size="small"></kat-icon>',
    sortDescending: '<kat-icon name="arrow-down" size="small"></kat-icon>',
    sortUnSort: '<kat-icon name="unsorted" size="small"></kat-icon>'
  }
};
export const ACTION_COLUMN_ID = '_dg_action';
//# sourceMappingURL=constants.js.map