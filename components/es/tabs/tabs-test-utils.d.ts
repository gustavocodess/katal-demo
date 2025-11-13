export function generateTabs(ids: any, tabsBeforeOverflow: any): Promise<Element>;
export function dispatchKeyboardEvent(element: any, tabsElement: any, keyType: any, keyCode: any, key: any): Promise<void>;
export function verifyOverflowVisibility(overflowTab: any, isOverflowVisible: any): Chai.Assertion;
export function closeOverflowAndVerify(overflowLabel: any, tabsElement: any, overflowTab: any): Promise<void>;
export function openOverflowAndVerify(overflowLabel: any, tabsElement: any, overflowTab: any): Promise<void>;
export function getOverflowTab(tabsElement: any): any;
export function getHiddenTab(tabsElement: any): any;
export function verifyHiddenTabTextContent(hiddenTab: any, value: any): Chai.Assertion;
export function verifyOverflowSelectedValue(overflowTab: any, expectedValue: any): Chai.Assertion;
