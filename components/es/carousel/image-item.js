import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import MultiClamp from 'multi-clamp';
import { KatLitElement, register } from '../shared/base';
export let KatCarouselImage = _decorate([register('kat-carousel-image')], function (_initialize, _KatLitElement) {
  class KatCarouselImage extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatCarouselImage,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "src",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'image-fit'
      })],
      key: "imageFit",
      value() {
        return 'contain';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'link-href'
      })],
      key: "linkHref",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'link-target'
      })],
      key: "linkTarget",
      value() {
        return '_blank';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'kat-aria-label'
      })],
      key: "katAriaLabel",
      value() {
        return '';
      }
    }, {
      kind: "field",
      key: "_clamp",
      value() {
        return null;
      }
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this;
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.classList.add('kat-visually-hidden');
        window.requestAnimationFrame(() => {
          this.classList.remove('kat-visually-hidden');
        });
        this.addEventListener('click', () => {
          this.click();
        });
      }
    }, {
      kind: "method",
      key: "onCarouselResize",
      value: function onCarouselResize() {
        this._clampLabel();
        this._detectLabelHeightOverflow();
      }
    }, {
      kind: "method",
      key: "getAriaLabel",
      value: function getAriaLabel() {
        if (this.katAriaLabel !== '') {
          return this.katAriaLabel;
        }
        return this.label;
      }
    }, {
      kind: "method",
      key: "_clampLabel",
      value: function _clampLabel() {
        let label = this.getElementsByClassName('kat-carousel-label-text')[0];
        if (label?.children[0]?.tagName === 'A') {
          label = label.children[0];
        }
        if (label) {
          if (this._clamp) {
            label.innerText = this.label;
            this._clamp.reload();
          } else {
            this._clamp = new MultiClamp(label, {
              ellipsis: '...',
              clamp: 'auto'
            });
          }
        }
      }
    }, {
      kind: "method",
      key: "_detectLabelHeightOverflow",
      value: function _detectLabelHeightOverflow() {
        const label = this.getElementsByClassName('kat-carousel-label')[0];
        if (!label) {
          return;
        }
        const inner = label.getElementsByClassName('kat-carousel-label-inner')[0];
        const boundingLabel = label.getBoundingClientRect();
        const boundingInner = inner.getBoundingClientRect();
        if (boundingInner.height > boundingLabel.height) {
          label.style.height = '100%';
        } else {
          label.style.removeProperty('height');
        }
      }
    }, {
      kind: "method",
      key: "click",
      value: function click() {
        if (this.linkHref) {
          const link = this.getElementsByTagName('a')[0];
          if (link) {
            link.click();
          }
        }
      }
    }, {
      kind: "method",
      key: "renderLabel",
      value: function renderLabel() {
        if (this.label) {
          if (this.linkHref) {
            return html` <a href="${this.linkHref}" class="kat-carousel-label-text" tabindex="-1" target="${this.linkTarget}">${this.label}</a> `;
          }
          return html`<div class="kat-carousel-label-text">${this.label}</div>`;
        }
        return null;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const style = `background-image: url(${this.src});`;
        const labelText = this.renderLabel();
        const label = labelText ? html` <div class="kat-carousel-label"> <div class="kat-carousel-label-inner">${labelText}</div> </div> ` : null;
        const hiddenLink = this.linkHref && !this.label ? html` <a href="${this.linkHref}" class="kat-carousel-hide" tabindex="-1" target="${this.linkTarget}"></a> ` : null;
        return html` <div class="kat-carousel-background-image" style="${style}"></div> ${label} ${hiddenLink} `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=image-item.js.map