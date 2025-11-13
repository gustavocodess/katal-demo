import { KatLitElement } from '../shared/base';
/**
 * @component {kat-progressbar} KatalProgressbar A progress bar shows users the progress of a finite operation, such as a download, file transfer, or installation.<br /> This component is deprecated. Use <a href="/components/progress/">Progress component</a> instead.
 * @deprecated Use Progress component instead.
 * @status Deprecated
 * @theme flo
 * @example WithoutLabel {"value": 50,"variant":"primary"}
 * @example WithLabel {"value": 20, "label": "Loading . . .","variant":"primary"}
 * @example HistogramBar {"value": 77,"variant":"secondary"}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatProgressbar extends KatLitElement {
    /**
     * The percentage complete of the operation. Accepts 0-100.
     * @type {string | number}
     */
    value?: number;
    /** The text to display in the progress bar. If attribute is missing the current value will be displayed. */
    label?: string;
    /**
     * The mode for the bar - Primary is default
     * @enum {value} primary Primary - Default
     * @enum {value} secondary Secondary
     */
    variant: string;
    static get styles(): import("lit-element").CSSResult[];
    _normalizedProgress(): number;
    render(): import("lit-html").TemplateResult;
}
