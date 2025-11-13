import { KatToast } from './toast';
interface ManagedToast extends KatToast {
    next?: ManagedToast;
    prev?: ManagedToast;
}
interface ExtendedHTMLDivElement extends HTMLDivElement {
    prev?: ManagedToast | ExtendedHTMLDivElement;
    next?: ManagedToast | ExtendedHTMLDivElement;
}
/** ToastManager needs to look up Toasts by id but it also needs to be able to re-order the toasts so a regular Map
 * won't do. The doubly-linked list combined with the Map can do both things more efficiently (time-wise) than an array
 * for only a small cost of additional 'space'.*/
declare type LinkedToast = ManagedToast | ExtendedHTMLDivElement;
/**
 * ToastManager reduces the complexity of ToastGroup by handling the logic of linking toasts and changing their order.
 * ToastGroup's responsibility is to be the receptor of `toasts` and handles their rendering and related events.
 * By keeping these two roles separate, future revisions to how toasts work can be made with less rework. Testing is
 * also less of a burden as ToastManager is not a lit component.
 */
export declare class ToastManager {
    private head?;
    private tail?;
    private toastMap;
    constructor();
    getToast(id: string): KatToast;
    getToasts(): any[];
    addToast(toast: LinkedToast): void;
    private convertIdToString;
    private _appendToTail;
    private swapToasts;
    private _createLinkableDiv;
    removeToast(id: string): Promise<string>;
    private _removeFiller;
    hasToast(toast: KatToast | string): boolean;
}
export {};
