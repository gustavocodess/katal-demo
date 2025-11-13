import { KatLitElement } from '../shared/base';
declare enum StatusIndicatorVariants {
    success = 0,
    error = 1,
    alert = 2,
    information = 3,
    pending = 4,
    loading = 5
}
declare type StatusIndicatorVariant = keyof typeof StatusIndicatorVariants;
/**
 * @component {kat-statusindicator} KatalStatusindicator A status indicator quickly communicates the status of a specific item, action, or other resource. This component is small and is intended to be embedded into tables, lists, or other containers.
 * @example Success {"variant": "success", "label":"Success"}
 * @example Error {"variant": "error", "label":"Error"}
 * @example Alert {"variant": "alert", "label":"Alert"}
 * @example Information {"variant": "information", "label":"Information"}
 * @example Pending {"variant": "pending", "label":"Pending"}
 * @example Loading {"variant": "loading", "label":"Loading"}
 * @status Production
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatStatusindicator extends KatLitElement {
    /**
     * The type of indicator to display to the user.
     * @enum {value} success success
     * @enum {value} error error
     * @enum {value} alert alert
     * @enum {value} information information
     * @enum {value} pending pending
     * @enum {value} loading loading
     */
    variant: StatusIndicatorVariant;
    /** The text that will be displayed to the user. */
    label: string;
    /** The label used for screen readers. If omitted, the `label` will be used. */
    katAriaLabel?: string;
    static get styles(): import("lit-element").CSSResult[];
    render(): import("lit-element").TemplateResult;
}
export {};
