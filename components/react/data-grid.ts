import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';
import { GridOptions } from '../es/data-grid';
import { GridApi } from '../es/data-grid';
import { DataGridConfigurationBuilder } from '../es/data-grid';
import { DataGridServer } from '../es/data-grid';
import { PaginatedDataGridData } from '../es/data-grid';
import { DataGridColumn } from '../es/data-grid';
import { AdvancedFilterRendererProps } from '../es/data-grid';

export const KatDataGrid = createReactWrapper<
  KatDataGrid.Element,
  KatDataGrid.Props
>(
  'kat-data-grid',
  'KatDataGrid',
  {
    'actionColMinWidth': 'action-col-min-width',
    'additionalFilter': 'additional-filter',
    'allFilter': 'all-filter',
    'alwaysAutoSizeColumns': 'always-auto-size-columns',
    'autoFilterRowCount': 'auto-filter-row-count',
    'autoHeight': 'auto-height',
    'bulkEdit': 'bulk-edit',
    'clientSideData': 'client-side-data',
    'detailRowHeight': 'detail-row-height',
    'indefiniteResultsSize': 'indefinite-results-size',
    'isLoading': 'is-loading',
    'licenseKey': 'license-key',
    'loadingText': 'loading-text',
    'masterDetail': 'master-detail',
    'noFilteredResultsMessage': 'no-filtered-results-message',
    'noResultsMessage': 'no-results-message',
    'pageSize': 'page-size',
    'paginationPrefix': 'pagination-prefix',
    'primaryKeyField': 'primary-key-field',
    'resultsPerPageOptions': 'results-per-page-options',
    'rowData': 'row-data',
    'rowEdit': 'row-edit',
    'searchOptions': 'search-options',
    'searchPlaceholder': 'search-placeholder',
    'searchTerm': 'search-term',
    'showSearchDropDown': 'show-search-drop-down',
    'totalRowCount': 'total-row-count',
    'totalRowCountAfterFilter': 'total-row-count-after-filter',
  },
  {
    'onCustomFilterChanged': 'customFilterChanged',
    'onFiltersCleared': 'filtersCleared',
    'onGridReady': 'gridReady',
    'onRowsEdited': 'rowsEdited',
    'onSelectionChanged': 'selectionChanged',
  },
  [
    'filter',
    'selection-actionbar',
    'custom-controls',
  ],
);

export namespace KatDataGrid {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/data-grid').KatDataGrid;

