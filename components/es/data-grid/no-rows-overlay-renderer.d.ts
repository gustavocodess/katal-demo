import { GridFilterModule } from './grid-filter-module';
declare class CustomNoRowsOverlay {
    private eGui;
    init(params: {
        filterModule: GridFilterModule;
        noFilteredResultsMessage?: string;
        noResultsMessage?: string;
    }): void;
    refresh(): boolean;
    getGui(): HTMLElement;
}
export { CustomNoRowsOverlay };
