import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import { isMobile } from '../utils/mobile-helpers';
export function fitHandler(element, innerContainer, flipUppable, additionalOptions) {
  if (!element.offsetParent) {
    return;
  }
  const fitHandler = new FitHandler(element, innerContainer, flipUppable, additionalOptions);
  fitHandler.fit();
  return fitHandler;
}
class FitHandler {
  constructor(element, innerContainer, flipUppable, additionalOptions) {
    _defineProperty(this, "flipUppable", void 0);
    _defineProperty(this, "element", void 0);
    _defineProperty(this, "innerContainer", void 0);
    _defineProperty(this, "availableSpaceAbove", void 0);
    _defineProperty(this, "availableSpaceBelow", void 0);
    this.flipUppable = flipUppable;
    this.element = element;
    this.innerContainer = innerContainer;
    if (this.isDroppedUp()) {
      this.removeDropUp();
    }
    const triggerHeight = element.offsetHeight;
    const PADDING = 50;
    const scrollableParent = this.getOverflowParent(this.element);
    const parentOffset = scrollableParent ? scrollableParent.getBoundingClientRect() : {
      top: 0,
      height: window.innerHeight
    };
    const offsetTop = this.element.getBoundingClientRect().top - parentOffset.top;
    this.availableSpaceAbove = offsetTop - triggerHeight - PADDING;
    this.availableSpaceBelow = parentOffset.height - offsetTop - PADDING - (additionalOptions?.additionalPaddingBelow || 0);
  }
  dropUp() {
    this.element.setAttribute('drop-up', '');
  }
  removeDropUp() {
    this.element.removeAttribute('drop-up');
  }
  isDroppedUp() {
    return this.element.hasAttribute('drop-up');
  }
  setMaxHeight(maxHeight) {
    if (!this.innerContainer || this.element.maxHeight) {
      return;
    }
    if (!maxHeight) {
      this.innerContainer.style.maxHeight = null;
      return;
    }
    this.innerContainer.style.maxHeight = `${maxHeight}px`;
    this.innerContainer.style.overflow = 'auto';
  }
  getOverflowParent(element) {
    let parent = element.parentElement;
    while (parent && getComputedStyle(parent).overflow === 'visible') {
      parent = parent.parentElement;
    }
    return parent;
  }
  scrollToHighlightedOption() {
    if (!this.innerContainer && this.scrollTo) {
      return;
    }
    const scrollToOption = this.element.querySelector('.selected');
    if (!scrollToOption) {
      this.innerContainer.scrollTop = 0;
      return;
    }
    this.innerContainer.scrollTop = scrollToOption.offsetTop;
  }
  fit() {
    if (isMobile()) {
      this.setMaxHeight(null);
      return;
    }
    if (!this.isDroppedUp()) {
      this.setMaxHeight(null);
    }
    const elementHeight = this.element.offsetHeight;
    const innerContainerHeight = this.innerContainer.offsetHeight;
    const combinedHeight = elementHeight + innerContainerHeight;
    if (this.availableSpaceBelow > combinedHeight) {} else if (this.availableSpaceAbove > combinedHeight && this.flipUppable) {
      this.dropUp();
    } else if (this.availableSpaceBelow > this.availableSpaceAbove) {
      this.setMaxHeight(this.availableSpaceBelow);
    } else if (this.flipUppable) {
      this.setMaxHeight(this.availableSpaceAbove);
      this.dropUp();
    }
    this.scrollToHighlightedOption();
  }
}
//# sourceMappingURL=fit-handler.js.map