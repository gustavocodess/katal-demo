import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { KatLitElement, register, event } from '../shared/base';
import { checkSlots } from '../shared/slot-utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./selection-card-group.lit.css.js";
export let KatSelectionCardGroup = _decorate([register('kat-selection-card-group')], function (_initialize, _KatLitElement) {
  class KatSelectionCardGroup extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatSelectionCardGroup,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property({
        reflect: true,
        type: Array
      })],
      key: "value",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "multiple",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Array
      })],
      key: "options",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProperties) {
        if (changedProperties.has('value')) {
          this.setCheckedBasedOnValue();
        }
      }
    }, {
      kind: "method",
      key: "setCheckedBasedOnValue",
      value: function setCheckedBasedOnValue() {
        if (this.multiple) {
          this.getChildren().forEach(child => {
            child.checked = !!child.value && this.value?.includes(child.value);
          });
        } else {
          if (this.value?.length) {
            const firstMatchingChild = Array.from(this.getChildren()).find(child => this.value[0] === child.value);
            if (firstMatchingChild) {
              firstMatchingChild.checked = true;
            }
          } else {
            this.getChildren().forEach(child => {
              child.checked = false;
            });
          }
        }
      }
    }, {
      kind: "method",
      key: "getSlottedChildren",
      value: function getSlottedChildren() {
        return this.querySelectorAll('kat-selection-card');
      }
    }, {
      kind: "method",
      key: "getShadowedChildren",
      value: function getShadowedChildren() {
        return this.shadowRoot.querySelectorAll('kat-selection-card');
      }
    }, {
      kind: "method",
      key: "getChildren",
      value: function getChildren() {
        if (checkSlots(this).default) {
          return this.getSlottedChildren();
        }
        return this.getShadowedChildren();
      }
    }, {
      kind: "method",
      key: "renderSelectionCards",
      value: function renderSelectionCards() {
        if (checkSlots(this).default) {
          return nothing;
        }
        const cards = this.options?.map(option => html`<kat-selection-card header="${option.header}" value="${option.value}" .subheader="${option.subheader}" .body="${option.body}" .footer="${option.footer}" .imageSrc="${option.imageSrc}" .imageAlt="${option.imageAlt}" ?multiple="${!!this.multiple}" ?disabled="${option.disabled}" ?checked="${option.checked}"></kat-selection-card>`);
        return cards;
      }
    }, {
      kind: "method",
      key: "handleChange",
      value: function handleChange(evt) {
        evt.stopImmediatePropagation();
        const clickedCard = evt.target;
        if (this.multiple) {
          const selected = [];
          this.getChildren().forEach(child => {
            if (child.checked) {
              selected.push(child.value);
            }
          });
          this.value = selected;
        } else {
          this.getChildren().forEach(child => {
            if (child !== clickedCard) {
              child.checked = false;
            } else {
              child.checked = true;
            }
          });
          this.value = [clickedCard?.value];
        }
        this._change.emit({
          value: this.value
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        this.getSlottedChildren().forEach(child => child.multiple = !!this.multiple);
        const renderedCards = this.renderSelectionCards();
        return html` <div @change="${this.handleChange}"> <slot role="selectiongroup">${renderedCards}</slot> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=selection-card-group.js.map