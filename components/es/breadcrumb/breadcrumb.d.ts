import { KatLitElement } from '../shared/base';
import { KatBreadcrumbItem } from './breadcrumb-item';
/**
 * @component {kat-breadcrumb} KatalBreadcrumb A breadcrumb is a series of horizontal links that allow users to understand their current place in the navigation hierarchy and navigate back to higher-level pages.
 * @slot default Should be filled with `kat-breadcrumb-item` elements.
 * @subcomponent ./breadcrumb-item.ts
 * @guideline Breadcrumbs should always appear at the top of a page.
 * @guideline Do Use "kat-breadcrumb-item" children.
 * @guideline Dont It is not recommended to use breadcrumbs in multiple places on a page or in the middle of a page.
 * @example SetViaHtml {"content": "<kat-breadcrumb-item label=\"Parent\" href=\"#\"></kat-breadcrumb-item><kat-breadcrumb-item label=\"Group\" href=\"#\"></kat-breadcrumb-item><kat-breadcrumb-item label=\"Category\" href=\"#\"></kat-breadcrumb-item><kat-breadcrumb-item label=\"Current Category\" href=\"#\"></kat-breadcrumb-item>"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatBreadcrumb extends KatLitElement {
    constructor();
    /** Aria role filling in for semantic HTML */
    role: string;
    /** Displays a dedicated home icon link, with the URL provided */
    homeHref?: string;
    /** Slotted KatBreadcrumbItems. Does not include the homeHref item. */
    breadcrumbItems: KatBreadcrumbItem[];
    collapseBreadcrumbItems: boolean;
    /**
     * Observes mobile viewport width as state so that Breadcrumb only reacts when
     * this changes values, instead of on every resize event.
     */
    isMobileView: boolean;
    static get styles(): import("lit-element").CSSResult[];
    private handleWindowResize;
    private toggleHidden;
    /**
     * Used on mobile views.
     * Hides all items except Home, top-level category, and the current page under an `...`
     */
    hideBreadcrumbItems(): void;
    showBreadcrumbItems(): void;
    renderCollapsedBreadcrumbItem(): void;
    updated(changedProperties: Map<string, any>): void;
    firstUpdated(): void;
    render(): import("lit-element").TemplateResult;
}
