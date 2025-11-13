import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { ifNotNull } from '../utils/directives';
import { KatLitElement, register, event, Keys } from '../shared/base';
const VARIANT_TO_TEXT_COLOR_CLASS = {
  success: 'text-fiji',
  danger: 'text-crimson',
  warning: 'text-golden',
  info: 'text-nordic'
};
const VARIANT_TO_ICON_NAME = {
  success: 'success',
  danger: 'danger',
  warning: 'warning',
  info: 'info-circle'
};
export let KatFlashbar = _decorate([register('kat-flashbar')], function (_initialize, _KatLitElement) {
  class KatFlashbar extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatFlashbar,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "header",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "description",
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
      decorators: [property()],
      key: "variant",
      value() {
        return 'info';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'link-label'
      })],
      key: "linkLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'link-href'
      })],
      key: "linkHref",
      value() {
        return '#';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'link-target'
      })],
      key: "linkTarget",
      value() {
        return '_self';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'link-prevent-default',
        type: Boolean
      })],
      key: "linkPreventDefault",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('dismissed')],
      key: "_dismissed",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('link-click', true)],
      key: "_linkclick",
      value: void 0
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this;
      }
    }, {
      kind: "method",
      key: "dismissAlert",
      value: function dismissAlert() {
        this.dismissed = true;
        this._dismissed.emit({
          dismissed: this.dismissed
        });
      }
    }, {
      kind: "method",
      key: "closeOnKey",
      value: function closeOnKey(e) {
        if (Keys.Confirm.includes(e.keyCode)) {
          this.dismissAlert();
        }
      }
    }, {
      kind: "method",
      key: "handleLinkClick",
      value: function handleLinkClick(e) {
        if (this.linkPreventDefault) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
        this._linkclick.emit();
      }
    }, {
      kind: "method",
      key: "handleOnKey",
      value: function handleOnKey(e) {
        if (Keys.Confirm.includes(e.keyCode)) {
          this.handleLinkClick(e);
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const variant = this.variant || 'info';
        const linkHref = this.linkHref || '#';
        const linkTarget = this.linkTarget || '_self';
        const iconColorClass = VARIANT_TO_TEXT_COLOR_CLASS[variant];
        const iconName = VARIANT_TO_ICON_NAME[variant];
        const dismissed = this.dismissed ? 'dismissed' : '';
        return html` <div class="alert-container small ${variant} ${dismissed}"> <div class="alert-row"> <div class="icon icon-small ${iconColorClass}"> <kat-icon name="${iconName}" size="small"></kat-icon> </div> <div class="content"> <div class="header"> <span>${ifNotNull(this.header)}</span> </div> <div class="description"> <span>${ifNotNull(this.description)}</span> </div> </div> <div class="flashbar-cta"> <kat-link role="button" tabindex="0" label="${ifNotNull(this.linkLabel)}" target="${linkTarget}" href="${linkHref}" variant="button" @click="${this.handleLinkClick}" @keydown="${this.handleOnKey}"></kat-link> </div> <div class="dismiss"> <kat-icon role="button" tabindex="0" part="flashbar-dismiss-icon" name="exit" size="small" @click="${this.dismissAlert}" @keydown="${this.closeOnKey}"></kat-icon> </div> </div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=flashbar.js.map