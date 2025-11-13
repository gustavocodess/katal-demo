import { KatLitElement } from '../shared/base';
/**
 * @component {kat-section-header-group} KatSectionHeaderGroup <code>Section header group</code> creates a single container with multiple sections underneath. Each section has a <a href="/design-system/components/section-header">section header</a> for a title, and can contain free-form body content. This component is useful, as an example, for displaying small sets of details related to a specific item. For example, you may use it to display details about a single entity (a shipment, an order, etc), grouped into individual sections.
 * @example Default { "content": "<kat-section-header header=\"Section A\"><p>Content A</p></kat-section-header><kat-section-header header=\"Section B\"><p>Content B</p></kat-section-header><kat-section-header header=\"Section C\"><p>Content C</p></kat-section-header><kat-section-header header=\"Section D\"><p>Content D</p></kat-section-header><kat-section-header header=\"Section E\"><p>Content E</p></kat-section-header><kat-section-header header=\"Section F\"><p>Content F</p></kat-section-header><kat-section-header header=\"Section G\"><p>Content G</p></kat-section-header><kat-section-header header=\"Section H\"><p>Content H</p></kat-section-header>" }
 */
export declare class KatSectionHeaderGroup extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Number of columns at XXL breakpoint. See `Grid` component for default. */
    colsXXL?: number;
    /** Number of columns at XL breakpoint. See `Grid` component for default. */
    colsXL?: number;
    /** Number of columns at L breakpoint. See `Grid` component for default. */
    colsL?: number;
    /** Number of columns at M breakpoint. See `Grid` component for default. */
    colsM?: number;
    /** Number of columns at S breakpoint. See `Grid` component for default. */
    colsS?: number;
    render(): import("lit-element").TemplateResult;
}