  export interface _OwnProps {
    /** Override this if your action column width is not correct */
    actionColMinWidth?: number;
    /** Action column renderer defines what shows up in the action column renderer  *** REACT USERS: Make sure you are not recreating this callback for each render cycle, or you will be in an infinite loop. *** */
    actionColumnRenderer?: (rowData: any) => any;
    /** If true, user can add filters in the additional filters slot */
    additionalFilter?: boolean;
    /** Renders the advanced filter pane */
    advancedFilterRenderer?: AdvancedFilterRendererProps;
    /** True if you want the 'showAllFilterButton' to exist. */
    allFilter?: boolean;
    /** If true, columns will 'auto-size' themselves when they first load. Text will not be truncated and table will horizontally scroll if it's too wide. As the columns come into view they will auto-size themselves. */
    alwaysAutoSizeColumns?: boolean;
    /** If false, filtered row count and total row count can be changed for filter/search (using setTotalRowCount() and setFilteredRowCount()). Default value true */
    autoFilterRowCount?: boolean;
    /** If true, the grid will take only as much room as it needs to display the rows. It will not fill parent and will not scroll. If false, the grid will scroll if it cannot fit in the given parent. If the parent container is larger than the grid, the grid will stretch to fill parent. */
    autoHeight?: boolean;
    /** If true, bulk edit button will show. */
    bulkEdit?: boolean;
    /** Set to true if data is loaded all at once and not paginated by the server */
    clientSideData?: boolean;
    /** Array of columns objects which directly correspond to the grid columns. */
    columns?: any;
    /** Content is rendered in the top right corner outside the grid. */
    customControls?: React.ReactNode;
    /** Set as true if you want to see Ag-Grid logs */
    debug?: boolean;
    /** Set the height of detail row when implementing master/detail */
    detailRowHeight?: number | undefined;
    /** Contents will appear in the top-right corner. */
    filter?: React.ReactNode;
    /** Configure the grid using this guided builder. Call apply() to submit your configuration. */
    gridConfigurationBuilder?: DataGridConfigurationBuilder;
    /** This object is sent to AG Grid. Any AG Grid functionality you wish to use can be enabled/controlled through this object. Only use this object to configure features you cannot set via other properties. Note: this object reference is preserved throughout the lifetime of this KatDataGrid instance. This is because AG Grid keeps the original reference of the gridOptions object and allows you to mutate it after the grid has been created. If you try to set the gridOptions property to a new object, it will simply `Object.assign` the new object into the existing object. */
    gridOptions?: GridOptions;
    /** This promise returns the Ag-Grid Options object that controls the underlying Ag-Grid. */
    gridReady?: any;
    /** Optional way to manually control grid height. Must be a valid CSS declaration. */
    height?: string;
    /** If true, paginated data size is unknown. */
    indefiniteResultsSize?: boolean;
    /** Use for clientSideData only. Optional property to control the loading overlay. Do not use unless you want to explicitly control the loading overlay */
    isLoading?: boolean;
    /** User implements this function to decide which rows are disabled. isRowEditable takes a single row's data and returns true or false *** REACT USERS: Make sure you are not recreating this callback for each render cycle, or you will be in an infinite loop. *** */
    isRowDisabled?: (row: any) => boolean;
    /** User implements this function to decide which rows are editable. isRowEditable takes a single row's data and returns true or false *** REACT USERS: Make sure you are not recreating this callback for each render cycle, or you will be in an infinite loop. *** */
    isRowEditable?: (row: any) => boolean;
    /** CRITICAL: This string specifies the AG Grid enterprise license your team will need to supply in order to use the grid. This can be temporarily ignored for local pre-prod development. */
    licenseKey?: string;
    /** The message to show during loading */
    loadingText?: string;
    /** If true, enables nested content */
    masterDetail?: boolean;
    /** Message that tells the customer items exist but were filtered out. */
    noFilteredResultsMessage?: string;
    /** Message that tells the customer no items were found. */
    noResultsMessage?: string;
    /** Page Size. MUST BE A VALUE IN THE RESULTS-PER-PAGE property. Default results per page are [10, 25, 50, 100] */
    pageSize?: number;
    /** If true, data will be paginated. */
    pagination?: boolean;
    /** The text to show next to pagination numbers. e.g. "Movies 1-5 of 50" */
    paginationPrefix?: string;
    /** The field that is unique to each row of data. Required for ServerSide data. */
    primaryKeyField?: string;
    /** Results per page is an array of options for page size. Defaults to [10, 25, 50, 100] */
    resultsPerPageOptions?: any;
    /** Full-store row data */
    rowData?: any;
    /** If true, row edit buttons will show if there are editable columns. */
    rowEdit?: boolean;
    /** Set as true to save any edit when user clicks outside of cell. Only applies to single row editing, not bulk editing. Defaults to false. */
    saveOnExit?: boolean;
    /** If true, search input will be present */
    search?: boolean;
    /** Array of all searchable columns to show in the drop down */
    searchOptions?: any;
    /** Current search placeholder. */
    searchPlaceholder?: string;
    /** Current search term. */
    searchTerm?: string;
    /** Selection can be single or multi selection. */
    selection?: 'single' | 'multi' | 'none';
    /** Used for rendering custom controls / content in the action bar. */
    selectionActionbar?: React.ReactNode;
    /** The server object that supplies backend paginated data. Should implement getRows(params)=>RowData[]. */
    server?: DataGridServer;
    /** If true, shows a dropdown by the search box to enable specific column searching */
    showSearchDropDown?: boolean;
    /** Total Row Count */
    totalRowCount?: number;
    /** The number of rows that pass the filters */
    totalRowCountAfterFilter?: number | undefined;
    /** Optional way to manually control grid width. Must be a valid CSS declaration. */
    width?: string;

    onCustomFilterChanged?: (e: CustomFilterChangedEvent) => void;
    onFiltersCleared?: (e: FiltersClearedEvent) => void;
    onGridReady?: (e: GridReadyEvent) => void;
    onRowsEdited?: (e: RowsEditedEvent) => void;
    onSelectionChanged?: (e: SelectionChangedEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type CustomFilterChangedEvent = TypedCustomEvent<Element, { 'applied-filters': string[]; }>;
  export type FiltersClearedEvent = TypedCustomEvent<Element, any>;
  export type GridReadyEvent = TypedCustomEvent<Element, { configurationBuilder: DataGridConfigurationBuilder; api: GridApi; }>;
  export type RowsEditedEvent = TypedCustomEvent<Element, { changedRows: Record<string, any>; }>;
  export type SelectionChangedEvent = TypedCustomEvent<Element, { selectedRows: any[]; selectedNodes: any[]; }>;

  /** Partial store paginated data */
  export interface PaginatedDataGridData {
    
    results?: any[];
    
    totalResultsSize?: number;
    
    page?: number;
    
    pageSize?: number;
    /** Optional */
    filteredResultsSize?: number;
    /** Optional */
    sortKey?: string;
    /** Optional */
    sortDirection?: string;
    /** Optional */
    error?: string;
    /** Optional */
    lastRowIndex?: number;
  }
}
