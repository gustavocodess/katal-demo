import { KatLitElement } from '../shared/base';
/**
 * @component {kat-breadcrumb-item} KatalBreadcrumbItem Breadcrumbs is a graphical control element used as a navigational aid in user interfaces. It allows users to keep track of their locations within websites.
 * @guideline Do Use "kat-breadcrumb-item" children.
 * @example SetViaHtml {"content": "<kat-breadcrumb-item label=\"Parent\" href=\"#\"></kat-breadcrumb-item><kat-breadcrumb-item label=\"Group\" href=\"#\"></kat-breadcrumb-item><kat-breadcrumb-item label=\"Category\" href=\"#\"></kat-breadcrumb-item><kat-breadcrumb-item label=\"Current Category\" href=\"#\"></kat-breadcrumb-item>"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatBreadcrumbItem extends KatLitElement {
    /** The label of your breadcrumb item */
    label?: string;
    /** The link where the breadcrumb item leads */
    href?: string;
    /** Render the breadcrumb item as a katal icon */
    iconName?: string;
    /** Aria role filling in for semantic HTML */
    role: string;
    static get styles(): import("lit-element").CSSResult[];
    render(): import("lit-element").TemplateResult;
}
