import { KatLitElement } from '../shared/base';
/**
 * @component {kat-page-header} KatPageHeader Standardizes top-of-page information including the location and styling of alerts, the page title, and other common elements. Usage is recommended, but not required. If you don’t utilize this component, you should use ensure your page still has an H1 header and other, similar, elements in roughly the same order.
 * @example PageHeader {"header": "My Page", "subheader": "This is my custom page.  It allows you to manage things.", "content": "<kat-page-header-alerts><kat-alert variant=\"danger\" id=\"alert-0\">My Alert 0</kat-alert><kat-alert>My Alert 1</kat-alert></kat-page-header-alerts><kat-page-header-utility-links><kat-link href=\"#\">Link 1</kat-link><kat-link href=\"#\">Link 2</kat-link></kat-page-header-utility-links><kat-page-header-utility-actions><kat-button><kat-icon name=\"notifications\" size=\"small\"></kat-icon></kat-button><kat-button><kat-icon name=\"settings\" size=\"small\"></kat-icon></kat-button></kat-page-header-utility-actions><p>Introductory or explanatory body content. We expect this to be plaintext, but will not actively restrict content.</p><kat-page-header-page-actions><kat-button variant=\"tertiary\">Page Action</kat-button><kat-button variant=\"secondary\">Page Action</kat-button><kat-button variant=\"primary\">Page Action</kat-button></kat-page-header-page-actions>"}
 * @subcomponent ./page-header-alerts.ts
 * @subcomponent ./page-header-page-actions.ts
 * @subcomponent ./page-header-utility-links.ts
 * @subcomponent ./page-header-utility-actions.ts
 */
export declare class KatPageHeader extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    static slotMapping: {
        alerts: {
            name: string;
            allowed: string[];
        };
        pageActions: {
            name: string;
            allowed: string[];
        };
        utilityActions: {
            name: string;
            allowed: string[];
        };
        utilityLinks: {
            name: string;
            allowed: string[];
        };
    };
    /** Header that will be displayed. */
    header?: string;
    /** Header that will be displayed. */
    subheader?: string;
    render(): import("lit-element").TemplateResult;
}
