import { KatLitElement } from '../shared/base';
import { KatTabOverflow } from './tabs-overflow';
import { KatTab } from './tabs-tab';
import { OverflowController } from './controller/overflow-controller';
/**
 * @component {kat-tabs} KatalTabs Tabs allow users to switch between sections of related content on a single page.
 * @slot default Should be filled with `kat-tab` elements.
 * @guideline Do Ensure that tab-id properties of all child kat-tabs elements are unique.
 * @guideline Do Use tabs for organizing discrete blocks of information.
 * @guideline Do Use no more than seven tabs in a tab view to help maintain an uncluttered UI and reduce cognitive load for customers.
 * @guideline Do All kat-tabs children must be direct children.
 * @guideline Do Use spans for slots. Using anything else like a div results in UI alignment issues.
 * @guideline Dont Don't use tabs as steps or navigation.
 * @guideline Dont Don't hide error messages or critical information inside tabs.
 * @guideline Dont Don't use tabs to create flows.
 * @subcomponent ./tabs-tab.ts
 * @example SampleTabs {"selected": "2", "content": "<kat-tab status=\"NEW\" tab-id=\"1\" label=\"tab1\">tab 1 content</kat-tab><kat-tab tab-id=\"2\" label=\"tab2\">tab 2 content</kat-tab>"}
 * @example Slots {"selected": "2", "content": "<kat-tab tab-id=\"1\"><span slot=\"label\"><kat-icon name=\"account_balance_wallet\" size=\"small\"></kat-icon>tab1</span><kat-icon slot=\"status\" name=\"ac_unit\" size=\"small\"></kat-icon>tab 1 content</kat-tab><kat-tab tab-id=\"2\"><span slot=\"label\">tab2</span>tab 2 content</kat-tab>"}
 * @example Metric {"selected": "2", "content": "<kat-tab status=\"New\" tab-id=\"1\" label=\"Neutral\" secondary-label=\"US sales only\" metric=\"Sales\" trend=\"neutral\" trend-polarity=\"neutral\">tab 1 content</kat-tab><kat-tab tab-id=\"2\" label=\"Decrease\" secondary-label=\"-28% weekly\" metric=\"Shipping Delay\" trend=\"decrease\" trend-polarity=\"positive\">tab 2 content</kat-tab><kat-tab tab-id=\"3\" label=\"Increase\" secondary-label=\"That can't be good\" metric=\"Latency\" trend=\"increase\" trend-polarity=\"negative\">tab 3 content</kat-tab>"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatTabs extends KatLitElement {
    /** The name of the tab currently being displayed. Defaults to showing the first tab. */
    selected?: string;
    /** The number of tabs before they start getting put into an overflow tab */
    tabsBeforeOverflow?: number;
    /**
     * When true, forces tabs to expand to the full-width the the tab container.
     * When false, tabs will only expand to the width of their inner content.
     * Defaults to false.
     */
    fullWidthTabs?: boolean;
    static get styles(): import("lit-element").CSSResult[];
    _selectedTab: any;
    _userInitiated: boolean;
    overflowController: OverflowController | null;
    overflowTab: KatTabOverflow | null;
    childTabs: (KatTab | KatTabOverflow)[];
    /** Fires when the selected tab has changed. The event detail contains "selected" which is the target tab to display. The event can be cancelled to prevent the tab from changing. */
    private _change;
    _root: HTMLElement;
    _insert_location: HTMLElement;
    constructor();
    connectedCallback(): void;
    getChildTabs(): (KatTabOverflow | KatTab)[];
    firstUpdated(): void;
    updated(changed: any): void;
    _selectTab(e?: Event): void;
    _setSelected(id: any): void;
    _handleResize(e?: Event): void;
    _handleSelected(e: any): void;
    _overflowBlur(e: any): void;
    render(): import("lit-element").TemplateResult;
}
