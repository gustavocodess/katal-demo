import { PropertyValues } from 'lit-element';
import type { ColumnApi, EditableCallback, FirstDataRenderedEvent, GetRowIdParams, GridReadyEvent, PaginationChangedEvent, VirtualColumnsChangedEvent, IServerSideGetRowsRequest, ColDef, GetQuickFilterTextParams, GridApi, GridOptions, RowNode, FilterChangedEvent, ToolPanelVisibleChangedEvent } from 'ag-grid-community';
import { EventEmitter, KatLitElement } from '../shared/base';
import './actionBar/action-bar';
import './filter/filter';
import { BuilderConfig, DataGridConfigurationBuilder } from './data-grid-configuration-builder';
import { AdvancedFilterRendererProps } from './shared-types';
import { GridFilterModule } from './grid-filter-module';
import { GridSelectionModule } from './grid-selection-module';
export declare const PAGINATION_PREFIX_CLASS = "kat-data-grid-pagination-label";
export interface DataGridColumn<TData = any> extends ColDef<TData> {
    editable?: boolean | EditableCallback;
    sortable?: boolean;
    wrapText?: boolean;
    sort?: 'asc' | 'desc';
    renderCustomContent?: (rootDiv: HTMLDivElement, row: any, index: number) => void;
    comparator?: (valueA: TData, valueB: TData) => number;
    getQuickFilterText?: (params: GetQuickFilterTextParams) => string;
}
/**
 * This is copied out of @types/lodash because:
 *   1. Without it, data-grid.d.ts references @types/lodash, which may not exist in the consuming package.
 *   2. Including @types/lodash in our dependencies fixes this, but the version of @types/lodash depends on the version of TS in the consuming package. Installing a version of @types/lodash that's incompatible with your TS version breaks build.
 *   3. Redeclaring it here gets around those problems in a non-breaking way.
 */
interface KatDebounceFunc<T extends (...args: any[]) => any> {
    (...args: Parameters<T>): ReturnType<T> | undefined;
    cancel(): void;
    flush(): ReturnType<T> | undefined;
}
export interface PaginatedDataGridData {
    results: any[];
    totalResultsSize: number;
    page: number;
    pageSize: number;
    filteredResultsSize?: number;
    sortKey?: string;
    sortDirection?: string;
    error?: string;
    lastRowIndex?: number;
}
export interface ServerParamsRequest extends IServerSideGetRowsRequest {
    customFilter?: string[];
    customSearch?: {
        searchTerm?: string;
        searchOption?: string;
    };
    primaryKeyField?: string;
}
export interface DataGridServer {
    getRows: (params: ServerParamsRequest) => Promise<PaginatedDataGridData>;
}
export interface DataGridReadyEvent {
    configurationBuilder: DataGridConfigurationBuilder;
    api: GridApi;
}
/**
 * Re-exporting these for React wrappers. Without this, React wrappers have to declare ag-grid as
 * run time dep. Doning so causes BATS failures for some teams due to ag-grid's large size in node_modules.
 */
export type { GridOptions, GridApi, ColumnApi };
/**
 * @component {kat-data-grid} KatDataGrid Data Grid is a highly versatile grid component that offers a wide range of features. It is based on the AG Grid library, so the <a href="https://www.ag-grid.com/">AG Grid documentation</a> is a great resource to familiarize yourself with the available features. Once you have a good understanding of AG Grid, you can follow <a href="/design-system/tutorials/data-grid/">Katal's tutorial on the Data Grid component</a> to get started.
 * @requires GridOptions:../es/data-grid
 * @requires GridApi:../es/data-grid
 * @requires DataGridConfigurationBuilder:../es/data-grid
 * @requires DataGridServer:../es/data-grid
 * @requires PaginatedDataGridData:../es/data-grid
 * @requires DataGridColumn:../es/data-grid
 * @requires AdvancedFilterRendererProps:../es/data-grid
 * @guideline Do This is something you should do.
 * @guideline Dont This is something you should not do.
 * @status Production
 * @theme flo
 * @example Default  { "auto-height": "true", "client-side-data": "true", "page-size": "10", "rowData": [{ "id": "CMRVMLFVHDVHU0", "status": "Deployed", "logging": "on" }, { "id": "MHXUWVPLDTKTU1", "status": "Deployed", "logging": "off" }, { "id": "CPRIASGPWCOVM2", "status": "Deployed", "logging": "on" }], "columns": [{ "field": "id", "wrapText": false, "headerName": "Distribution ID", "sortable": true }, { "field": "status", "sortable": true, "editable": true }, { "field": "logging", "sortable": true, "editable": true }] }
 * @slot filter Contents will appear in the top-right corner.
 * @slot selection-actionbar Used for rendering custom controls / content in the action bar.
 * @slot custom-controls Content is rendered in the top right corner outside the grid.
 * @a11y {sr}
 * @a11y {contrast}
 * @a11y {keyboard}
 */
