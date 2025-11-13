import { KatLitElement } from '../shared/base';
/**
 * @component {kat-spinner} KatalSpinner A spinner informs the user of the system status when an action with a short but unknown duration, such as loading or processing, is taking place in the background.<br /> This component is deprecated. Use <a href="/components/progress/">Progress component</a> instead.
 * @deprecated Use Progress instead.
 * @status Deprecated
 * @theme flo
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatSpinner extends KatLitElement {
    /**
     * The type of spinner to show
     * @enum {value} default The default spinner
     * @enum {value} inverted Inverted colors used for dark themes
     */
    variant: string;
    /**
     * The size of the spinner to display. Defaults to large
     * @enum {value} small A smaller size spinner icon
     * @enum {value} large A larger size spinner icon.  This is the default size
     */
    size: string;
    static get styles(): import("lit-element").CSSResult[];
    render(): import("lit-element").TemplateResult;
}
