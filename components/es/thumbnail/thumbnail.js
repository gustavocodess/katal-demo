import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatThumbnail = _decorate([register('kat-thumbnail')], function (_initialize, _KatalComponent) {
  class KatThumbnail extends _KatalComponent {
    constructor() {
      super(KatThumbnail.observedAttributes);
      _initialize(this);
    }
  }
  return {
    F: KatThumbnail,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['src', 'size', 'alt-text'];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatThumbnail.prototype), "connectedCallback", this).call(this);
        this.render();
      }
    }, {
      kind: "get",
      key: "src",
      value: function src() {
        return this.getAttributeOrDefault('src', '');
      }
    }, {
      kind: "set",
      key: "src",
      value: function src(value) {
        this.setAttribute('src', value);
      }
    }, {
      kind: "get",
      key: "size",
      value: function size() {
        if (!this.hasAttribute('size')) {
          this.setAttribute('size', 'small');
        }
        return this.getAttribute('size');
      }
    }, {
      kind: "set",
      key: "size",
      value: function size(value) {
        this.setAttribute('size', value);
      }
    }, {
      kind: "get",
      key: "altText",
      value: function altText() {
        return this.getAttribute('alt-text') || ' ';
      }
    }, {
      kind: "set",
      key: "altText",
      value: function altText(value) {
        this.removeOrSetAttribute('alt-text', value);
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        this.innerHTML = '';
        const imgElement = document.createElement('img');
        imgElement.setAttribute('src', this.src);
        imgElement.setAttribute('alt', this.altText);
        this.appendChild(imgElement);
      }
    }, {
      kind: "method",
      key: "attributeChangedCallback",
      value: function attributeChangedCallback() {
        this.render();
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=thumbnail.js.map