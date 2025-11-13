import { EventEmitter, KatLitElement } from '../shared/base';
import { KatToast } from './toast';
import { ToastManager } from './toast-manager';
export interface Toast {
    description: string;
    id: string;
    variant?: 'info' | 'warning' | 'danger' | 'success';
    persistent?: boolean;
    actionText?: string;
    ctaClicked?: (toast: Toast) => void;
    toastClosed?: (toast: Toast) => void;
    toastOpened?: (toast: Toast) => void;
}
/**
 * @component {kat-toast-group} KatToastGroup Renders toasts in a FIFO queue. A toast is a non-disruptive message that provides quick, at-a-glance feedback on the outcome of an action. It is used to convey general confirmation or actions that aren’t critical. Toasts will auto-dismiss after 5 seconds unless specified as persistent.
 * @guideline Do Create the KatToastGroup near the root of your application. <strong>This component is a beta component and might be updated with breaking changes to its interface.</strong>
 * @guideline Dont Create more than one KatToastGroup.
 * @status Production
 * @requires Toast:../es/toast-group
 * @theme flo
 * @example Default {"script":"setTimeout((()=>{const t=document.querySelector(\".playground-preview-component\");let demo;if (t.querySelector('.demo')) {demo = t.querySelector('.demo')} else {console.log('did not find demo');demo = document.createElement('div');demo.classList.add('demo');t.appendChild(demo);};demo?(demo.innerHTML=\"<kat-toast-group></kat-toast-group><kat-button id='api-show' style='margin-right: 10px'>Toast</kat-button><kat-button id='api-show-persist'>Persistent Toast</kat-button><style>.demo-buttons{display:flex;flex-direction:column;overflow:hidden}.demo-buttons button{white-space:nowrap}html{height:100%}.katal{display:flex;height:calc(100% - 32px);flex-direction:column-reverse}.dock{position:absolute;right:0;display:flex;flex-direction:column}</style>\",setTimeout((()=>{let t=[\"success\",\"warning\",\"info\",\"danger\"],e=0;const o=document.querySelector(\"kat-toast-group\"),i=document.querySelector(\"#api-show-persist\"),n=document.querySelector(\"#api-show\");o&&i&&n?(n.addEventListener(\"click\",(()=>{e++,o.openToast({description:\" Lorem ipsum dolor sit amet, consectetur adipiscing elit \",actionText:\"Click Here\",variant:t[e%4],persistent:!1,id:e,guid:\"api-test\"+e})})),i.addEventListener(\"click\",(()=>{e++,o.openToast({description:\" Lorem ipsum dolor sit amet, consectetur adipiscing elit \",actionText:\"Click Here\",variant:t[e%4],id:e,persistent:!0,guid:\"api-test\"+e})}))):console.warn(\"missing something: \",o,i,n)}),1500)):console.warn(\"no playground\")}),1500);"}
 */
export declare class KatToastGroup extends KatLitElement {
    /**
     * @typedef {Object} Toast
     * @type {object}
     * @property {string} description Required.  The text that will be displayed.
     * @property {string} id Required. The id of the toast. Must be unique.
     * @property {boolean} persistent Optional. If true, toast will not auto-dismiss. If false, user needs to click X to dismiss it.
     * @property {string} actionText Optional. The text to display in the CTA link.
     * @property {(t:Toast)=>void} ctaClicked Optional. The callback that fires when a cta is clicked.
     * @property {(t:Toast)=>void} toastClosed Optional. The callback that fires when a toast is closed.
     * @property {(t:Toast)=>void} toastOpened Optional. The callback that fires when a toast is opened.
     */
    static get styles(): import("lit-element").CSSResult[];
    /** The list of new toasts to display. Do not include toasts that have previously been shown because they will be duplicated.*/
    toasts: Toast[];
    /**  Fires when the user clicks the cta. Only happens if `action-text` property is provided. */
    _ctaClickedEventEmitter: EventEmitter<{
        toast?: Toast;
    }>;
    /**  Fires when the toast is dismissed. */
    _toastClosedEventEmitter: EventEmitter<{
        toast?: Toast;
    }>;
    /**  Fires when the toast is opened. */
    _toastOpenedEventEmitter: EventEmitter<{
        toast?: Toast;
    }>;
    toastManager: ToastManager;
    /** The toast content to be rendered. */
    openedToasts: KatToast[];
    /** Holds the kat-toast elements that are moved to the exiting-animation-space */
    closingToasts: Record<string, KatToast>;
    /** internal tracker used to control first toast animations*/
    private toastsWereAdded;
    /**
     *  API Method to show a toast. Only 5 toasts can be shown at a time. After 5 are shown, the first toast will be removed when a new toast is added.
     *
     * @param toast
     *
     * @katalmethod
     */
    openToast(toast: Toast): KatToast;
    /**
     * API Method to close a toast.
     * @param toast The id or KatToast to be closed
     *
     * @katalmethod
     */
    closeToast(toast: KatToast | string): void;
    /**
     * Called only internally and by KatToast.
     * @param t The Toast to be closed
     */
    _hide(t: KatToast): void;
    private _measureOutgoingToast;
    private _open;
    render(): import("lit-element").TemplateResult;
    updated(changedProps: any): void;
}
