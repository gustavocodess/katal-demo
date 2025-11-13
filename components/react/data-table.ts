import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatDataTable = createReactWrapper<
  KatDataTable.Element,
  KatDataTable.Props
>(
  'kat-data-table',
  'KatDataTable',
  {
    'titleLabel': 'title-label',
  },
  {
    'onRowDataChanged': 'rowDataChanged',
    'onSelectAll': 'selectAll',
    'onSelectRow': 'selectRow',
    'onSelectionChanged': 'selectionChanged',
    'onSettingsChanged': 'settingsChanged',
    'onSortColumnChanged': 'sortColumnChanged',
    'onUnselectAll': 'unselectAll',
    'onUnselectRow': 'unselectRow',
  },
);

export namespace KatDataTable {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/data-table').KatDataTable;

  export interface _OwnProps {
    /** An array of objects used to configure the columns of the table. */
    columns?: any;
    /** Additional configuration options to support the more complex features of the table. */
    config?: any;
    /** An array of objects used to populate the table with data. Each element in the array represents the data of one row. */
    rowData?: any;
    /** Label for the entire table. */
    titleLabel?: string;

    onRowDataChanged?: (e: RowDataChangedEvent) => void;
    onSelectAll?: (e: SelectAllEvent) => void;
    onSelectRow?: (e: SelectRowEvent) => void;
    onSelectionChanged?: (e: SelectionChangedEvent) => void;
    onSettingsChanged?: (e: SettingsChangedEvent) => void;
    onSortColumnChanged?: (e: SortColumnChangedEvent) => void;
    onUnselectAll?: (e: UnselectAllEvent) => void;
    onUnselectRow?: (e: UnselectRowEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type RowDataChangedEvent = TypedCustomEvent<Element, any>;
  export type SelectAllEvent = TypedCustomEvent<Element, any>;
  export type SelectRowEvent = TypedCustomEvent<Element, any>;
  export type SelectionChangedEvent = TypedCustomEvent<Element, any>;
  export type SettingsChangedEvent = TypedCustomEvent<Element, any>;
  export type SortColumnChangedEvent = TypedCustomEvent<Element, any>;
  export type UnselectAllEvent = TypedCustomEvent<Element, any>;
  export type UnselectRowEvent = TypedCustomEvent<Element, any>;

  /** A column configuration object. */
  export interface ColumnConfiguration {
    /** The header label of the column. */
    label?: string;
    /** The property of the rowData object to use to display in this column's cell. */
    property?: string;
    /** The formatter used to format row cells of the column. */
    formatter?: CellFormatter;
    /** The formatter used to format the header of the column. */
    headerFormatter?: HeaderFormatter;
    /** If true, this column is given right-aligned sorting buttons. */
    sortable?: boolean;
  }

  /** A simple object expected to be returned by the header or cell formatters. */
  export interface FormatterConfig {
    /** A simple string to display in the cell or header. */
    text?: string;
    /** An HTMLElement to place inside the cell or header. */
    element?: object;
    /** An object of attributes to apply to the cell or header container. */
    attributes?: object;
  }

  /** A simple object containing the index and data of row. */
  export interface RowStruct {
    /** The index of the row. */
    index?: number;
    /** The data of the row. */
    data?: object;
  }

  /** A simple object describing the sorted column and direction. */
  export interface SortState {
    /** The column configuration of the column currently sorted. */
    column?: ColumnConfiguration;
    /** The sort direction: either "asc" or "desc". */
    direction?: string;
  }

  /**
   * A function used to define how a cell is formatted.
   * @param rowIndex The index of the row of the cell to format.
   * @param rowData The data of the cell in the row to format.
   * @param lastElement The previous HTML element returned by this function. Recommend to modify it instead of returning a new element.
   * @return  
   */
  export type CellFormatter = (
    rowIndex: number,
    rowData: object,
    lastElement: object,
  ) => FormatterConfig;

  /**
   * A function used to format a column.
   * @param columnIndex The index of the column of the cell to format.
   * @param column The configuration object of the column of the cell to format.
   * @return The attributes to apply to the cell.
   */
  export type ColumnFormatter = (
    columnIndex: number,
    column: ColumnConfiguration,
  ) => object;

  /**
   * A function used to define how a header is formatted.
   * @param lastElement The previous HTML element returned by this function. Recommend to modify it instead of returning a new element.
   * @return  
   */
  export type HeaderFormatter = (
    lastElement: object,
  ) => FormatterConfig;

  /**
   * A function used to format a row.
   * @param rowIndex The index of the row to be formatted.
   * @param rowData The data of the row to be formatted.
   * @return The attributes to apply to the row.
   */
  export type RowFormatter = (
    rowIndex: number,
    rowData: object,
  ) => object;
}
