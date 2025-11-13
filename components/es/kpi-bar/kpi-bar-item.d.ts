import { KatLitElement } from '../shared/base';
/**
 * @component {kat-kpi-bar-item} KatKpiBarItem A simple trend chart
 * @status Production
 * @theme flo
 * @slot default Should be filled with visualization
 * @slot error Error message
 * @example Default {"label": "FBA Sales", "metric": "$1,234.00"}
 */
export declare class KatKpiBarItem extends KatLitElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Title text that will be displayed to the user. */
    label: string;
    /** The primary metric value to be displayed. */
    metric: string;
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
    /** Secondary details about the KPI to be displayed. */
    secondaryLabel?: string;
    /** Display a single control (icon button) to view additional info */
    showControlIcon?: boolean;
    /** Fires when control icon is clicked. */
    private _controlClick;
    _handleClick(): void;
    renderControlIcon(): import("lit-element").TemplateResult;
    renderTrend(): import("lit-element").TemplateResult;
    renderSecondaryLabel(): import("lit-element").TemplateResult;
    renderVisualization(): {};
    render(): import("lit-element").TemplateResult;
}
