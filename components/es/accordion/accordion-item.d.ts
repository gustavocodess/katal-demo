import { KatLitElement } from '../shared/base';
/**
 * @component {kat-accordion-item} KatalAccordionItem Accordion Items allow content to be hidden and broken into several collapsed sections. Customers have the ability to see one or more sections at a time. Accordion Items display introductory text with the rest hidden or collapsed.
 * @example SampleAccordionItem {"label": "My Accordion Item", "content": "<div>My Content to Hide</div>"}
 * @example WithBadge {"label": "My Accordion Item", "badge-label": "New", "content": "<div>My Content to Hide</div>"}
 * @guideline Do Content must be valid html <div>Hello World</div>
 * @guideline Do Use expandable sections beneath relevant items in the interface to reduce page length.
 * @guideline Do Only include non-actionable and secondary content in the collapsed area of the expandable sections.
 * @guideline Do Use sentence case (not title case)
 * @guideline Do Keep heading content short and actionable by avoiding articles (such as "a," "an," "the")
 * @guideline Dont Don’t hide error messages or critical information under an expandable section.
 * @guideline Dont Don't use long text for badge labels, badge label has a max width of 150px.
 * @theme flo
 * @slot label Contents will be used as the label (header text) section.
 * @slot badge Contents will be used as the header badge.
 * @slot default Contents will be used as the main collapsible content section.
 * @category Container
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatAccordionItem extends KatLitElement {
    /** Heading displayed for the accordion item */
    label?: string;
    /** Determines if the content should be displayed */
    expanded?: boolean;
    /**
     * Determines if the content should be remain expanded
     * within an accordion when it's siblings are expanded.
     */
    remainsExpanded?: boolean;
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
    /** Fires when item expands. */
    private _expand;
    /** Fires when item is collapses. */
    private _collapse;
    static get styles(): import("lit-element").CSSResult[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    focusHeader(e: any): void;
    toggleExpanded(): void;
    expand(): void;
    collapse(): void;
    private getIconName;
    private getArrowDirection;
    render(): import("lit-element").TemplateResult;
}
