import { KatLitElement } from '../shared/base';
/**
 * @component {kat-blueprint-manage-entity-list} KatBlueprintManageEntityList The Manage Entity List Blueprint allows Selling Partners to view and manage a large list of entities or a single type of entity, such as listings or orders, that have a consistent underlying structure. <a href="/design-system/blueprints/mel/">Learn more</a>.
 * @example Default { "content": "<kat-blueprint-manage-entity-list-identify><kat-page-header header=\"My Page\" subheader=\"This is my custom page. It allows you to manage things.\"><kat-page-header-alerts><kat-alert variant=\"danger\" id=\"alert-0\">My Alert 0</kat-alert><kat-alert>My Alert 1</kat-alert></kat-page-header-alerts><kat-page-header-utility-links><kat-link href=\"#\">Link 1</kat-link><kat-link href=\"#\">Link 2</kat-link></kat-page-header-utility-links><kat-page-header-utility-actions><kat-button><kat-icon name=\"notifications\" size=\"small\"></kat-icon></kat-button><kat-button><kat-icon name=\"settings\" size=\"small\"></kat-icon></kat-button></kat-page-header-utility-actions><p>Introductory or explanatory body content. We expect this to be plain text,but will not actively restrict content.</p><kat-page-header-page-actions><kat-button variant=\"tertiary\">Page Action</kat-button><kat-button variant=\"secondary\">Page Action</kat-button><kat-button variant=\"primary\">Page Action</kat-button></kat-page-header-page-actions></kat-page-header></kat-blueprint-manage-entity-list-identify><kat-blueprint-manage-entity-list-overview><kat-kpi-bar header=\"NA Sales Figures\" subheader=\"Last updated: Today at 11:07AM\"><div slot=\"kpi-bar-utility-actions\"><kat-dropdown value=\"us\"><kat-option value=\"ca\">Canada</kat-option><kat-option value=\"mx\">Mexico</kat-option><kat-option value=\"us\">United States</kat-option></kat-dropdown></div><kat-kpi-bar-item label=\"FBA sales\" metric=\"$1,234.00\" trend=\"increase\" secondary-label=\"Additional details\" show-control-icon><div>Bar Chart</div></kat-kpi-bar-item><kat-kpi-bar-item label=\"Units ordered-1\" metric=\"782\" trend=\"decrease\"><div>Line Chart</div></kat-kpi-bar-item><kat-kpi-bar-item label=\"Units inbound-1\" metric=\"1,416\" trend=\"increase\" secondary-label=\"+10% Weekly\"><div>Bar Chart</div></kat-kpi-bar-item><kat-kpi-bar-item label=\"Unfulfillable inventory-1\" metric=\"-\" show-control-icon><div>Data missing or unavailable for date range.</div></kat-kpi-bar-item><kat-kpi-bar-item label=\"Unfulfillable inventory-2\" metric=\"-\"><div>Pie Chart</div></kat-kpi-bar-item><kat-kpi-bar-item label=\"Units ordered-2\" metric=\"782\" trend=\"increase\" secondary-label=\"+20% Weekly\" show-control-icon><div>Line Chart</div></kat-kpi-bar-item><kat-kpi-bar-item label=\"Units inbound-2\" metric=\"1,416\" trend=\"neutral\" secondary-label=\"Total NA Sales\" show-control-icon><div>Bar Chart</div></kat-kpi-bar-item></kat-kpi-bar></kat-blueprint-manage-entity-list-overview><kat-blueprint-manage-entity-list-focus><kat-tabs><kat-tab tab-id=\"first\" label=\"Neutral\" secondary-label=\"US sales only\" metric=\"Sales\" trend=\"neutral\" trend-polarity=\"neutral\" status=\"New\">Neutral Tab Content</kat-tab><kat-tab tab-id=\"second\" label=\"Negative\" secondary-label=\"-28% weekly\" metric=\"Shipping Delay\" trend=\"decrease\" trend-polarity=\"positive\"><span slot=\"status\">Slotted</span>Negative Tab Content</kat-tab><kat-tab tab-id=\"third\" label=\"Positive\" secondary-label=\"That can't be good\" metric=\"Latency\" trend=\"increase\" trend-polarity=\"negative\">Positive Tab Content</kat-tab><kat-tab tab-id=\"fourth\" label=\"No Data\" trend=\"missing\"><span slot=\"status\">New</span><span slot=\"status\" class=\"error-status\">2 errors</span></kat-tab></kat-tabs></kat-blueprint-manage-entity-list-focus><kat-blueprint-manage-entity-list-action><em>Choose one from DataGrid / Tables, Vertical List, or Grid.</em></kat-blueprint-manage-entity-list-action>" }
 * @slot default Blueprint content.  Deprecated - please use section-specific subcomponents.
 * @subcomponent ./blueprint-manage-entity-list-identify.ts
 * @subcomponent ./blueprint-manage-entity-list-overview.ts
 * @subcomponent ./blueprint-manage-entity-list-focus.ts
 * @subcomponent ./blueprint-manage-entity-list-action.ts
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatBlueprintManageEntityList extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    static slotMapping: {
        identify: {
            name: string;
            allowed: any[];
        };
        overview: {
            name: string;
            allowed: any[];
        };
        focus: {
            name: string;
            allowed: any[];
        };
        action: {
            name: string;
            allowed: any[];
        };
    };
    render(): import("lit-element").TemplateResult;
}
