import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit-element';
import { TabStrings } from './strings';
export async function generateTabs(ids, tabsBeforeOverflow) {
  const tabs = await Promise.all(ids.map(id => html` <kat-tab label="${`Header ${id}`}" tab-id="${id}"><p>Content ${id}</p></kat-tab> `));
  return tabsBeforeOverflow ? fixture(html`<kat-tabs tabs-before-overflow="${tabsBeforeOverflow}">${tabs}</kat-tabs>`) : fixture(html`<kat-tabs>${tabs}</kat-tabs>`);
}
export const dispatchKeyboardEvent = async (element, tabsElement, keyType, keyCode, key) => {
  element.dispatchEvent(new KeyboardEvent('keydown', {
    keyCode,
    key,
    bubbles: true
  }));
  await tabsElement.updateComplete;
};
export const verifyOverflowVisibility = (overflowTab, isOverflowVisible) => expect(overflowTab.hasAttribute(TabStrings.IsOverflowVisible)).to.equal(isOverflowVisible);
const takeActionOnOverflow = async (overflowLabel, tabsElement, overflowTab, endState) => {
  overflowLabel.dispatchEvent(new Event('mousedown'));
  await tabsElement.updateComplete;
  verifyOverflowVisibility(overflowTab, endState);
};
export const closeOverflowAndVerify = (overflowLabel, tabsElement, overflowTab) => takeActionOnOverflow(overflowLabel, tabsElement, overflowTab, false);
export const openOverflowAndVerify = (overflowLabel, tabsElement, overflowTab) => takeActionOnOverflow(overflowLabel, tabsElement, overflowTab, true);
export const getOverflowTab = tabsElement => tabsElement.querySelector(`${TabStrings.KatTabOverflowElement}`);
export const getHiddenTab = tabsElement => tabsElement.querySelector(`kat-tab[tab-id='${TabStrings.KatHiddenTab}']`);
export const verifyHiddenTabTextContent = (hiddenTab, value) => expect(hiddenTab.textContent).to.equal(value);
export const verifyOverflowSelectedValue = (overflowTab, expectedValue) => expect(overflowTab.getAttribute(TabStrings.OverflowSelected)).to.equal(expectedValue.toString());
//# sourceMappingURL=tabs-test-utils.js.map