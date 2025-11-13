import { KatTabs } from '../tabs';
import { KatTabOverflow } from '../tabs-overflow';
import { KatTab } from '../tabs-tab';
export declare class OverflowController {
    primaryChildTabs: (KatTab | KatTabOverflow)[];
    ref: KatTabs;
    overflowTab: KatTabOverflow;
    overflowChildTabs: KatTab[];
    hiddenTab: KatTab;
    tabBeforeOverflow: KatTab;
    isInitialOverflowChildBeingClicked: boolean;
    initialOverflowTabSelected: number;
    lastSelectedOverflowTab: null | KatTab;
    constructor(ref: KatTabs);
    initializeOverflowTab(): void;
    _replaceHiddenTabContent(selectedOverflowTab: KatTab): void;
    setSelectedTab(): void;
    setNextOverflowSelected(e: any): void;
    arrowIntoOverflow(): void;
    overflowNavigationWhenClosed(e: KeyboardEvent): void;
    overflowVisibleArrow(e: KeyboardEvent, nextTab: any): void;
    _getSelectedOverflowTab(): KatTab;
    _setSelected(id: string): void;
    _updateChildTabs(): void;
    _setFocusAndSelectionForOverflowChildTabs(selectedOverflowTab: any): void;
    _handleOverflowBlur(e: any): void;
    _clickOverflowChildTabForTheFirstTime(): void;
    _selectTab(): void;
}
