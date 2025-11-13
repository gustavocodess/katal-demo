import { KatLitElement } from '../shared/base';
import { KatToastGroup, Toast } from './toast-group';
export interface FeatureResult {
    dismissalType: 'closed' | 'expired' | 'bumped';
}
export declare class KatToast extends KatLitElement {
    constructor(toastData: Toast);
    static get styles(): import("lit-element").CSSResult[];
    /** The text that will be displayed.*/
    description: string;
    removed?: boolean;
    /** The text to display in the CTA link*/
    actionText?: string;
    /** Used by the ToastGroup to manage toasts. Must be created manually by the user */
    id: string;
    /**
     * If true, toast will not auto-dismiss. If false, user needs to click X to dismiss it.
     */
    persistent: boolean;
    /** The reference to the kat-toast-group that is coordinating this toast. */
    _toastGroup?: KatToastGroup;
    /**
     * The state of the toast - Default is info
     * @enum {value} info Info toast - Default
     * @enum {value} success Success toast
     * @enum {value} danger Danger toast
     * @enum {value} warning Warning toast
     */
    variant: 'info' | 'warning' | 'danger' | 'success';
    /** The optional callback that fires when a cta is clicked. */
    ctaClicked?: (toast: Toast) => void;
    /** The optional callback that fires when a toast is closed. */
    toastClosed?: (toast: Toast) => void;
    /** The optional callback that fires when a toast is opened. */
    toastOpened?: (toast: Toast) => void;
    _toastData?: Toast;
    _formattedDescription?: string;
    lifespan: number;
    /**
     * Internal event emitter
     */
    private _dismissEmitter;
    _dismissToast(): void;
    private _emitToastClosedEvent;
    private _actionOnKey;
    /**
     * This method is called by the toastGroup and should not be called by users.
     * When a toast is 'opened', it means it is being displayed at the top of the toast queue
     * and will either be dismissed via button press or expired due to a timer.
     *
     * It waits for the first of two promises:
     * - First promise is the timer (only if toast is not persistent)
     * - Second promise listens for the 'X' button to be pressed by user (via _dismiss emitter)
     */
    _open(): Promise<FeatureResult>;
    private _actionClicked;
    render(): import("lit-element").TemplateResult;
    updated(changedProps: Map<string, any>): void;
}
