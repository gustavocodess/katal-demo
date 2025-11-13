export namespace CONTAINER_WIDTHS {
    const max: number;
    const xxlarge: number;
    const xlarge: number;
    const large: number;
    const medium: number;
    const mobile: number;
}
export const CONTAINER_WIDTHS_FOR_SCREENSHOTS: {};
export const DARK_MODE_CLASSNAME: "katal-dark-mode";
export const MOBILE_ENHANCEMENTS_INCLUDE_CLASSNAME: "katal-mobile-enhancements-include";
export const VISUAL_REFRESH_CLASSNAME: "katal-visual-refresh-2024";
export namespace WEBLAB_IDS {
    const group0: string;
    const group1: string;
    const group2: string;
    const group3: string;
    const group4: string;
    const group5: string;
    const group6: string;
}
/**
 * Adds array of classes to body.
 * @param {*} browser Nightwatch browser.
 * @param {*} cssClasses Array of classes to add.
 */
export function addCssClassesOnBody(browser: any, cssClasses: any): Promise<any>;
export function assertAttribute(browser: any, selector: any, attr: any, value: any): void;
export function assertAttributes(browser: any, selector: any, attributes: any): void;
export function assertBooleanAttribute(browserObj: any, selector: any, attribute: any, expected: any): void;
export function assertNoErrors(browser: any): void;
export function assertSameColor(actualColorString: any, expectedColorString: any): void;
/**
 * Compare an actual test size to an expected test size, allowing a
 * little leeway if the browser is known to report sizes sloppily.
 */
export function assertSizeCloseIsh(browserObject: any, actual: any, expected: any, message: any): void;
/**
 * Check whether we can use Nightwatch's "executeAsync".
 * ie11 has been dropped but keeping this function for future.
 */
export function browserCanExecuteAsync(browserObject: any): boolean;
export function browserCanFocusOnClick(browserObject: any): boolean;
export function browserCanMouseDownUp(browserObject: any): boolean;
/**
 * See if the given browser version is known to support the "moveto" command.
 *
 * Some older Selenium versions don't support this.
 */
export function browserCanMoveTo(browserObject: any): boolean;
/**
 * See if the given browser version is known to support the "resize" command.
 *
 * Some older Selenium versions don't support this.
 */
export function browserCanResize(browserObject: any): boolean;
/**
 * See if the given browser version is known to support the "keys" command.
 */
export function browserCanSendkeys(browserObject: any): boolean;
/**
 * Used to temporarily disable tests until this SIM is resolved:
 * https://issues.amazon.com/issues/KAT-4435
 * ie11 has been dropped. Keeping this function as other browsers may
 * get outdated in the future
 */
export function browserHasStylingIssue(browserObject: any): boolean;
/**
 * Some browsers have a finicky overflow property - and clipping and scroll bars are unpredictable.
 * For example, edge overflow worked strangely on nightwatch automation but the behavior could not
 * be reproduced in live browserstack tests.
 */
export function browserOverflowIsSloppy(browserObject: any): boolean;
/**
 * Some browsers have sizes that can be off by a pixel or two.
 */
export function browserSizingIsSloppy(browserObject: any): boolean;
export function browserSupportsHidden(browserObject: any): boolean;
export function browserSupportsRealShadowDOM(browserObject: any): boolean;
export function browserSupportsScreenshots(browser: any): boolean;
/**
 * Special temporarily check to disable tests while the bugs with CSS Variables are fixed.
 * See this SIM for more details: https://issues.amazon.com/issues/KAT-3960
 * ie11 has been dropped. Keeping this function as other browsers may get affected
 * in the future
 */
export function browserSupportsSlottedCssVariables(browserObject: any): boolean;
export function browserSupportsMobileBreakpoint(browser: any): boolean;
/**
 * Older browsers (Edge) do not report visibility correctly within ShadowDOM.
 */
export function canCheckVisibility(browser: any): boolean;
/**
 * Helper for checkCssClasses to support a single class.
 * @param {*} browser Nightwatch browser.
 * @param {String[]} cssClass Class name to apply.
 */
export function checkCssClass(browser: any, cssClass: string[]): Promise<void>;
/**
 * Applies the classes, takes a screenshot, then removes the classes.
 * @param {*} browser Nightwatch browser.
 * @param {*} cssClasses Array of class names.
 */
