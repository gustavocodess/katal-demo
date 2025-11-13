import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { property } from 'lit-element';
import { register } from '../shared/base';
import { HeadlessExpander } from '../headless/expander';
import styles from "./navigation-section.lit.css.js";
export let KatNavigationSection = _decorate([register('kat-navigation-section')], function (_initialize, _HeadlessExpander) {
  class KatNavigationSection extends _HeadlessExpander {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatNavigationSection,
    d: [{
      kind: "field",
      static: true,
      key: "styles",
      value() {
        return [...HeadlessExpander.styles, styles];
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "hz",
      value: void 0
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatNavigationSection.prototype), "firstUpdated", this).call(this);
        const observer = new MutationObserver(mutations => {
          const children = mutations.filter(m => m.target !== this).map(m => m.target);
          if (children.length !== 0) {
            this._handleActive(children);
          }
        });
        observer.observe(this, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['data-active']
        });
        this._handleActive(Array.from(this.children));
      }
    }, {
      kind: "method",
      key: "_handleActive",
      value: function _handleActive(children) {
        const hasActiveChild = children.some(child => child.hasAttribute('data-active'));
        if (hasActiveChild) {
          this.dataset.active = '';
        } else {
          delete this.dataset.active;
        }
      }
    }]
  };
}, HeadlessExpander);
//# sourceMappingURL=navigation-section.js.map