import { KatLitElement } from '../shared/base';
/**
 * @component {kat-section-header} KatSectionHeader The Section Header divides a larger page into smaller, more manageable sections. This may be done as a part of an Entity Detail page or a Workflow.
 * @slot default Optional section content.
 * @example Default {"content": "<p>Section Content</p>", "header": "Section Header", "status": "Status", "action-label": "Action", "action-icon": "info", "expandable": true}
 * @example NotCollapsible {"content": "<p>Section cannot be collapsed</p>", "header": "Action Icon Only", "status": "Error", "status-type": "danger", "action-icon": "gear" }
 * @example StartingCollapsed {"content": "<p>Section starts collapsed</p>", "header": "Action Label Only", "status": "Success", "status-type": "success", "expandable": true, "collapsed": true }
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatSectionHeader extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Header that will be displayed. */
    header?: string;
    /** Status that will be displayed. */
    status?: string;
    /** Status type used when `status` is set.  Default is `default`.
     * @enum {value} default Used for a generic status or state
     * @enum {value} success Items that have positive meaning
     * @enum {value} warning Items that have negative meaning
     * @enum {value} danger Items with problems or that have been removed
     * @enum {value} info Items that are informational
     * @enum {value} tag Tag-style badges are used when displaying neutral values or messaging.
     */
    statusType?: string;
    /** Label to use for the action-button. Reduces to `action-icon` at smaller breakpoints if provided. */
    actionLabel?: string;
    /** Icon to use for the action-button.  See `kat-icon` for all options. */
    actionIcon?: string;
    /**
     * Locale to identify the language used in fixed labels.
     * Use this property/attribute to override the automatic language detection.
     * @type {string}
     */
    locale?: string;
    /** Whether the section is able to be expanded.  Default is false. */
    expandable?: boolean;
    /** Whether the content provided is expanded.  Default is true when expandable is true. */
    collapsed?: boolean;
    /** Triggers when the action button is clicked. */
    private _actionEvent;
    /** Broadcasts when the section is expanded. */
    private _expand;
    /** Broadcasts when the section is collapsed. */
    private _collapse;
    private _toggle;
    private _handleActionClick;
    private _handleSectionClick;
    private _handleToggleClick;
    private _getRenderedHeader;
    private _getRenderedStatus;
    private _getRenderedAction;
    private _getRenderedToggle;
    render(): import("lit-element").TemplateResult;
}
