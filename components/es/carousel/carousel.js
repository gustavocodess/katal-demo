import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, LitElement, property } from 'lit-element';
import { nothing } from 'lit-html';
import MultiClamp from 'multi-clamp';
import { KatLitElement, Keys, register, event } from '../shared/base';
import { WEBLAB_IDS, onBodyWeblabClassChange, offBodyWeblabClassChange } from '../utils/weblab-helpers';
import { isInViewport } from '../utils/viewport-utils';
import { resizeCallback } from './resize';
import getString from './strings';
const REQUIRED_PERCENT_VISIBLE = 0.8;
export let KatCarousel = _decorate([register('kat-carousel')], function (_initialize, _KatLitElement) {
  class KatCarousel extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._items = [];
      this._currentItem = 0;
      this._mobileClamps = [];
      this._autoCycleActive = false;
      this._autoCycleTimeout = null;
      this._fakeCurrent = null;
      this._sliding = false;
      this._isMouseover = false;
      this._memoizeContainer();
      this._previousItemBoundFunc = () => {
        this._focusCarousel();
        this._changeItem(-1);
      };
      this._nextItemBoundFunc = () => {
        this._focusCarousel();
        this._changeItem(1);
      };
      this.observeChildren(this, () => {
        this._memoizeContainer();
        if (!this._itemContainer) return;
        this.requestUpdate();
        if (this._itemsObserver) {
          this._itemsObserver.disconnect();
        }
        this._itemsObserver = this.observeChildren(this._itemContainer, () => {
          this._sliding = false;
          this.requestUpdate();
        });
      });
    }
  }
  return {
    F: KatCarousel,
    d: [{
      kind: "field",
      decorators: [property({
        attribute: 'auto-cycle',
        type: Boolean
      })],
      key: "autoCycle",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'auto-cycle-period-ms',
        type: Number
      })],
      key: "autoCyclePeriodMs",
      value() {
        return 3000;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'aspect-width',
        type: Number
      })],
      key: "aspectWidth",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'aspect-height',
        type: Number
      })],
      key: "aspectHeight",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'disable-nav-arrows',
        type: Boolean
      })],
      key: "disableNavArrows",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'disable-nav-dots',
        type: Boolean
      })],
      key: "disableNavDots",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('slideStart', true)],
      key: "_slideStart",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('slideEnd', true)],
      key: "_slideEnd",
      value: void 0
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatCarousel.prototype), "connectedCallback", this).call(this);
        onBodyWeblabClassChange(() => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatCarousel.prototype), "disconnectedCallback", this).call(this);
        offBodyWeblabClassChange(() => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProperties) {
        if (changedProperties.has('autoCycle') && this.autoCycle) {
          this._updateAutoCycle();
        }
        if (changedProperties.has('autoCyclePeriodMs') && this.autoCycle) {
          this._stopAutoCycle();
          this._updateAutoCycle();
        }
        if (changedProperties.has('aspectWidth') || changedProperties.has('aspectHeight')) {
          this._updateAspectRatio();
        }
        this._onResize();
        this._renderAriaAlternatives();
      }
    }, {
      kind: "method",
      key: "_memoizeContainer",
      value: function _memoizeContainer() {
        this._itemContainer = this.getElementsByTagName('kat-carousel-items')[0];
      }
    }, {
      kind: "method",
      key: "_updateAspectRatio",
      value: function _updateAspectRatio() {
        if (!this._itemContainer) {
          return;
        }
        if (this.aspectWidth === 0 || this.aspectHeight === 0) {
          this._itemContainer.style.paddingTop = null;
        } else {
          this._itemContainer.style.paddingTop = `calc(${this.aspectHeight}/${this.aspectWidth} * 100%)`;
        }
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this._updateAspectRatio();
        this._resizeCleanup = resizeCallback(this, this._onResize.bind(this));
        this.addEventListener('keydown', this._onKeyDown);
        this.addEventListener('mouseover', () => {
          this._isMouseOver = true;
          this._updateAutoCycle();
        });
        this.addEventListener('mouseleave', evt => {
          if (evt.target === this) {
            this._isMouseOver = false;
            this._updateAutoCycle();
          }
        });
        this.addEventListener('focusin', this._updateAutoCycle);
        this.addEventListener('focusout', this._updateAutoCycle);
        document.addEventListener('visibilitychange', this._updateAutoCycle.bind(this));
        document.addEventListener('scroll', this._updateAutoCycle.bind(this));
        this._updateAutoCycle();
      }
    }, {
      kind: "method",
      key: "_isInViewport",
      value: function _isInViewport() {
        return isInViewport(this, REQUIRED_PERCENT_VISIBLE);
      }
    }, {
      kind: "method",
      key: "_isFocused",
      value: function _isFocused() {
        return document.activeElement === this._itemContainer;
      }
    }, {
      kind: "method",
      key: "_updateAutoCycle",
      value: function _updateAutoCycle() {
        if (!this._isMouseOver && !this._isFocused() && this._isInViewport() && !document.hidden) {
          this._startAutoCycle();
        } else {
          this._stopAutoCycle();
        }
      }
    }, {
      kind: "method",
      key: "_startAutoCycle",
      value: function _startAutoCycle() {
        if (!this.autoCycle || this._autoCycleTimeout) return;
        this._autoCycleTimeout = setTimeout(() => {
          const items = this._getItems();
          if (this._currentItem < items.length - 1) {
            this.goToNextItem();
            this._autoCycleTimeout = null;
            this._startAutoCycle();
          }
        }, this.autoCyclePeriodMs);
      }
    }, {
      kind: "method",
      key: "_stopAutoCycle",
      value: function _stopAutoCycle() {
        clearTimeout(this._autoCycleTimeout);
        this._autoCycleTimeout = null;
      }
    }, {
      kind: "method",
      key: "_onKeyDown",
      value: function _onKeyDown(evt) {
        const key = evt.keyCode;
        if (key === Keys.ArrowLeft) {
          evt.preventDefault();
          this._focusCarousel();
          this.goToPreviousItem();
        } else if (key === Keys.ArrowRight) {
          evt.preventDefault();
          this._focusCarousel();
          this.goToNextItem();
        } else if (key >= Keys.One && key <= Keys.Nine) {
          this.goToItem(key - Keys.One);
        } else if (key === Keys.Space || key === Keys.Enter) {
          evt.preventDefault();
          const item = this._getItem(this._currentItem);
          if (item.tagName === 'KAT-CAROUSEL-IMAGE') {
            const evt = new Event('click');
            item.dispatchEvent(evt);
          }
        }
      }
    }, {
      kind: "method",
      key: "_focusCarousel",
      value: function _focusCarousel() {
        if (this._itemContainer) {
          this._itemContainer.focus();
        }
      }
    }, {
      kind: "method",
      key: "_changeItem",
      value: function _changeItem(direction) {
        const items = this._getItems();
        let newIndex = this._currentItem + direction;
        if (newIndex < 0) {
          newIndex = 0;
        } else if (newIndex >= items.length) {
          newIndex = items.length - 1;
        }
        this.goToItem(newIndex);
      }
    }, {
      kind: "method",
      key: "goToNextItem",
      value: function goToNextItem() {
        this._changeItem(1);
      }
    }, {
      kind: "method",
      key: "goToPreviousItem",
      value: function goToPreviousItem() {
        this._changeItem(-1);
      }
    }, {
      kind: "method",
      key: "goToItem",
      value: function goToItem(newIndex) {
        const next = this._getItem(newIndex);
        if (this._sliding || this._currentItem === newIndex || !next) return;
        const previous = this._getItem(this._currentItem);
        const dir = this._currentItem < newIndex ? 'right' : 'left';
        this._sliding = true;
        this._fakeCurrent = newIndex;
        this.requestUpdate();
        this._slideStart.emit({
          previousIndex: this._currentItem,
          newIndex
        });
        this._performTranstion(previous, next, dir, () => {
          this._sliding = false;
          this._fakeCurrent = null;
          this._slideEnd.emit({
            previousIndex: this._currentItem,
            newIndex
          });
          this._currentItem = newIndex;
          this.requestUpdate();
        });
        if (!document.body?.classList.contains(WEBLAB_IDS.group6)) {
          const labelContainer = this.getElementsByClassName('kat-carousel-mobile-labels')[0];
          const prevLabel = labelContainer.children[this._currentItem];
          const nextLabel = labelContainer.children[newIndex];
          this._performTranstion(prevLabel, nextLabel, dir);
        }
      }
    }, {
      kind: "method",
      key: "_performTranstion",
      value: function _performTranstion(prevEle, nextEle, dir, onEnd) {
        if (prevEle && nextEle) {
          prevEle.classList.add(`kat-animating-${dir}-away`);
          nextEle.classList.add(`kat-animating-${dir}-into-start`);
          setTimeout(() => {
            nextEle.classList.remove(`kat-animating-${dir}-into-start`);
            nextEle.classList.add(`kat-animating-${dir}-into`);
          }, 30);
          setTimeout(() => {
            prevEle.classList.remove(`kat-animating-${dir}-away`);
            prevEle.classList.remove(`kat-current-item`);
            nextEle.classList.remove(`kat-animating-${dir}-into`);
            nextEle.classList.add(`kat-current-item`);
            if (onEnd) {
              onEnd();
            }
          }, 500);
        }
      }
    }, {
      kind: "method",
      key: "_getCurrentItem",
      value: function _getCurrentItem() {
        if (this._fakeCurrent !== null) {
          return this._fakeCurrent;
        }
        return this._currentItem;
      }
    }, {
      kind: "method",
      key: "_getItem",
      value: function _getItem(index) {
        const items = this._getItems();
        return items ? items[index] : null;
      }
    }, {
      kind: "method",
      key: "_onDotClick",
      value: function _onDotClick(evt) {
        const target = evt.target;
        if (target.dataset.index) {
          const index = parseInt(target.dataset.index, 10);
          if (this._currentItem !== index) {
            this.goToItem(index);
          }
        }
      }
    }, {
      kind: "method",
      key: "_onResize",
      value: function _onResize() {
        this._getItems().filter(item => item.onCarouselResize).forEach(item => item.onCarouselResize());
        this._clampText();
      }
    }, {
      kind: "method",
      key: "_getItems",
      value: function _getItems() {
        if (!this._itemContainer) {
          return [];
        }
        return [].slice.call(this._itemContainer.children).filter(child => !child.classList.contains('kat-carousel-controls-container'));
      }
    }, {
      kind: "method",
      key: "_clampText",
      value: function _clampText() {
        const clamp = this._mobileClamps[this._currentItem];
        const labels = this.getElementsByClassName('kat-carousel-mobile-labels')[0];
        if (!labels || labels.children.length === 0) return;
        let label = labels.children[this._currentItem];
        if (label.children.length === 0) return;
        label = label.children[0];
        const item = this._getItem(this._currentItem);
        if (clamp && clamp.label === label) {
          label.innerText = item.getAttribute('label');
          clamp.instance.reload();
        } else {
          this._mobileClamps[this._currentItem] = {
            label,
            instance: new MultiClamp(label, {
              ellipsis: '...',
              clamp: 'auto'
            })
          };
        }
      }
    }, {
      kind: "method",
      key: "renderDot",
      value: function renderDot(item, i) {
        const current = i === this._getCurrentItem() ? ' kat-current-dot' : '';
        const coordinate = document.body?.classList.contains(WEBLAB_IDS.group6) ? 10 : 7;
        const radius = document.body?.classList.contains(WEBLAB_IDS.group6) ? 4 : 6;
        return html` <span class="kat-carousel-nav-dot ${current}" data-index="${i}" @click="${this._onDotClick.bind(this)}"> <svg xmlns="http://www.w3.org/2000/svg" version="1.1"> <circle cx="${coordinate}" cy="${coordinate}" r="${radius}"/> </svg> </span> `;
      }
    }, {
      kind: "method",
      key: "_renderMobileLabel",
      value: function _renderMobileLabel(item, i) {
        if (item.tagName.toLowerCase() === 'kat-carousel-image' && item.hasAttribute('label')) {
          const classes = i === this._getCurrentItem() ? 'kat-current-item' : '';
          const label = item.getAttribute('label');
          return html` <div class="${classes}"> <div class="kat-carousel-mobile-label-inner">${label}</div> </div> `;
        }
        return html`<div class="kat-carousel-empty-label"></div>`;
      }
    }, {
      kind: "method",
      key: "_renderAriaItem",
      value: function _renderAriaItem(item) {
        const label = item.getAriaLabel ? item.getAriaLabel() : '';
        if (item.tagName.toLowerCase() === 'kat-carousel-image' && item.linkHref) {
          return html` <li> <a href="${item.linkHref}" tabindex="-1">${label}</a> </li> `;
        }
        return html`<li>${label}</li>`;
      }
    }, {
      kind: "method",
      key: "_renderAriaAlternatives",
      value: function _renderAriaAlternatives() {
        let alternates = this.getElementsByClassName('kat-carousel-aria-alternate-items')[0];
        if (!alternates) {
          alternates = document.createElement('ul');
          alternates.classList.add('kat-carousel-aria-alternate-items');
          alternates.classList.add('kat-visually-hidden');
          this.appendChild(alternates);
        }
        const ariaItems = this._getItems().map(item => this._renderAriaItem(item));
        LitElement.render(html`${ariaItems}`, alternates, {
          scopeName: 'aria-items'
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const items = this._getItems();
        const iconSize = document.body?.classList.contains(WEBLAB_IDS.group6) ? 'small' : 'large';
        if (items.length > 0) {
          const currentItem = items[this._currentItem];
          if (currentItem) {
            currentItem.classList.add('kat-current-item');
          }
        }
        if (!this._itemContainer) {
          this._memoizeContainer();
        }
        if (!this._itemContainer) {
          return _get(_getPrototypeOf(KatCarousel.prototype), "render", this).call(this);
        }
        const ariaLabel = this.katAriaLabel ? this.katAriaLabel : getString('katal-carousel-default-aria-label');
        this._itemContainer.setAttribute('aria-label', ariaLabel);
        if (!this._itemContainer.hasAttribute('tabindex')) {
          this._itemContainer.setAttribute('tabindex', 0);
        }
        let controls = this.getElementsByClassName('kat-carousel-controls-container')[0];
        if (!controls) {
          controls = document.createElement('div');
          controls.classList.add('kat-carousel-controls-container');
          this._itemContainer.appendChild(controls);
        } else if (this._itemContainer.lastChild !== controls) {
          this._itemContainer.appendChild(controls);
        }
        let leftClasses = 'kat-carousel-left-button';
        if (this._getCurrentItem() === 0) {
          if (document.body?.classList.contains(WEBLAB_IDS.group6)) {
            leftClasses += ' kat-carousel-disable';
          } else {
            leftClasses += ' kat-carousel-hide';
          }
        }
        let rightClasses = 'kat-carousel-right-button';
        if (this._getCurrentItem() === items.length - 1) {
          if (document.body?.classList.contains(WEBLAB_IDS.group6)) {
            rightClasses += ' kat-carousel-disable';
          } else {
            rightClasses += ' kat-carousel-hide';
          }
        }
        const buttons = this.disableNavArrows ? nothing : html` <button type="button" tabindex="-1" aria-hidden="true" class="${leftClasses}" @click="${this._previousItemBoundFunc}"> <kat-icon name="chevron-left" size="${iconSize}"></kat-icon> </button> <button type="button" tabindex="-1" aria-hidden="true" class="${rightClasses}" @click="${this._nextItemBoundFunc}"> <kat-icon name="chevron-right" size="${iconSize}"></kat-icon> </button> `;
        const dots = items.map((item, i) => this.renderDot(item, i));
        if (document.body?.classList.contains(WEBLAB_IDS.group6)) {
          LitElement.render(html`${buttons}`, controls, {
            scopeName: 'kat-carousel-controls'
          });
          this.getElementsByClassName('kat-carousel-mobile-labels')[0]?.remove();
          if (!this.disableNavDots) {
            let dotNavigation = this.getElementsByClassName('kat-carousel-nav-dots')[0];
            if (!dotNavigation) {
              dotNavigation = document.createElement('div');
              dotNavigation.classList.add('kat-carousel-nav-dots');
              this.appendChild(dotNavigation);
            }
            LitElement.render(html`${dots}`, dotNavigation, {
              scopeName: 'kat-carousel-navigation-dots'
            });
          }
        } else {
          const dotNavigation = this.disableNavDots ? nothing : html`<div class="kat-carousel-nav-dots">${dots}</div>`;
          LitElement.render(html`${buttons} ${dotNavigation}`, controls, {
            scopeName: 'kat-carousel-controls'
          });
          let mobileLabels = this.getElementsByClassName('kat-carousel-mobile-labels')[0];
          if (!mobileLabels) {
            mobileLabels = document.createElement('div');
            mobileLabels.classList.add('kat-carousel-mobile-labels');
            mobileLabels.setAttribute('aria-hidden', 'true');
            this.appendChild(mobileLabels);
          }
          const labels = items.map((item, i) => this._renderMobileLabel(item, i));
          LitElement.render(html`${labels}`, mobileLabels, {
            scopeName: 'mobile-labels'
          });
        }
        return _get(_getPrototypeOf(KatCarousel.prototype), "render", this).call(this);
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=carousel.js.map