export declare class KatDataGrid extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /**
     * used to store the grid instance once it is created. stored so that we can
     * call `_grid.destroy()` in the `disconnectedCallback()`
     */
    private _grid;
    private _gridContainer;
    private _primaryKeyField?;
    private _pageSize;
    private _resultsPerPageOptions;
    /** a private event emitter used internally to coordinate row editing events */
    private _rowEditDone;
    /** a private event emitter used internally to coordinate bulk editing events */
    private _bulkEditDone;
    private _paginationPrefixElement;
    private _resultsPerPageDropdown;
    private _paginationGtpInputElement;
    private _goToPageElement;
    private _isDestroyed;
    /**
     * the column definition for the provide "action column" that includes the edit
     * buttons
     */
    private _actionColumnConfig;
    private _actionBarIntersectionObserver;
    /**
     * a simple getter that ensures `this.gridContainer` is always defined
     */
    private get gridContainer();
    /**
     * Ag-grid options are defined here: https://ag-grid.com/javascript-data-grid/grid-options/
     * @typedef GridOptions
     */
    /**
     * A class for configuring a data-grid, please see: https://code.amazon.com/packages/KatalComponents/blobs/heads/mainline/--/src/components/data-grid/data-grid-configuration-builder.ts
     * @typedef DataGridConfigurationBuilder
     */
    /**
     * A column definition, please see: https://code.amazon.com/packages/KatalComponents/blobs/heads/mainline/--/src/components/data-grid/data-grid.ts
     * @typedef DataGridColumn
     */
    /**
     * A filter render prop, please see https://code.amazon.com/packages/KatalComponents/blobs/heads/mainline/--/src/components/data-grid/shared-types.ts
     * @typedef AdvancedFilterRendererProps
     */
    /**
     *  Partial store paginated data
     *  @typedef {Object} PaginatedDataGridData
     *  @property {any[]} results
     *  @property {number} totalResultsSize
     *  @property {number} page
     *  @property {number} pageSize
     *  @property {number} filteredResultsSize Optional
     *  @property {string} sortKey Optional
     *  @property {string} sortDirection Optional
     *  @property {string} error Optional
     *  @property {number} lastRowIndex Optional
     */
    /**
     * @deprecated a legacy alias to `gridOptions`.
     */
    get agGridOptions(): GridOptions<any>;
    /** The field that is unique to each row of data. Required for ServerSide data. */
    get primaryKeyField(): string;
    set primaryKeyField(value: string);
    /** Set to true if data is loaded all at once and not paginated by the server */
    clientSideData?: boolean;
    /** If true, columns will 'auto-size' themselves when they first load. Text will not be truncated and table will horizontally scroll if it's too wide. As the columns come into view they will auto-size themselves. */
    alwaysAutoSizeColumns?: boolean;
    /**
     * Page Size. MUST BE A VALUE IN THE RESULTS-PER-PAGE property.
     *
     * Default results per page are [10, 25, 50, 100]
     */
    get pageSize(): number;
    set pageSize(value: number);
    /**
     * Set as true if you want to see Ag-Grid logs
     */
    isDebugMode?: boolean;
    /** Override this if your action column width is not correct */
    actionColMinWidth?: number;
    /**
     * CRITICAL: This string specifies the AG Grid enterprise license your team
     * will need to supply in order to use the grid. This can be temporarily
     * ignored for local pre-prod development.
     */
    licenseKey?: string;
    /** Configure the grid using this guided builder. Call apply() to submit your configuration. */
    gridConfigurationBuilder: DataGridConfigurationBuilder;
    /** Message that tells the customer no items were found. */
    noResultsMessage?: string;
    /** Message that tells the customer items exist but were filtered out. */
    noFilteredResultsMessage?: string;
    /** If true, data will be paginated. */
    pagination?: boolean;
    /** If true, paginated data size is unknown. */
    indefiniteResultsSize?: boolean;
    /** The text to show next to pagination numbers. e.g. "Movies 1-5 of 50" */
    paginationPrefix?: string;
    /** If true, search input will be present */
    enableSearch?: boolean;
    /** Array of columns objects which directly correspond to the grid columns.  */
    columns?: undefined | DataGridColumn[];
    /** Total Row Count */
    totalRowCount?: number;
    /** The number of rows that pass the filters */
    totalRowCountAfterFilter: number | undefined;
    /** If true, the grid will take only as much room as it needs to display the rows. It will not fill parent and will not scroll.
     *  If false, the grid will scroll if it cannot fit in the given parent. If the parent container is larger than the grid, the grid will stretch to fill parent.
     */
    autoHeight?: boolean;
    /** Use for clientSideData only. Optional property to control the loading overlay. Do not use unless you want to explicitly control the loading overlay*/
    isLoading?: boolean;
    /** The message to show during loading */
    loadingText?: string;
    /** Optional way to manually control grid height. Must be a valid CSS declaration. */
    height?: string;
    /** Optional way to manually control grid width. Must be a valid CSS declaration. */
    width?: string;
    /** If true, shows a dropdown by the search box to enable specific column searching */
    showSearchDropDown?: boolean;
    /** If true, bulk edit button will show. */
    bulkEdit: boolean;
    /** If true, row edit buttons will show if there are editable columns. */
    rowEdit: boolean;
    /** If true, enables nested content */
    masterDetail: boolean;
    /** Set the height of detail row when implementing master/detail */
    detailRowHeight?: number | undefined;
    /** If false, filtered row count and total row count can be changed for filter/search (using setTotalRowCount() and setFilteredRowCount()). Default value true */
    autoFilterRowCount: boolean;
    /** True if you want the 'showAllFilterButton' to exist. */
    showAllFilterButton: boolean;
    /** Full-store row data */
    rowData?: any[];
    /** The server object that supplies backend paginated data. Should implement getRows(params)=>RowData[]. */
    server?: DataGridServer;
    /** Selection can be single or multi selection. */
    selection?: 'single' | 'multi' | 'none';
    /** Array of all searchable columns to show in the drop down */
    searchOptions?: string[];
    /** Current search term. */
    searchTerm?: string;
    /** Current search placeholder. */
    searchPlaceholder?: string;
    /**
     * This object is sent to AG Grid. Any AG Grid functionality you wish to use
     * can be enabled/controlled through this object. Only use this object to
     * configure features you cannot set via other properties.
     *
     * Note: this object reference is preserved throughout the lifetime of this
     * KatDataGrid instance. This is because AG Grid keeps the original reference
     * of the gridOptions object and allows you to mutate it after the grid has
     * been created.
     *
     * If you try to set the gridOptions property to a new object, it will simply
     * `Object.assign` the new object into the existing object.
     */
    get gridOptions(): GridOptions;
    set gridOptions(incomingOptions: GridOptions);
    /** This promise returns the Ag-Grid Options object that controls the underlying Ag-Grid. */
    gridReady: Promise<GridOptions & {
        api: NonNullable<GridOptions['api']>;
        columnApi: NonNullable<GridOptions['columnApi']>;
    }>;
    /** Results per page is an array of options for page size. Defaults to [10, 25, 50, 100] */
    get resultsPerPageOptions(): number[];
    set resultsPerPageOptions(value: number[]);
    /** If true, user can add filters in the additional filters slot */
    additionalFilter?: boolean;
    /** Action column renderer defines what shows up in the action column renderer  *** REACT USERS: Make sure you are not recreating this callback for each render cycle, or you will be in an infinite loop. *** */
    actionColumnRenderer?: (rowData: any) => any;
    /** Renders the advanced filter pane */
    advancedFilterRenderer?: AdvancedFilterRendererProps;
    /** User implements this function to decide which rows are editable. isRowEditable takes a single row's data and returns true or false *** REACT USERS: Make sure you are not recreating this callback for each render cycle, or you will be in an infinite loop. *** */
    isRowEditable?: (row: any) => boolean;
    /** User implements this function to decide which rows are disabled. isRowEditable takes a single row's data and returns true or false *** REACT USERS: Make sure you are not recreating this callback for each render cycle, or you will be in an infinite loop. *** */
    isRowDisabled?: (row: any) => boolean;
    /** Set as true to save any edit when user clicks outside of cell. Only applies to single row editing, not bulk editing. Defaults to false. */
    saveOnExit: boolean;
    editMode: 'inactive' | 'row' | 'bulk';
    _selectedRows?: RowNode[];
    actionBarWidth?: string;
    currentPage?: number;
    filterIsPresent?: boolean;
    displayedRowCount: number | undefined;
    selectedSearchOption?: string;
    serverSideSearchApplied?: boolean;
    changedRows: Record<string, any>;
    originalRows: Record<string, any>;
    toolPanelVisible: boolean;
    /** Fired when grid is ready to configure */
    _dataGridReady: EventEmitter<{
        configurationBuilder: DataGridConfigurationBuilder;
        api: GridApi;
    }>;
    /** Fired when selection changed */
    _selectionChanged: EventEmitter<{
        selectedRows: any[];
        selectedNodes: any[];
    }>;
    /** Fires when filters are cleared so that custom slotted filters can be updated. */
    _filtersCleared: EventEmitter;
    /** Fired when filters are changed */
    _customFilterChanged: EventEmitter<{
        'applied-filters': string[];
    }>;
    /** Fired when rows are edited */
    _rowsEdited: EventEmitter<{
        changedRows: Record<string, any>;
    }>;
    filterModule: GridFilterModule;
    selectionModule: GridSelectionModule;
    applyCustomFilter(filterName: string, callBack?: ((node: RowNode) => boolean) | undefined): void;
    applySingleCustomFilter(filterName: string, callBack?: (node: any) => boolean): void;
    applyConfig({ primaryKeyField, columns, isRowEditableCondition, server, enableRowEdit, saveOnExit, actionColumnRenderer, isRowDisabledCondition, agGridOptionValues, }: BuilderConfig): void;
    clearAllCustomFilters: () => void;
    clearCustomFilters: (filterNames: string[]) => void;
    clearCustomFilter: (name: string) => void;
    getSelections(): {
        data: any;
    }[];
    setAdvancedFilterRenderer(arg: AdvancedFilterRendererProps): void;
    setRowData(rowData: any[], manuallyTurnOffLoading?: boolean): void;
    setServerSideServer(server: DataGridServer): Promise<void>;
    setTotalRowCount(count: number): void;
    setFilteredRowCount(count: number): void;
    selectDisplayedRows: () => void;
    isRowEditingEnabled: () => boolean;
    /**
     * Enables row editing on the given RowNode. Returns a promise that resolves
     * after the edit has finished. The `rowsEdited` event will fire if the row's
     * save button as pressed or if `saveOnExit` is true
     */
    editRow: (node: RowNode) => Promise<void>;
    /**
     * Stops and commits the current row edit if the given rowId matches the row
     * being edited. This will fire `rowsEdited` event.
     */
    saveRowEdit: (rowId: string) => Promise<void>;
    /**
     * Stops and cancels the current row edit if the given rowId matches the row
     * being edited.
     */
    cancelRowEdit: (rowId: string) => Promise<void>;
    /**
     * enables the bulk editing mode. returns a promise that resolves when bulk
     * editing has finished when the user clicks the bulk edit "Save" or "Cancel"
     * buttons. This method keeps a list of changes made to the grid and if the
     * user ends bulk editing by saving, it will emit a `rowsEdited` event with
     * any data that has changed. If the user ends bulk editing by cancelling, any
     * temporary changes made to row data will be restored and the `rowsEdited`
     * event will not fire.
     */
    editBulk: () => Promise<void>;
    /**
     * Cancels a bulk edit if any are in progress
     */
    cancelBulkEdit: () => boolean;
    /**
     * Saves a bulk edit if any are in progress
     */
    saveBulkEdit: () => boolean;
    isRowGroupPresent(): boolean;
    handlePaginationChanged: ({ api, newPage }: PaginationChangedEvent) => void;
    handleFilterChanged: ({ api }: FilterChangedEvent) => void;
    handleDisplayedRowsChanged: () => void;
    handleGridReady: ({ api }: GridReadyEvent) => void;
    getQuickFilterText: ({ colDef, value }: GetQuickFilterTextParams) => any;
    getRowId: ({ data }: GetRowIdParams) => any;
    /**
     * Calls `autoSizeColumns` with the current list of displayed columns if
     * `alwaysAutoSizeColumns` is enabled
     */
    handleVirtualColumnsChanged: KatDebounceFunc<({ columnApi }: VirtualColumnsChangedEvent) => void>;
    /**
     * used to ensure all the columns are being auto-sized correctly on the first
     * render. this is related to the `AutoWidthAdjustingCellRenderer` workaround
     * for sizing web components and other elements that don't show their full
     * width on the first render
     */
    handleFirstDataRendered: ({ columnApi, api, }: FirstDataRenderedEvent) => Promise<void>;
    handleToolPanelVisibleChanged: ({ api }: ToolPanelVisibleChangedEvent) => void;
    firstUpdated(): void;
    renderControlBar(): import("lit-element").TemplateResult;
    renderActionBar(): import("lit-element").TemplateResult;
    render(): import("lit-element").TemplateResult;
    updated(changedProperties: PropertyValues): Promise<void>;
    disconnectedCallback(): void;
    private _updateAgGridContainer;
    /**
     * Returns whether a column is editable or not using the properties
     * `isRowDisabled` and `isRowEditable`. Note that this method is bound to the
     * current instance so that current values of `isRowDisabled` and
     * `isRowEditable` on the instance are used
     */
    private _columnIsEditable;
    private _bulkEditFinished;
    /**
     * Returns a promise that resolves when a row edit is finished and includes
     * an array of `CellEditRequestsEvent`s that occurred while waiting for row
     * editing to end as well as a `type`` that states if the user clicked the
     * "Cancel" or "Save" button on the row before the row edit was finished.
     */
    private _rowEditingStopped;
    private _autoSizeColumns;
    private _normalizeColumns;
    private _updateAgGridClientRowData;
    private _recalculateFilteredRowCount;
    private _createDatasource;
    private _appendPaginationComponent;
    /**
     * Creates an alias for a property within the KatDataGrid class. Returns an
     * object with a single key with the value being a property descriptor object
     * that can be spread onto a `PropertyDescriptorMap` in
     * `Object.defineProperties()`. The property descriptor returns the the value
     * of `this[selfName]` when accessed and sets the value of `this[selfName]`
     * when set.
     */
    private _createPropertyAlias;
    /**
     * Similar to `_createPropertyAlias`. A helper that returns an object with a
     * single property descriptor for use directly in `Object.defineProperties()`.
     *
     * Note: for computed properties, the setter will warn if used.
     */
    private _createComputedProperty;
    /**
     * Internal reference for grid options. This reference will be passed into
     * AG Grid's `Grid` constructor. AG Grid will keep this reference and mutate
     * this object, so we also need to keep a reference to it and delegate all
     * related changes from this component's properties to AG Grid.
     */
    private readonly _gridOptions;
}