export function checkCssClasses(browser: any, cssClasses: any): Promise<void>;
/**
 * Check Dark Mode Styles
 * @param {*} browser Nightwatch Browser
 */
export function checkDarkModeStyles(browser: any): Promise<void>;
/**
 * Check Mobile Enhancements
 * @param {*} browser Nightwatch Browser
 */
export function checkMobileEnhancements(browser: any): Promise<void>;
/**
 * Takes a screenshot for RTL layout
 * @param {*} browser Nightwatch browser
 */
export function checkRtlLayout(browser: any): Promise<void>;
/**
 * Takes screenshot at medium breakpoint.
 * @param {*} browser Nightwatch browser.
 * @param {*} [height] Height of the screenshot.
 */
export function compareScreenshotAtBreakpointMedium(browser: any, height?: any, moveToElement: any): Promise<void>;
export function compareScreenshotAtBreakpointMobile(browser: any, height: any, moveToElement: any): Promise<void>;
/**
 * Takes a screenshot of the provided size, then maximizes.
 * @param {*} browser Nightwatch browser.
 * @param {*} width Width of the screenshot.
 * @param {*} [height=DEFAULT_SCREENSHOT_HEIGHT] Height of the screenshot.
 */
export function compareScreenshotAtSize(browser: any, width: any, height?: any, moveToElement?: any): Promise<void>;
export function compareScreenshots(browser: any): Promise<any>;
/**
 * Used to temporarily disable tests until this SIM is resolved:
 * https://issues.amazon.com/issues/KAT-4435
 */
export function dropdownIsInteractable(browserObject: any): boolean;
export function dumpConsoleLog(browser: any, clear?: boolean): void;
export function generateFixtureScreenshotPath(filename: any, browserName: any): string;
export function generateScreenshotPath(filename: any, browserName: any): string;
export function generateStyleApiDoc(componentName: any, browser: any, trueComponentDir: any): void;
export function getBrowserName(browser: any): any;
export function getBrowserVersion(browser: any): any;
export function getDateFromBrowser(browser: any, callback: any): void;
/**
 * Returns a color string for different browsers.
 */
export function getExpectedColor(browserObject: any, r: any, g: any, b: any, a: any): string;
export function getMonthNameFromOffset(browser: any, locale: any, offset: any, callback: any): void;
/**
 * Get test session data from the given browser, format it into a friendly string, and pass it to the given callback.
 */
export function getSessionInfo(browserObject: any, callback: any): void;
/**
 * Log session data from the given browser to the console.
 */
export function logSessionInfo(browserObject: any): void;
/**
 * Removes array of classes on body.
 * @param {*} browser Nightwatch browser.
 * @param {*} cssClasses Array of classes to remove.
 */
export function removeCssClassesOnBody(browser: any, cssClasses: any): Promise<any>;
/**
 * Generate a checker that can be used to wrap a nightwatch test. If any of the
 * given checks return false, the test is skipped.
 * @param checks An array of 2 element tuples - the first should be a function
 * that takes in the nightwatch browser object & returns a boolean, the second
 * is the message to print out when the checker returns false.
 * @return A function that takes in a nightwatch test.
 * @example
 *   const canSendKeys = runIf([
 *     [browserCanSendKeys, 'Skipping test, browser cannot send keys']
 *   ]);
 *
 *   module.exports = {
 *     'Some test, requires that I can send keys': canSendKeys(browser => {
 *       // nightwatch test logic
 *     })
 *   };
 */
export function runIf(checks: any): (testFn: any) => (browser: any) => any;
export function scrollElementIntoView(browser: any, selector: any): Promise<any>;
export function sendKeysToShadow(browser: any, selector: any, part: any, keys: any): void;
export function setBrowserHtmlDir(browser: any, setRTL: any): Promise<any>;
/**
 * Toggles array of classes on body.
 * @param {*} browser Nightwatch browser.
 * @param {*} cssClasses Array of classes to toggle.
 * @param {*} toggleValue True adds classes.  False removes them.
 */
export function toggleCssClassesOnBody(browser: any, cssClasses: any, toggleValue: any): Promise<any>;
export function triggerKeyEvents(browser: any, selector: any, keys: any): void;
export declare const timeout: number;
