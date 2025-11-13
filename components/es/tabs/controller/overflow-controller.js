import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import { Keys } from '../../shared/base';
import { TabStrings } from '../strings';
import { OVERFLOW_CHILD_TAB_NOT_SELECTED } from '../tab-constants';
export class OverflowController {
  constructor(ref) {
    _defineProperty(this, "primaryChildTabs", void 0);
    _defineProperty(this, "ref", void 0);
    _defineProperty(this, "overflowTab", void 0);
    _defineProperty(this, "overflowChildTabs", void 0);
    _defineProperty(this, "hiddenTab", void 0);
    _defineProperty(this, "tabBeforeOverflow", void 0);
    _defineProperty(this, "isInitialOverflowChildBeingClicked", void 0);
    _defineProperty(this, "initialOverflowTabSelected", void 0);
    _defineProperty(this, "lastSelectedOverflowTab", void 0);
    this.ref = ref;
    this.initializeOverflowTab();
    this.primaryChildTabs = Array.from(ref.children);
    this.overflowTab = this.primaryChildTabs[this.primaryChildTabs.length - 2];
    this.overflowChildTabs = Array.from(this.overflowTab.children);
    this.hiddenTab = this.primaryChildTabs[this.primaryChildTabs.length - 1];
    this.tabBeforeOverflow = this.primaryChildTabs[this.primaryChildTabs.length - 3];
    this.isInitialOverflowChildBeingClicked = false;
    this.initialOverflowTabSelected = OVERFLOW_CHILD_TAB_NOT_SELECTED;
  }
  initializeOverflowTab() {
    const primaryChildTabs = Array.from(this.ref.children);
    if (primaryChildTabs[primaryChildTabs.length - 2].tagName === TabStrings.KatTabOverflowElement) {
      return;
    }
    const replacementTabs = document.createDocumentFragment();
    const overflowTab = document.createElement(TabStrings.KatTabOverflowElement);
    overflowTab.setAttribute('tab-id', TabStrings.KatTabOverflowId);
    primaryChildTabs.forEach((child, i) => {
      if (this.ref.tabsBeforeOverflow <= i) {
        child.classList.add('overflow-child-tab');
        overflowTab.appendChild(child);
      } else {
        replacementTabs.appendChild(child);
      }
    });
    replacementTabs.appendChild(overflowTab);
    this.ref.appendChild(replacementTabs);
    const hiddenTab = document.createElement('kat-tab');
    hiddenTab.setAttribute('label', 'katal-hidden');
    hiddenTab.setAttribute('tab-id', TabStrings.KatHiddenTab);
    hiddenTab.setAttribute('tabIndex', '-1');
    hiddenTab.classList.add('hidden');
    this.ref.appendChild(hiddenTab);
  }
  _replaceHiddenTabContent(selectedOverflowTab) {
    if (this.lastSelectedOverflowTab) {
      Array.from(this.hiddenTab.children[0].children).forEach(child => this.lastSelectedOverflowTab.appendChild(child));
    }
    this.lastSelectedOverflowTab = selectedOverflowTab;
    const newNode = document.createElement('div');
    const selectedTabChildNodes = selectedOverflowTab.children;
    Array.from(selectedTabChildNodes).forEach(node => {
      if (!node.hasAttribute('slot')) {
        newNode.appendChild(node);
      }
    });
    this.hiddenTab.replaceChildren(newNode);
  }
  setSelectedTab() {
    if (this.ref._selectedTab !== this.hiddenTab) {
      this.ref._selectedTab = this.hiddenTab;
    }
  }
  setNextOverflowSelected(e) {
    e.keyCode === Keys.ArrowRight ? this.overflowTab.overflowSelected += 1 : this.overflowTab.overflowSelected -= 1;
  }
  arrowIntoOverflow() {
    this.overflowTab.overflowSelected = 0;
    this.ref._setSelected(this.hiddenTab.tabId);
    this.overflowTab.isOverflowVisible = true;
  }
  overflowNavigationWhenClosed(e) {
    this.setNextOverflowSelected(e);
    if (this.overflowTab.overflowSelected === OVERFLOW_CHILD_TAB_NOT_SELECTED) {
      this.overflowTab.isOverflowVisible = false;
      this.ref._setSelected(this.tabBeforeOverflow.tabId);
      return;
    }
    if (this.overflowTab.overflowSelected === this.overflowTab.children.length) {
      this.overflowTab.overflowSelected = OVERFLOW_CHILD_TAB_NOT_SELECTED;
      this.ref._setSelected(this.primaryChildTabs[0].tabId);
      return;
    }
    this.ref._setSelected(this.hiddenTab.tabId);
    this.overflowTab.isOverflowVisible = true;
  }
  overflowVisibleArrow(e, nextTab) {
    const overflowTab = this.overflowTab;
    const childTabs = this.primaryChildTabs;
    this.setNextOverflowSelected(e);
    if (e.keyCode === Keys.ArrowLeft && overflowTab.overflowSelected === -2) {
      overflowTab.overflowSelected = OVERFLOW_CHILD_TAB_NOT_SELECTED;
      overflowTab.isOverflowVisible = false;
      this.ref._setSelected(childTabs[childTabs.length - 3].tabId);
      return;
    }
    if (e.keyCode === Keys.ArrowRight && overflowTab.overflowSelected === 0) {
      nextTab.overflowSelected = 0;
      this.ref._setSelected(this.hiddenTab.tabId);
      overflowTab.isOverflowVisible = true;
      return;
    }
    if (overflowTab.overflowSelected === OVERFLOW_CHILD_TAB_NOT_SELECTED) {
      overflowTab.isOverflowVisible = false;
      this.ref._setSelected(this.tabBeforeOverflow.tabId);
      return;
    }
    if (overflowTab.overflowSelected === overflowTab.children.length) {
      overflowTab.overflowSelected = OVERFLOW_CHILD_TAB_NOT_SELECTED;
      this.ref._setSelected(childTabs[0].tabId);
      return;
    }
    this.ref._selectTab();
  }
  _getSelectedOverflowTab() {
    return this.overflowChildTabs[this.overflowTab?.overflowSelected];
  }
  _setSelected(id) {
    let newOverflowTabSelected;
    let newOverflowTabSelectedIndex;
    this.overflowChildTabs.forEach((tab, index) => {
      if (tab.tabId === id) {
        tab.focus();
        tab.overflowTabSelected = true;
        newOverflowTabSelected = tab;
        newOverflowTabSelectedIndex = index;
      } else {
        tab.overflowTabSelected = false;
      }
    });
    if (this.ref.selected === TabStrings.KatHiddenTab && newOverflowTabSelected) {
      this.overflowTab.overflowSelected = newOverflowTabSelectedIndex;
      this.overflowTab.isOverflowVisible = false;
      this.ref._selectTab();
      return;
    }
    if (!!newOverflowTabSelected && !this.hiddenTab.selected) {
      this.isInitialOverflowChildBeingClicked = true;
      this.initialOverflowTabSelected = newOverflowTabSelectedIndex;
      this.overflowTab.overflowSelected = newOverflowTabSelectedIndex;
      this.overflowTab.isOverflowVisible = false;
      this.ref.selected = this.hiddenTab.tabId;
      return;
    }
    if (this.overflowTab.isOverflowVisible) {
      this.overflowTab.isOverflowVisible = false;
    }
    if (id === TabStrings.KatHiddenTab && this.ref.selected === TabStrings.KatHiddenTab) {
      const selectedOverflowTab = this._getSelectedOverflowTab();
      this._replaceHiddenTabContent(selectedOverflowTab);
      this._setFocusAndSelectionForOverflowChildTabs(selectedOverflowTab);
    }
    this.ref.selected = id;
  }
  _updateChildTabs() {
    let selectedTab;
    this.primaryChildTabs.forEach((tab, i) => {
      const selected = i === 0 && !this.ref.selected || !selectedTab && tab.tabId === this.ref.selected;
      tab.selected = selected;
      if (selected) {
        selectedTab = tab;
      }
    });
  }
  _setFocusAndSelectionForOverflowChildTabs(selectedOverflowTab) {
    this.overflowChildTabs.forEach(tab => {
      if (tab === selectedOverflowTab) {
        tab.focus();
        tab.overflowTabSelected = true;
      } else {
        tab.overflowTabSelected = false;
      }
    });
  }
  _handleOverflowBlur(e) {
    if (!e?.detail?.relatedTarget) {
      this.overflowTab.isOverflowVisible = false;
      return;
    }
    const tabId = e.detail.relatedTarget.tabId;
    let clickedOnPrimaryTab = false;
    let clickedOnDirectChild;
    this.primaryChildTabs.some(child => {
      if (tabId === child.tabId) {
        clickedOnPrimaryTab = true;
        clickedOnDirectChild = true;
        return true;
      }
    });
    this.overflowChildTabs.forEach(overflowChild => {
      if (e.detail.relatedTarget.tabId === overflowChild.tabId) {
        clickedOnPrimaryTab = true;
      }
    });
    if (!clickedOnPrimaryTab) {
      this.overflowTab.isOverflowVisible = false;
      return;
    }
    if (clickedOnPrimaryTab && e.detail.relatedTarget.tagName !== TabStrings.KatTabOverflowElement && this.overflowTab.isOverflowVisible === true && clickedOnDirectChild === true) {
      this.overflowTab.isOverflowVisible = false;
    }
  }
  _clickOverflowChildTabForTheFirstTime() {
    this._replaceHiddenTabContent(this._getSelectedOverflowTab());
    this._updateChildTabs();
    this.ref._selectedTab = this.hiddenTab;
    this.isInitialOverflowChildBeingClicked = false;
    this.initialOverflowTabSelected = OVERFLOW_CHILD_TAB_NOT_SELECTED;
  }
  _selectTab() {
    this.setSelectedTab();
    const selectedOverflowTab = this._getSelectedOverflowTab();
    this._replaceHiddenTabContent(selectedOverflowTab);
    this._updateChildTabs();
    this._setFocusAndSelectionForOverflowChildTabs(selectedOverflowTab);
  }
}
//# sourceMappingURL=overflow-controller.js.map