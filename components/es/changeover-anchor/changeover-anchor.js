import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, internalProperty, property } from 'lit-element';
import { classMap } from 'lit-html/directives/class-map';
import { nothing } from 'lit-html';
import { checkSlots } from '../shared/slot-utils';
import { KatLitElement, register, event } from '../shared/base';
import changeoverAnchorStyles from "./changeover-anchor.lit.css.js";
import getString from './strings';
export let KatChangeoverAnchor = _decorate([register('kat-changeover-anchor')], function (_initialize, _KatLitElement) {
  class KatChangeoverAnchor extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatChangeoverAnchor,
    d: [{
      kind: "field",
      decorators: [property({
        attribute: 'align-x'
      })],
      key: "alignX",
      value() {
        return 'center';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'align-y'
      })],
      key: "alignY",
      value() {
        return 'center';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'dismissable',
        type: Boolean
      })],
      key: "dismissable",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'dismiss-delay',
        type: Number
      })],
      key: "dismissDelay",
      value() {
        return 5000;
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "method",
      key: "_childrenChanged",
      value: function _childrenChanged() {
        this.requestUpdate();
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_changeoverVisible",
      value: void 0
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_config",
      value() {
        return {};
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_autoDismissTimeout",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('show', true)],
      key: "_show",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('hide', true)],
      key: "_hide",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [changeoverAnchorStyles];
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.observeChildren(this, () => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "show",
      value: function show(config) {
        const wasVisible = this._changeoverVisible;
        this._changeoverVisible = true;
        this._config = config || {};
        this.dismissable = config.dismissable;
        if (config.dismissDelay) {
          this.dismissDelay = config.dismissDelay;
        }
        if (wasVisible) {
          this._change.emit();
        } else {
          this._show.emit();
        }
        if (!config.sticky) {
          this._autoDismissTimeout = setTimeout(() => {
            this.hide();
          }, this.dismissDelay);
        }
      }
    }, {
      kind: "method",
      key: "hide",
      value: function hide() {
        this._changeoverVisible = false;
        clearTimeout(this._autoDismissTimeout);
        this._hide.emit();
      }
    }, {
      kind: "method",
      key: "_alignToFlex",
      value: function _alignToFlex(alignValue) {
        if (alignValue === 'left' || alignValue === 'top') {
          return 'flex-start';
        }
        if (alignValue === 'right' || alignValue === 'bottom') {
          return 'flex-end';
        }
        return 'center';
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const justify = this._alignToFlex(this.alignX);
        const align = this._alignToFlex(this.alignY);
        const classes = {
          changeover: true,
          'changeover-show': this._changeoverVisible
        };
        const ariaLabel = this._changeoverVisible ? this._config.ariaLabel : '';
        const icon = this._config.icon ? html` <kat-icon class="changeover-icon" name="${this._config.icon}" size="small"></kat-icon> ` : nothing;
        const label = this._config.label ? html`<span class="changeover-label">${this._config.label}</span>` : nothing;
        const slots = checkSlots(this);
        const ctaClasses = {
          cta: !!slots.cta
        };
        return html` <slot></slot> <div class="container" style="justify-content:${justify};align-items:${align}" aria-live="polite" aria-hidden="${!this._changeoverVisible}"> <div class="${classMap(classes)}" part="changeover-content"> ${icon} ${label} <div class="${classMap(ctaClasses)}"> <slot name="cta" @slotchange="${this._childrenChanged}"></slot> </div> ${this.dismissable ? html` <button class="close" type="button" @click="${this.hide}" part="changeover-anchor-close-button" ?disabled="${!this._changeoverVisible}" aria-label="${getString('close_button_label', null, this.locale)}"> <kat-icon name="close" size="small"> </kat-icon></button> ` : nothing} </div> <div class="kat-visually-hidden">${ariaLabel}</div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=changeover-anchor.js.map