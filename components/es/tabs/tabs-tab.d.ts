import { KatLitElement } from '../shared/base';
/**
 * @component {kat-tab} KatTab A tab element used to populate a kat-tabs element.
 * @slot default Elements without a named slot attribute appear in content of the tab pane.
 * @slot label The contents of the tab's label. Takes precedence over the `label` attribute.  Must be "SPAN"
 * @slot status An additional label to mark a tab with special significance. Takes precedence over status attribute.
 */
export declare class KatTab extends KatLitElement {
    /** The ID of the tab. Should be unique among the set of tabs. The `selected` attribute of the parent `kat-tabs` element will update to this value when this tab is selected. */
    tabId: string;
    /** The contents of the tab's label. */
    label?: string;
    /** A secondary label for additional context. */
    secondaryLabel?: string;
    /** The name of a metric to be displayed in the tab contents. An important summary of the information underneath the tab. */
    metric?: string;
    /**
     * The trend of a metric being displayed. Intended to be used with the `metric` property.
     * @enum {value} increase Increase in the observed value.
     * @enum {value} decrease Decrease in the observed value.
     * @enum {value} neutral No variation in the observed value.
     * @enum {value} missing No data is available.
     */
    trend?: 'increase' | 'decrease' | 'neutral' | 'missing';
    /**
     * The polarity of the trend line.
     * @enum {value} positive The observed value has positive impact.
     * @enum {value} negative The observed value has negative impact.
     * @enum {value} neutral The observed value has no impact.
     */
    trendPolarity?: 'positive' | 'negative' | 'neutral';
    /** An additional label to mark a tab with special significance.
     * Multiple statuses can be applied through the `status` slot. */
    status?: string;
    /** A read-only attribute, whether this tab is selected. To programmatically set the selected tab, use the parent kat-tabs' `selected` property instead. */
    selected?: boolean;
    /** A read-only attribute, whether this tab is selected. To programmatically set the selected tab, use the parent kat-tabs' `selected` property instead. */
    overflowTabSelected?: boolean;
    private _select;
    /** @private */
    private _invalidate;
    /** @private */
    private _overflowChildBlur;
    static get styles(): import("lit-element").CSSResult[];
    _uniqueId: string;
    private _label;
    private _content;
    private _childrenChanged;
    updated(changed: any): void;
    focus(): void;
    focusContent(): void;
    _handleClick(): void;
    _handleBlur(e: any): void;
    _mouseDownHandler(): void;
    _keydown(e: any): void;
    renderTrend(): import("lit-element").TemplateResult;
    renderSecondaryLabel(): import("lit-element").TemplateResult;
    renderMetric(): import("lit-element").TemplateResult;
    render(): import("lit-element").TemplateResult;
}
