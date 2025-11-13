/**
 * Problem
 * AG Grid can't render asynchronous components correctly and this causes the cell's width to be 0 when measured.
 * The UI squashes the columns to be almost invisible. This only happens when lit-components are rendered via custom renderer.
 *
 * Solution
 * This fixColumnWidths function will automatically resize the columns that have kat components.
 *
 * Implementation
 * On first render and when columns change size, a fixColumnWidths is invoked which finds all cells inside columns IF those columns have cell renderers.
 * FixColumnsWidth loops through each visible column and through each cell and it's children.
 * It calculates the width and if it's larger than what the column currently is set to, it corrects it.
 * The widths are saved in an object columnWidths to reduce extraneous calls.
 *
 * Known problems
 * Cells with vertically positioned lit elements will have their width's calculated wrong.
 * For example, if two kat-buttons (each 50px wide) are placed one on top of each other, they will be calculated as having 100px width which is not correct.
 * It doesn't ruin the experience because the buttons will be visible but the column will look wrong having twice as much room as it needs.
 * Users can specify a max-width to mitigate this issue.
 */
export declare const setAsyncColumnWidths: (gridApi: any, columnApi: any, component: any, columnWidths: any, limitedTo?: any[]) => void;
