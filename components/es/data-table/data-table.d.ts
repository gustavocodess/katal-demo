import { KatalComponent } from '../shared/base';
/**
 * KatalTableSelection encapsulates all the logic behind the checkbox selection feature of the data
 * table. It maintains the state of which rows are selected and provides an API to manipulate
 * that state. Whenever the table's rows change the selection state is reset. All methods are
 * expected to be proxied through from the table so all clients call these methods as if they were
 * methods of the table.
 */
export declare class KatalTableSelection {
    constructor(table: any);
    /**
     * Returns true if the given row index is selected.
     * @param {number} rowIndex The index of the row to check.
     * @returns {boolean}
     * @katalmethod
     */
    isRowSelected(rowIndex: any): boolean;
    /**
     * Returns true if all rows in the table are selected.
     * @returns {boolean}
     * @katalmethod
     */
    isAllSelected(): any;
    /**
     * A simple object containing the index and data of row.
     * @typedef {Object} RowStruct
     * @property {number} index The index of the row.
     * @property {object} data The data of the row.
     */
    /**
     * Returns a list of all selected rows both their indexes and their data.
     * @returns {RowStruct[]}
     * @katalmethod
     */
    getSelectedRows(): {
        index: string;
        data: any;
    }[];
    /**
     * Sets the selection state to only the list passed. Each row index passed is selected and
     * every other row is unselected.
     * @param {number[]} rowIndices An array of row indexes.
     * @katalmethod
     */
    setSelectedRows(rowIndices: any): void;
    /**
     * Selects the row at the given rowIndex. Dispatches an event for the state change and for the
     * selectRow operation if was done by a click.
     * @param {number} rowIndex
     * @param {boolean} dispatchEvent If true the selectRow event is fired.
     * @katalmethod
     */
    selectRow(rowIndex: any, dispatchEvent?: boolean): void;
    /**
     * Unselects the row at the given rowIndex. Dispatches an event for the state change and for the
     * unselectRow operation if was done by a click.
     * @param {number} rowIndex
     * @param {boolean} dispatchEvent If true the unselectRow event is fired.
     * @katalmethod
     */
    unselectRow(rowIndex: any, dispatchEvent?: boolean): void;
    /**
     * Causes the table to update its header and just the row that was just selected. Dispatches the selection changed
     * event as well.
     * @ignore
     */
    _rowUpdate(rowIndex: any): void;
    /**
     * Selects all rows. Dispatches an event for the state change and for the selectAll operation
     * if was done by a click.
     * @param {boolean} dispatchEvent If true, the selectAll event is fired.
     * @katalmethod
     */
    selectAll(dispatchEvent?: boolean): void;
    /**
     * Unselects all rows. Dispatches an event for the state change and for the unselectRow operation
     * if was done by a click.
     * @param {boolean} dispatchEvent If true, the unselectAll event is fired.
     * @katalmethod
     */
    unselectAll(dispatchEvent?: boolean): void;
    /**
     * Causes the table to update its header and all the rows. Dispatches the selection changed
     * event as well.
     * @ignore
     */
    _tableUpdate(): void;
    /**
     * Dispatches the "selectionChanged" event from the table. Provides the list of currently
     * selected rows.
     * @ignore
     */
    _dispatchSelectedChanged(): void;
    /**
     * Creates a new column configuration object for the checkbox column. Contains the header and
     * cell formatters. They create checkbox elements and attach event handlers to them. Their state
     * is managed by making sure the table updates and rerenders the formatters.
     *
     * @returns {ColumnConfiguration} A column configuration for the checkbox column.
     */
    createCheckboxColumn(): {
        headerFormatter: any;
        formatter: any;
        useHeader: boolean;
    };
    /**
     * Expected to be called by the table each time the underlying row data of the table is changed.
     * Used to reset the selection state.
     */
    onRowDataChanged(): void;
    /**
     * The formatter used to create the checkbox in the header that will select or unselect all
     * rows.
     * @ignore
     */
    _headerFormatter(): {
        element: HTMLElement;
        attributes: {
            class: string;
        };
    };
    /**
     * The formatter used to create the checkboxes for each row.
     *
     * @ignore
     */
    _cellFormatter(rowIndex: any): {
        element: HTMLElement;
        attributes: {
            class: string;
        };
    };
    /**
     * The formatter used to apply the selected highlighting to each selected row.
     * @ignore
     */
    _rowFormatter(rowIndex: any): {};
    /**
     * The click handler for checkboxes in the table rows.
     * @ignore
     */
    _checkBoxHandler(rowIndex: any, evt: any): void;
    /**
     * Expected to be called by the table if the selection feature needs to be disabled. Removes the
     * row formatter attached in the constructor.
     */
    cleanUp(): void;
}
/**
 * @component {kat-data-table} KatalDataTable Data table that displays complex data with special formatting needs and basic interactivity, in a tabular format.
 * @event rowDataChanged This event fires whenever the data table receives new-row data.
 * @event selectRow This event fires whenever a row selection checkbox is checked.
 * @event unselectRow This event fires whenever a row selection checkbox is unchecked.
 * @event selectAll This event fires whenever the selectAll checkbox is checked.
 * @event unselectAll This event fires whenever the selectAll checkbox is unchecked.
 * @event selectionChanged This event fires anytime the list of selected rows changes.
 * @event sortColumnChanged This event fires anytime a column is sorted by a user.
 * @event settingsChanged This event fires anytime settings which determine the rows of the table are changed. This currently includes sorting.
 * @theme flo
 * @example SimpleTable { "title-label": "My Table", "columns": [{ "label": "Order", "property": "order-num" }, { "label": "Price", "property": "cost-amount" }, { "label": "Date", "property": "date-str" }], "rowData": [{ "order-num": "ord-123-abc-xyz", "cost-amount": 1000, "date-str": "June 2002" }, { "order-num": "ord-456-abc-123", "cost-amount": 456, "date-str": "June 2016" }] }
 * @status Production
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 * @ignore
 */
