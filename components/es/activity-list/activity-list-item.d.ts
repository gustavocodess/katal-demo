import { KatLitElement } from '../shared/base';
/**
 * @component {kat-activity-list-item} KatActivityListItem An activity card intended to be slotted into an Activity List.
 * @status Production
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatActivityListItem extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /**
     * The header content of the list-item.
     */
    header: string;
    /**
     * A string for displaying the timestamp of the card such as "Last updated: HH:MM:SS" or "Last updated 3 seconds ago"
     */
    timestamp: string;
    render(): import("lit-element").TemplateResult;
}
