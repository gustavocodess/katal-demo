import { KatLitElement } from '../shared/base';
/**
 * @component {kat-expander} KatalExpander Expanders allow content to be broken into independent sections that can be expanded or collapsed. This allows content to be abbreviated for users when space is at a premium or when not all content is relevant for all users.
 * @example SampleExpander {"label": "My Expander", "content": "<div>My Content to Hide</div>"}
 * @example WithBadge {"label": "My Expander", "content": "<div slot=\"badge\"><kat-badge>New</kat-badge></div><div>My Content to Hide</div>"}
 * @guideline Do Content must be valid HTML. <div>Hello World</div>
 * @guideline Do Use expandable sections beneath relevant items in the interface to reduce page length.
 * @guideline Do Only include non-actionable and secondary content in the collapsed area of the expandable sections.
 * @guideline Do Use sentence case (not title case).
 * @guideline Do Keep heading content short and actionable by avoiding articles (such as "a," "an," "the").
 * @guideline Dont Don’t hide error messages or critical information under an expandable section.
 * @guideline Dont Don't use long text for badge labels. Badge labels have a max width of 150px.
 * @status Production
 * @htmlExample - <div>My Content here</div>
 * @theme flo
 * @slot label Contents will be used as the label (header text) section.
 * @slot badge Contents will be used as the header badge.
 * @slot toggle Contents will be used as the toggle indicator.
 * @slot default Contents will be used as the main collapsible content section.
 * @category Container
 * @a11y {keyboard}
 * @a11y {contrast}
 * @a11y {sr}
 */
export declare class KatExpander extends KatLitElement {
    /** Heading displayed for the expander */
    label?: string;
    /** Determines if the content should be displayed */
    expanded?: boolean;
    /** Text to display in an optional badge */
    badgeLabel?: string;
    /**
     * The type of badge to display to the user
     * @enum {value} default Used for a generic status or state
     * @enum {value} success Items that have positive meaning
     * @enum {value} warning Items with problems or that have been removed
     * @enum {value} info Items that are actionable
     */
    badgeType?: string;
    /** Fires when the expander is expanded. */
    private _expand;
    /** Fires when the expander is collapsed. */
    private _collapse;
    static get styles(): import("lit-element").CSSResult[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    private _rerender;
    focusHeader(e: any): void;
    toggleExpander(): Promise<void>;
    private getExpanderIconName;
    private getArrowDirection;
    render(): import("lit-html").TemplateResult;
}
