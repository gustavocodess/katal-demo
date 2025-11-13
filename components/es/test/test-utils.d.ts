export function triggerKeyboardEvent(element: any, keyCode: any, type?: string, options?: {
    bubbles: boolean;
    composed: boolean;
    cancelable: boolean;
}): void;
export function triggerEvent(element: any, type: any, otherProps?: {}, options?: {
    bubbles: boolean;
    composed: boolean;
    cancelable: boolean;
}): void;
export function triggerMouseEvent(element: any, eventName: any, options?: {}): void;
export function shadowQuery(selector: any, el: any): any;
export function lightQuery(selector: any, el: any): any;
/**
 * @param sandbox sinon sandbox instance
 * @param MobileHelpers imported instance of ../utils/mobile-helpers
 * @param hasMatches {boolean} mocks if viewport width is <= 720px
 * @param hasClass {boolean} mocks if body has MOBILE_ENHANCEMENTS_INCLUDE_CLASSNAME
 */
export function mockMobileHelpers(sandbox: any, MobileHelpers: any, hasMatches: boolean, hasClass: boolean): void;
export function getSlot(element: any, slot: any): any;
export function getDefaultSlot(element: any): any;
export function setScreenSize(element: any, width: any, height: any): Promise<void>;
export function resetScreenSize(element: any): Promise<void>;
export function elementsInSlot(slot: any): any;
export function numberOfElementsInSlot(slot: any): any;
