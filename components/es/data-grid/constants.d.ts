import { CustomNoRowsOverlay } from './no-rows-overlay-renderer';
import { CustomLoadingCellRenderer } from './custom-loading-cell-renderer.js';
export declare const CLASS_NAME: {
    MULTI_SELECT_HEADER_CHECKBOX: string;
    CONTROL_BAR_CONTAINER: string;
    SELECTION_COLUMN_HEADER: string;
    ACTION_BAR_CONTAINER: string;
};
export declare const DEFAULT_GRID_OPTIONS: {
    unSortIcon: boolean;
    stopEditingWhenCellsLoseFocus: boolean;
    suppressClickEdit: boolean;
    singleClickEdit: boolean;
    suppressRowDeselection: boolean;
    suppressRowClickSelection: boolean;
    suppressDragLeaveHidesColumns: boolean;
    showOpenedGroup: boolean;
    paginateChildRows: boolean;
    animateRows: boolean;
    detailRowAutoHeight: boolean;
    embedFullWidthRows: boolean;
    sideBar: string | boolean | string[] | import("ag-grid-community").SideBarDef;
    suppressContextMenu: boolean;
    isExternalFilterPresent: () => boolean;
    noRowsOverlayComponent: typeof CustomNoRowsOverlay;
    loadingCellRenderer: typeof CustomLoadingCellRenderer;
};
export declare const DEFAULT_COL_DEF: {
    flex: number;
    resizable: boolean;
    filter: boolean;
    suppressMovable: boolean;
    icons: {
        sortAscending: string;
        sortDescending: string;
        sortUnSort: string;
    };
};
export declare const ACTION_COLUMN_ID = "_dg_action";
