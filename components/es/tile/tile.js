import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, Keys, register } from '../shared/base';
import { KatList } from '../list';
const ACTIONABLE_KEY_CODES = [Keys.Enter, Keys.Space];
export let KatTile = _decorate([register('kat-tile')], function (_initialize, _KatalComponent) {
  class KatTile extends _KatalComponent {
    constructor() {
      super(KatTile.observedAttributes);
      _initialize(this);
      this._loaded = false;
    }
  }
  return {
    F: KatTile,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['image', 'image-height'];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatTile.prototype), "connectedCallback", this).call(this);
        const componentIsReadyToRender = () => this.innerHTML?.length && this.querySelector('kat-tile-container');
        if (componentIsReadyToRender()) {
          this._loaded = true;
          this.render();
        }
        this._observer = new MutationObserver(mutationsList => {
          const shouldRender = mutationsList.some(mutation => mutation.type === 'childList' && mutation.addedNodes && Array.from(mutation.addedNodes).some(addedNode => addedNode.tagName?.includes('KAT-TILE')));
          if (shouldRender && componentIsReadyToRender()) {
            this._loaded = true;
            this.render();
          }
        });
        this._observer.observe(this, {
          childList: true,
          subtree: true
        });
        this.addEventListeners();
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        this._observer.disconnect();
        this.removeEventListeners();
      }
    }, {
      kind: "method",
      key: "addEventListeners",
      value: function addEventListeners() {
        const secondaryListElement = this.querySelector('kat-tile-secondary-list');
        if (secondaryListElement) {
          secondaryListElement.addEventListener('focusin', this.tileSlideDown.bind(this));
          secondaryListElement.addEventListener('focusout', this.tileSlideUp.bind(this));
        }
      }
    }, {
      kind: "method",
      key: "removeEventListeners",
      value: function removeEventListeners() {
        const tileContainer = this.querySelector('kat-tile-container');
        const primaryContainer = tileContainer ? tileContainer.querySelector('kat-tile-primary-list') : null;
        const secondaryListElement = this.querySelector('kat-tile-secondary-list');
        if (secondaryListElement) {
          secondaryListElement.removeEventListener('focusin', this.tileSlideDown.bind(this));
          secondaryListElement.removeEventListener('focusout', this.tileSlideUp.bind(this));
          this.removeEventListener('mouseenter', this.tileSlideDown);
          this.removeEventListener('mouseleave', this.tileSlideUp);
        }
        [primaryContainer, secondaryListElement].forEach(container => {
          if (container) {
            container.removeEventListener('keydown', this.keyDownEventListener.bind(this));
          }
        });
      }
    }, {
      kind: "method",
      key: "keyDownEventListener",
      value: function keyDownEventListener(e) {
        if (ACTIONABLE_KEY_CODES.includes(event.keyCode)) {
          e.preventDefault();
          e.target.click();
        }
      }
    }, {
      kind: "get",
      key: "image",
      value: function image() {
        return this.getAttributeOrDefault('image', '');
      }
    }, {
      kind: "set",
      key: "image",
      value: function image(value) {
        this.setAttribute('image', value);
      }
    }, {
      kind: "get",
      key: "imageHeight",
      value: function imageHeight() {
        return this.getAttributeOrDefault('image-height', '220px');
      }
    }, {
      kind: "set",
      key: "imageHeight",
      value: function imageHeight(value) {
        this.setAttribute('image-height', value);
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        if (!this._loaded) {
          return;
        }
        const tileContainer = this.querySelector('kat-tile-container');
        const primaryContainer = tileContainer.querySelector('kat-tile-primary-list');
        const imageHeight = this.imageHeight;
        const imageURL = this.image;
        const imageContainer = document.createDocumentFragment();
        const imageContainerElement = document.createElement('div');
        imageContainerElement.setAttribute('class', 'tile-image-container');
        const imageElement = document.createElement('img');
        imageElement.setAttribute('src', imageURL);
        if (imageHeight) {
          imageElement.setAttribute('style', `max-height: ${imageHeight}`);
          imageElement.setAttribute('tabindex', '0');
          imageContainerElement.setAttribute('style', `height: ${imageHeight}`);
        }
        imageContainerElement.appendChild(imageElement);
        imageContainer.appendChild(imageContainerElement);
        const existingImageContainer = tileContainer.querySelector('div.tile-image-container');
        if (existingImageContainer) {
          tileContainer.removeChild(existingImageContainer);
        }
        const titlesContainer = tileContainer.querySelector('kat-tile-titles');
        if (titlesContainer) {
          tileContainer.insertBefore(imageContainer, titlesContainer);
        }
        const secondaryContainer = tileContainer.querySelector('kat-tile-secondary-list');
        tileContainer.classList.add('complete');
        if (secondaryContainer) {
          this.addEventListener('mouseenter', this.tileSlideDown);
          this.addEventListener('mouseleave', this.tileSlideUp);
        }
        [primaryContainer, secondaryContainer].forEach(container => {
          if (container) {
            container.addEventListener('keydown', e => {
              if (ACTIONABLE_KEY_CODES.includes(event.keyCode)) {
                e.preventDefault();
                e.target.click();
              }
            });
          }
        });
      }
    }, {
      kind: "method",
      key: "attributeChangedCallback",
      value: function attributeChangedCallback() {
        if (this._loaded) {
          this.render();
        }
      }
    }, {
      kind: "method",
      key: "tileSlideDown",
      value: function tileSlideDown() {
        const tileContainer = this.querySelector('kat-tile-container');
        const tileContainerHeight = tileContainer.offsetHeight;
        const imageContainerHeight = this.querySelector('.tile-image-container').offsetHeight;
        const titlesContainerHeight = this.querySelector('kat-tile-titles').offsetHeight;
        const primaryContainer = this.querySelector('kat-tile-primary-list');
        const primaryContainerHeight = primaryContainer ? primaryContainer.offsetHeight : 0;
        const extraHeight = tileContainerHeight - (imageContainerHeight + titlesContainerHeight + primaryContainerHeight);
        tileContainer.setAttribute('style', 'height:' + tileContainerHeight + 'px;');
        if (primaryContainer) {
          primaryContainer.setAttribute('style', 'height:' + (primaryContainerHeight + extraHeight) + 'px;');
        }
        const secondaryContainer = this.querySelector('kat-tile-secondary-list');
        if (secondaryContainer) {
          secondaryContainer.setAttribute('style', 'height:' + this.offsetHeight + 'px');
        }
        this._scrollTo(tileContainer, imageContainerHeight, 500);
      }
    }, {
      kind: "method",
      key: "tileSlideUp",
      value: function tileSlideUp() {
        const tileContainer = this.querySelector('kat-tile-container');
        this._scrollTo(tileContainer, 0, 500);
      }
    }, {
      kind: "method",
      key: "_scrollTo",
      value: function _scrollTo(element, to, duration) {
        const start = element.scrollTop;
        const change = to - start;
        let currentTime = 0;
        const increment = 20;
        const animateScroll = () => {
          element.classList.add('animate-wait');
          currentTime += increment;
          const val = easeInOut(currentTime, start, change, duration);
          element.scrollTop = val;
          if (currentTime < duration) {
            window.requestAnimationFrame(animateScroll);
          } else {
            element.classList.remove('animate-wait');
          }
        };
        window.requestAnimationFrame(animateScroll);
      }
    }]
  };
}, KatalComponent);
export let KatTileTitles = _decorate([register('kat-tile-titles')], function (_initialize2, _KatList) {
  class KatTileTitles extends _KatList {
    constructor(...args) {
      super(...args);
      _initialize2(this);
    }
  }
  return {
    F: KatTileTitles,
    d: [{
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        this.variant = 'unordered';
        _get(_getPrototypeOf(KatTileTitles.prototype), "connectedCallback", this).call(this);
      }
    }]
  };
}, KatList);
export let KatTilePrimaryList = _decorate([register('kat-tile-primary-list')], function (_initialize3, _KatList2) {
  class KatTilePrimaryList extends _KatList2 {
    constructor(...args) {
      super(...args);
      _initialize3(this);
    }
  }
  return {
    F: KatTilePrimaryList,
    d: [{
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        this.variant = 'unordered';
        _get(_getPrototypeOf(KatTilePrimaryList.prototype), "connectedCallback", this).call(this);
      }
    }]
  };
}, KatList);
export let KatTileSecondaryList = _decorate([register('kat-tile-secondary-list')], function (_initialize4, _KatList3) {
  class KatTileSecondaryList extends _KatList3 {
    constructor(...args) {
      super(...args);
      _initialize4(this);
    }
  }
  return {
    F: KatTileSecondaryList,
    d: [{
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        this.variant = 'checkmark';
        _get(_getPrototypeOf(KatTileSecondaryList.prototype), "connectedCallback", this).call(this);
      }
    }]
  };
}, KatList);
function easeInOut(t, b, c, d) {
  t /= d / 2;
  if (t < 1) return c / 2 * t * t + b;
  t--;
  return -c / 2 * (t * (t - 2) - 1) + b;
}
//# sourceMappingURL=tile.js.map