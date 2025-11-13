import { KatLitElement } from '../shared/base';
/**
 * @component {kat-badge} KatalBadge Badges display a number or short text string to indicate attributes such as quantity, measurement, or status.
 * @status Production
 * @theme flo
 * @guideline Do Badges can only contain alphanumeric values.
 * @guideline Do Badges are always color-coded and positioned next to the object they are informing
 * @guideline Dont Do not include icons or imagery within the badge.
 * @guideline Dont Do not use badges to indicate status.
 * @example Success {"label": "Success Badge", "type":"success"}
 * @example Info {"label": "Informational Badge", "type":"info"}
 * @example Default {"label": "Default Badge", "type":"default"}
 * @example Warning {"label": "Warning Badge", "type":"warning"}
 * @example Danger {"label": "Danger Badge", "type":"danger"}
 * @example Angled {"label": "Angled Badge", "type":"default", "variant": "angled"}
 * @slot default Contents will be used as the main badge content.
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatBadge extends KatLitElement {
    /** The text that will be displayed to the user */
    label: string;
    /**
     * The type of badge to display to the user
     * @enum {value} default Used for a generic status or state
     * @enum {value} success Items that have positive meaning
     * @enum {value} warning Items that have negative meaning
     * @enum {value} danger Items with problems or that have been removed
     * @enum {value} info Items that are informational
     * @enum {value} tag Tag-style badges are used when displaying neutral values or messaging.
     */
    type: string;
    /**
     * The style of badge to display to users
     * @enum {value} default The default state for a badge
     * @enum {value} angled Badge that fits the corner of an element
     */
    variant: string;
    static get styles(): import("lit-element").CSSResult[];
    render(): import("lit-html").TemplateResult;
}
