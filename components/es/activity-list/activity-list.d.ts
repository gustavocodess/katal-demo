import { KatLitElement } from '../shared/base';
/**
 * @component {kat-activity-list} KatActivityList The Activity List component standardizes the display of a activities the user might wish to complete in a horizontal carousel. These activities could be (and aren’t limited to) work-in-progress tasks to be continued or recommended actions.
 * @subcomponent ./activity-list-item.ts
 * @status Production
 * @example Default {
 *    "header": "In-Progress Shipments",
 *    "subheader": "Last updated: Today at 11:07AM",
 *    "content": "
 *      <kat-activity-list-item header='Task 1' timestamp='Last updated: 3 minutes ago'>
 *        <kat-button slot='primary-action' variant='tertiary'>
 *          Resume
 *        </kat-button>
 *        <kat-dropdown-button single-target slot='secondary-actions' options='[{\"label\":\"Edit\",\"action\":\"edit\"}]'></kat-dropdown-button>
 *      </kat-activity-list-item>
 *      <kat-activity-list-item header='Task 2' timestamp='Last updated: 3 minutes ago'>
 *        <kat-button slot='primary-action' variant='tertiary'>
 *          Resume
 *        </kat-button>
 *        <kat-dropdown-button single-target slot='secondary-actions' options='[{\"label\":\"Edit\",\"action\":\"edit\"}]'></kat-dropdown-button>
 *      </kat-activity-list-item>
 *      <kat-activity-list-item header='Task 3' timestamp='Last updated: 3 minutes ago'>
 *        <kat-button slot='primary-action' variant='tertiary'>
 *          Resume
 *        </kat-button>
 *        <kat-dropdown-button single-target slot='secondary-actions' options='[{\"label\":\"Edit\",\"action\":\"edit\"}]'></kat-dropdown-button>
 *      </kat-activity-list-item>
 *      <kat-activity-list-item header='Task 4' timestamp='Last updated: 3 minutes ago'>
 *        <kat-button slot='primary-action' variant='tertiary'>
 *          Resume
 *        </kat-button>
 *        <kat-dropdown-button single-target slot='secondary-actions' options='[{\"label\":\"Edit\",\"action\":\"edit\"}]'></kat-dropdown-button>
 *      </kat-activity-list-item>
 *    "}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatActivityList extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    constructor();
    /**
     * The title of the module, summarizing the content it contains.
     */
    header: string;
    /**
     * A secondary text area for secondary or clarifying information,
     * such as a "last updated" timestamp.
     */
    subheader: string;
    currentPage: number;
    cardsPerPage: number;
    totalPages: number;
    maxPageSegments: number;
    firstUpdated(): void;
    updated(changedProperties: any): void;
    private getActivityCards;
    private handleWindowResize;
    private handleCardScroll;
    private handleSlotChange;
    private setupScrollObserver;
    private updateButtonState;
    private getPageOfCard;
    private calcCardsPerPage;
    private calcMaxPageSegments;
    private calcTotalPages;
    private setCardsPerPageAttributes;
    private handleLeftClick;
    private handleRightClick;
    private handleDotClick;
    private renderDot;
    private renderDots;
    private getCardsOnPage;
    /**
     * Transitions to the indicated page (zero-based indexing). Pages below or above the limit will transition
     * to the first or last page, respectively.
     * @param {number} newPage The page to transition to.
     * @katalmethod
     */
    goToPage(newPage: number): void;
    render(): import("lit-element").TemplateResult;
}
