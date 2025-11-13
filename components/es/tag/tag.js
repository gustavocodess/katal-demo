import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { ifDefined } from 'lit-html/directives/if-defined';
import { html, property } from 'lit-element';
import { KatLitElement, register, event, Keys } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./tag.lit.css.js";
import getString from './strings';
export let KatTag = _decorate([register('kat-tag')], function (_initialize, _KatLitElement) {
  class KatTag extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatTag,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "type",
      value() {
        return 'clickable';
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "selected",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "dismissed",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "disabled",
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
      decorators: [event('dismiss', {
        cancelable: true
      })],
      key: "_dismiss",
      value: void 0
    }, {
      kind: "method",
      key: "shouldUpdate",
      value: function shouldUpdate(changingProperties) {
        if (changingProperties.has('disabled')) {
          if (this.type !== 'selectable') {
            this.disabled = false;
          }
          this.selected = false;
        }
        if (changingProperties.has('selected') && this.type !== 'selectable') {
          this.selected = false;
        }
        if (changingProperties.has('dismissed') && this.type !== 'dismissible') {
          this.dismissed = false;
        }
        return true;
      }
    }, {
      kind: "method",
      key: "getAriaRole",
      value: function getAriaRole() {
        if (this.type === 'selectable') {
          return 'option';
        }
        return 'button';
      }
    }, {
      kind: "method",
      key: "getDismissAriaLabel",
      value: function getDismissAriaLabel() {
        return this.katAriaLabel || getString('kat-tag-aria-label-dismiss');
      }
    }, {
      kind: "method",
      key: "getSelectAriaLabel",
      value: function getSelectAriaLabel() {
        return this.katAriaLabel || getString('kat-tag-aria-label-select');
      }
    }, {
      kind: "method",
      key: "getAriaSelected",
      value: function getAriaSelected() {
        if (this.type === 'selectable') {
          return !!this.selected;
        }
        return undefined;
      }
    }, {
      kind: "method",
      key: "getAriaDisabled",
      value: function getAriaDisabled() {
        if (this.type === 'selectable') {
          return !!this.disabled;
        }
        return undefined;
      }
    }, {
      kind: "method",
      key: "dismiss",
      value: async function dismiss() {
        const canceled = !this._dismiss.emit({
          dismissed: true
        });
        if (canceled) {
          return;
        }
        this.dismissed = true;
        await this.updateComplete;
      }
    }, {
      kind: "method",
      key: "handleClick",
      value: function handleClick() {
        if (this.disabled) {
          return;
        }
        if (this.type === 'selectable') {
          this.selected = !this.selected;
        } else if (this.type === 'dismissible') {} else {
          this.selected = false;
          this.dismissed = false;
        }
      }
    }, {
      kind: "method",
      key: "handleKeydown",
      value: function handleKeydown(e) {
        if (e.keyCode === Keys.Enter || e.keyCode === Keys.Space) {
          e.preventDefault();
          e.target.click();
        }
      }
    }, {
      kind: "method",
      key: "renderDismissIcon",
      value: function renderDismissIcon() {
        if (this.type !== 'dismissible') {
          return nothing;
        }
        return html` <div class="dismiss-icon-container" @click="${this.dismiss}" @keydown="${this.handleKeydown}" tabindex="0" part="dismiss" role="button" aria-label="${this.getDismissAriaLabel()}"> <kat-icon name="exit" size="xsmall"></kat-icon> </div> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <span part="label" class="label" tabindex="${this.type === 'dismissible' || this.disabled ? '-1' : '0'}" @click="${this.handleClick}" @keydown="${this.handleKeydown}" ?selected="${this.selected}" role="${this.getAriaRole()}" aria-selected="${ifDefined(this.getAriaSelected())}" aria-disabled="${ifDefined(this.getAriaDisabled())}" aria-label="${ifDefined(this.type !== 'dismissible' ? this.getSelectAriaLabel() : undefined)}"> <span class="label__inner"><slot>${this.label || nothing}</slot></span> ${this.renderDismissIcon()} </span> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=tag.js.map