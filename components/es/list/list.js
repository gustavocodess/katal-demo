import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatList = _decorate([register('kat-list')], function (_initialize, _KatalComponent) {
  class KatList extends _KatalComponent {
    constructor() {
      super(KatList.observedAttributes);
      _initialize(this);
      this.loaded = false;
    }
  }
  return {
    F: KatList,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['variant'];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatList.prototype), "connectedCallback", this).call(this);
        this.loaded = true;
        this.role = 'list';
        this.render();
        this.mutationObserver = new MutationObserver(mutationList => {
          mutationList.forEach(mutation => {
            if (mutation.addedNodes?.length) {
              Array.from(mutation.addedNodes).filter(addedNode => addedNode.tagName === 'LI' && !addedNode.role).forEach(addedNode => {
                addedNode.setAttribute('role', 'listitem');
              });
            }
          });
        });
        this.mutationObserver.observe(this, {
          childList: true
        });
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        if (this.mutationObserver) {
          this.mutationObserver.disconnect();
        }
      }
    }, {
      kind: "get",
      key: "variant",
      value: function variant() {
        return this.getAttribute('variant') || 'unordered';
      }
    }, {
      kind: "set",
      key: "variant",
      value: function variant(value) {
        this.setAttribute('variant', value);
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        this.querySelectorAll('li:not([role])').forEach(element => {
          element.setAttribute('role', 'listitem');
        });
      }
    }, {
      kind: "method",
      key: "attributeChangedCallback",
      value: function attributeChangedCallback() {
        if (this.loaded) {
          this.render();
        }
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=list.js.map