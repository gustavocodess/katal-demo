import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./accordion.lit.css.js";
export let KatAccordion = _decorate([register('kat-accordion')], function (_initialize, _KatLitElement) {
  class KatAccordion extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatAccordion,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        const observer = new MutationObserver(mutations => {
          this.domChange(mutations);
        });
        observer.observe(this, {
          childList: true,
          attributes: true,
          subtree: true
        });
      }
    }, {
      kind: "method",
      key: "domChange",
      value: function domChange(mutations) {
        const isKatAccordionItem = node => node.tagName === 'KAT-ACCORDION-ITEM';
        const validMutation = mutations.find(mutation => mutation.target && isKatAccordionItem(mutation.target) && Array.from(this.childNodes).find(node => node.isSameNode(mutation.target)) && mutation.target.expanded);
        if (validMutation) {
          Array.from(this.childNodes).filter(isKatAccordionItem).forEach(node => {
            if (!node.isSameNode(validMutation.target) && !node.remainsExpanded) {
              node.collapse();
            }
          });
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="wrapper"> <slot></slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=accordion.js.map