/**
 * The <kat-data-table> component. A complex data-driven table. Currently supports row
 * formatting/styling, column formatting/styling, custom header formatting, custom cell formatting,
 * selecting rows through a checkbox columns, and sorting controls.
 */
export declare class KatDataTable extends KatalComponent {
    static get observedAttributes(): string[];
    constructor();
    /**
     * Standard function to initialize the web component.
     *
     * @ignore
     */
    connectedCallback(): void;
    /**
     * @classprop {string} title-label Label for the entire table.
     * @ignore
     */
    get titleLabel(): string;
    set titleLabel(value: string);
    /**
     * A simple object expected to be returned by the header or cell formatters.
     * @typedef {Object} FormatterConfig
     * @property {string} text A simple string to display in the cell or header.
     * @property {object} element An HTMLElement to place inside the cell or header.
     * @property {object} attributes An object of attributes to apply to the cell or header container.
     */
    /**
     * A function used to define how a header is formatted.
     * @callback HeaderFormatter
     * @param {object} lastElement The previous HTML element returned by this function. Recommend to modify it instead of returning a new element.
     * @returns {FormatterConfig}
     */
    /**
     * A function used to define how a cell is formatted.
     * @callback CellFormatter
     * @param {number} rowIndex The index of the row of the cell to format.
     * @param {object} rowData The data of the cell in the row to format.
     * @param {object} lastElement The previous HTML element returned by this function. Recommend to modify it instead of returning a new element.
     * @returns {FormatterConfig}
     */
    /**
     * A column configuration object.
     * @typedef {Object} ColumnConfiguration
     * @type {object}
     * @property {string} label The header label of the column.
     * @property {string} property The property of the rowData object to use to display in this column's cell.
     * @property {CellFormatter} formatter The formatter used to format row cells of the column.
     * @property {HeaderFormatter} headerFormatter The formatter used to format the header of the column.
     * @property {boolean} sortable If true, this column is given right-aligned sorting buttons.
     */
    /**
     * @classprop {json} columns An array of objects used to configure the columns of the table.
     * @ignore
     */
    /**
     * @param {ColumnConfiguration[]} columns An array of column configuration objects that represent the columns of the table.
     */
    get columns(): any;
    set columns(columns: any);
    /**
     * @classprop {json} rowData An array of objects used to populate the table with data. Each element
     * in the array represents the data of one row.
     */
    get rowData(): any;
    set rowData(rowData: any);
    /**
     * A function used to format a column.
     * @callback ColumnFormatter
     * @param {number} columnIndex The index of the column of the cell to format.
     * @param {ColumnConfiguration} column The configuration object of the column of the cell to format.
     * @returns {object} The attributes to apply to the cell.
     */
    /**
     * Adds a new column formatter. Column formatters are used to assign attributes to header or row
     * cells based on the column they are in.
     *
     * @param {ColumnFormatter} formatter The function called to format the cell. Expected to return an object containing the attributes to apply to the cell.
     * @katalmethod
     */
    addColumnFormatter(formatter: any): void;
    /**
     * Call to remove an existing columnFormatter. The original function passed to addColumnFormatter is
     * required to remove it. If the formatter is not found, nothing will happen.
     *
     * @param {ColumnFormatter} formatter The formatter function passed to addColumnFormatter.
     * @katalmethod
     */
    removeColumnFormatter(formatter: any): void;
    /**
     * A function used to format a row.
     * @callback RowFormatter
     * @param {number} rowIndex The index of the row to be formatted.
     * @param {object} rowData The data of the row to be formatted.
     * @returns {object} The attributes to apply to the row.
     */
    /**
     * Adds a row formatter to the list of formatters used to dynamically assign attributes to rows.
     * The formatter accepts the index and data of a given row and returns attributes to assign to
     * the row element.
     *
     * @param {RowFormatter} formatter The function called to format the row. Expected to return an object containing the attributes to apply to the row.
     * @katalmethod
     */
    addRowFormatter(formatter: any): void;
    /**
     * Call to remove an existing rowFormatter. The original function passed to addRowFormatter is
     * required to remove it. If the formatter is not found, nothing will happen.
     *
     * @param {RowFormatter} formatter The formatter function passed to addRowFormatter.
     * @katalmethod
     */
    removeRowFormatter(formatter: any): void;
    /**
     * @classprop {json} config Additional configuration options to support the more complex features of the table.
     * @ignore
     */
    get config(): any;
    /**
     * When config is set, complex supporting features are initialized or cleaned up.
     */
    set config(newConfig: any);
    /**
     * A simple object describing the sorted column and direction.
     * @typedef {Object} SortState
     * @property {ColumnConfiguration} column The column configuration of the column currently sorted.
     * @property {string} direction The sort direction: either "asc" or "desc".
     */
    /**
     * Returns the current sort state.
     *
     * @returns {SortState} The sorted column and direction.
     * @katalmethod
     */
    getSortDirection(): {
        column: any;
        direction: any;
    };
    /**
     * Attempts to sort the given column in the given direction. A column must be configured as
     * sortable in its column configuration first.
     *
     * @param {number} columnIndex The index of the column to sort.
     * @param {string} sortDirection The direction to sort the column. Either "asc" for ascending or "desc" for descending.
     * @katalmethod
     */
    setSortDirection(columnIndex: any, sortDirection: any): void;
    /**
     * Disables the current sort state and rerenders the table.
     * @katalmethod
     */
    removeSort(): void;
    /**
     * Called to attempt to render the table in full. The structure will only get recreated if
     * needed.
     *
     * @ignore
     */
    render(): void;
    /**
     * Updates the header and all rows using the current rowData set. This re-runs all formatters but won't reset any internal state such as selected rows.
     * Setting rowData will call this internally but it would necessary to call this (or invoke the rowData setter) if you modify rowData in-place.
     *
     * @param {boolean} updateRowElements A flag used to indicate if the row element should be formatted.
     * @param {boolean|number[]|ColumnConfiguration[]} updateRowCells A flag used to indicate if the cells of the row should be updated. An array can be passed instead to permit individual columns to be formatted. An array of integers would be used to permit columns by index or an array of column config objects could be used.
     * @katalmethod
     */
    updateAll(updateRowElements?: boolean, updateRowCells?: boolean): void;
    /**
     * Updates all rows using the current rowData set. This re-runs all formatters but won't reset any internal state such as selected rows.  Setting rowData
     * calls this internally but it is necessary to call this (or invoke the rowData setter) if you modify rowData in-place.
     *
     * @param {boolean} updateRowElements A flag used to indicate if the row element should be formatted.
     * @param {boolean|number[]|ColumnConfiguration[]} updateRowCells A flag used to indicate if the cells of the row should be updated. An array can be passed instead to permit individual columns to be formatted. An array of integers would be used to permit columns by index or an array of column config objects could be used.
     * @katalmethod
     */
    updateRows(updateRowElements?: boolean, updateRowCells?: boolean): void;
    /**
     * Updates the header using the current column configuration. This re-runs all formatters but won't reset any internal state such as selected rows.
     *
     * @katalmethod
     */
    updateHeader(): void;
    /**
     * Updates the specific row using the current rowData set. This re-runs all formatters but won't reset any internal state, such as selected rows.
     *
     * @param {number} rowIndex The index of the row to update.
     * @param {boolean} updateRow A flag used to indicate if the row element should be formatted.
     * @param {boolean|number[]|ColumnConfiguration[]} updateCells A flag used to indicate if the cells of the row should be updated. Alternately, an array can be passed to permit the formatting of individual columns. An array of integers would be used to permit columns by index or an array of column config objects could be used.
     * @katalmethod
     */
    updateRow(rowIndex: any, updateRow?: boolean, updateCells?: boolean): void;
    /**
     * Activates the deferred updating and marks that an updateAll is needed, calls the providing
     * function, and then commits deferred updates. An update will happen even if an exception was
     * thrown in the function passed.
     *
     * @param {function} callback A function called while updates are deferred. Modifications to the
     * table inside this function will cause the smallest amount of updates.
     * @katalmethod
     */
    deferredUpdateWrapper(callback: any): void;
    /**
     * Specialized method for doing an optimized update of the selection column.
     *
     * @ignore
     */
    updateForMassSelectionChange(): void;
    /**
     * Responds to attribute changes and is used to quickly update relevant parts of the DOM without
     * a full render.
     *
     * @ignore
     */
    attributeChangedCallback(attr: any, oldValue: any, newValue: any): void;
}
