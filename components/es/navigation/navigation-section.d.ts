import { HeadlessExpander } from '../headless/expander';
/**
 * @component {kat-navigation-section} KatalNavigationSection This component is used in the vertical kat-navigation component to allow you to create a single level of nested links.
 * @status Production
 * @theme flo
 * @guideline Do Only use this component as a part of kat-navigation in the vertical layout. It does not provide any other option.
 * @guideline Do Ensure your label accurately reflects all of the links underneath, even when collapsed.
 * @guideline Dont Don’t use the default <code>expander</code> instead of this component.
 * @example Vertical { "content": "<div>Info Button with Icon</div>" }
 * @slot default Contents will be used as the main collapsible content section.
 * @category Container
 */
export declare class KatNavigationSection extends HeadlessExpander {
    static styles: import("lit-element").CSSResult[];
    private hz;
    firstUpdated(): void;
    private _handleActive;
}
