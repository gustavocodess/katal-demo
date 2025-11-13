import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { createPopper } from '@popperjs/core';
import { nothing } from 'lit-html';
import { html, property } from 'lit-element';
import { register, nextUniqueId, event, KatLitElement } from '../shared/base';
import { isPageDirectionRightToLeft } from '../utils/rtl-utils';
import { hasChildren, firstNonNull, eventOriginatedInside } from '../shared/utils';
import { checkSlots } from '../shared/slot-utils';
import { ifNotNull } from '../utils/directives';
import { createAnnouncer } from '../utils/aria';
import baseStyles from "../shared/base/base.lit.css.js";
import { isMobile, mobileMediaQuery } from '../utils/mobile-helpers';
import _styles from "./popover.lit.css.js";
export let KatPopover = _decorate([register('kat-popover')], function (_initialize, _KatLitElement) {
  class KatPopover extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [{
        target: document,
        listeners: [['click', this._onDocumentClickCapture, true], ['click', this._onDocumentClick]]
      }];
      this.observeChildren(mutations => {
        mutations.forEach(mut => {
          mut.removedNodes.forEach(node => {
            if (node.slot === 'trigger') {
              this._removeAriaControls(node);
            }
          });
        });
        this._updateAriaControls();
        this.requestUpdate();
      });
    }
  }
  return {
    F: KatPopover,
    d: [{
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "visible",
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
        attribute: 'hide-behavior'
      })],
      key: "hideBehavior",
      value() {
        return 'click';
      }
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
        attribute: 'kat-aria-behavior'
      })],
      key: "katAriaBehavior",
      value() {
        return 'interactive';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'trigger-type'
      })],
      key: "triggerType",
      value() {
        return 'click';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "position",
      value() {
        return 'bottom';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'disable-mobile-full-width',
        type: Boolean
      })],
      key: "disableMobileFullWidth",
      value() {
        return false;
      }
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_trigger",
      value: void 0
    }, {
      kind: "field",
      key: "_content",
      value: void 0
    }, {
      kind: "field",
      key: "_contentId",
      value() {
        return nextUniqueId();
      }
    }, {
      kind: "field",
      key: "_currentAnchor",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_currentTrigger",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_wasOpenOnCapture",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_ariaAnnounce",
      value() {
        return () => {};
      }
    }, {
      kind: "field",
      key: "_popper",
      value: void 0
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        _get(_getPrototypeOf(KatPopover.prototype), "firstUpdated", this).call(this);
        this._ariaAnnounce = createAnnouncer(this._shadow('.announcer'));
        this._content = this._shadow('.content');
        if (isPageDirectionRightToLeft()) {
          this._content.setAttribute('dir', 'rtl');
        }
        this._trigger = this._shadow('.trigger');
        this._popper = popperManager(this._content, this._shadow('.arrow'), offset => this._modifyPopperOffset(offset));
        mobileMediaQuery.addEventListener('change', this._onMediaQueryListChange);
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changed) {
        _get(_getPrototypeOf(KatPopover.prototype), "updated", this).call(this, changed);
        if (changed.has('visible') && this.visible) {
          this.show();
        }
        if (changed.has('katAriaBehavior') || changed.has('visible')) {
          this._updateAriaControls();
        }
      }
    }, {
      kind: "method",
      key: "show",
      value: async function show(anchor) {
        if (this.disabled) {
          return;
        }
        if (!(anchor instanceof HTMLElement) && checkSlots(this).trigger) {
          anchor = this._trigger;
        }
        if (!anchor) {
          return;
        }
        this._currentTrigger = anchor;
        const dataAnchor = firstNonNull([() => anchor.querySelector('[data-popover-anchor]'), () => this.querySelector('[slot="trigger"] [data-popover-anchor]')]);
        if (dataAnchor) {
          anchor = dataAnchor;
        }
        if (this.visible && anchor === this._currentAnchor) {
          return;
        }
        const cancelled = !this._show.emit();
        if (cancelled) return;
        this._currentAnchor = anchor;
        this.visible = true;
        await this.updateComplete;
        window.requestAnimationFrame(() => {
          this._popper.show(anchor);
          this._setPopperPlacement();
          anchor.style.animationPlayState = 'running';
          setTimeout(() => {
            anchor.style.animationPlayState = 'paused';
          }, 200);
        });
      }
    }, {
      kind: "method",
      key: "hide",
      value: function hide() {
        if (!this.visible) return;
        const cancelled = !this._hide.emit();
        if (cancelled) return;
        this.visible = false;
        this._popper.hide();
        if (this.katAriaBehavior === 'interactive') {
          this._ariaAnnounce('Popup closed');
          if (hasChildren(this._currentTrigger) && this.contains(document.activeElement)) {
            if (this._currentTrigger === this._trigger) {
              this._control?.focus();
            } else {
              this._currentTrigger.children[0].focus();
            }
          }
        }
        this._currentAnchor = null;
        this._currentTrigger = null;
      }
    }, {
      kind: "get",
      key: "_control",
      value: function _control() {
        return this.querySelector('[slot="trigger"]');
      }
    }, {
      kind: "field",
      key: "_onDocumentClickCapture",
      value() {
        return () => {
          this._wasOpenOnCapture = this.visible;
        };
      }
    }, {
      kind: "field",
      key: "_onDocumentClick",
      value() {
        return e => {
          if (this.hideBehavior !== 'click') return;
          if (this._wasOpenOnCapture && this.visible && !eventOriginatedInside(this, e) && !eventOriginatedInside(this._currentTrigger, e)) {
            this.hide();
          }
        };
      }
    }, {
      kind: "method",
      key: "_onMediaQueryListChange",
      value: function _onMediaQueryListChange() {
        if (!this.visible) {
          return;
        }
        this._setPopperPlacement();
      }
    }, {
      kind: "method",
      key: "_isPopperMobile",
      value: function _isPopperMobile() {
        return !this.disableMobileFullWidth && isMobile();
      }
    }, {
      kind: "method",
      key: "_modifyPopperOffset",
      value: function _modifyPopperOffset(offset) {
        if (!this._isPopperMobile()) {
          return;
        }
        offset.x = parseFloat(window.getComputedStyle(document.body).getPropertyValue('--kat-space-05'));
      }
    }, {
      kind: "method",
      key: "_setPopperPlacement",
      value: function _setPopperPlacement() {
        let placement = this.position;
        if (this._isPopperMobile()) {
          placement = 'top';
        } else if (isPageDirectionRightToLeft()) {
          const hash = {
            end: 'start',
            start: 'end',
            left: 'right',
            right: 'left'
          };
          placement = placement.replace(/start|end|right|left/g, matched => hash[matched]);
        }
        this._popper.setPlacement(placement);
      }
    }, {
      kind: "field",
      decorators: [event('show', {
        cancelable: true
      })],
      key: "_show",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('hide', {
        cancelable: true
      })],
      key: "_hide",
      value: void 0
    }, {
      kind: "method",
      key: "_removeAriaControls",
      value: function _removeAriaControls(el) {
        el.removeAttribute('aria-controls');
        el.removeAttribute('aria-expanded');
        el.removeAttribute('aria-describedby');
      }
    }, {
      kind: "method",
      key: "_updateAriaControls",
      value: function _updateAriaControls() {
        const popoverId = this._contentId;
        const control = this._control;
        if (!control) return;
        this._removeAriaControls(control);
        switch (this.katAriaBehavior) {
          case 'interactive':
            control.setAttribute('aria-controls', popoverId);
            control.setAttribute('aria-expanded', !!this.visible);
            break;
          case 'tooltip':
            control.setAttribute('aria-describedby', popoverId);
            break;
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        let role;
        let tabindex;
        let ariaClose = nothing;
        switch (this.katAriaBehavior) {
          case 'tooltip':
            role = 'tooltip';
            break;
          case 'interactive':
            tabindex = '0';
            ariaClose = html` <kat-popover-hide class="aria-close"> <button class="kat-no-style" tabindex="-1" aria-label="Inside popup, click this to close"></button> </kat-popover-hide> `;
            break;
        }
        return html` <div class="announcer kat-visually-hidden" aria-live="polite"></div> <kat-popover-trigger type="${this.triggerType}" position="${this.position}" class="trigger"> <slot name="trigger"></slot> </kat-popover-trigger> <div class="content" part="popover-content" id="${this._contentId}" role="${ifNotNull(role)}" tabindex="${ifNotNull(tabindex)}"> ${ariaClose} <div class="content-wrap"> <slot></slot> </div> <div class="arrow"></div> </div> `;
      }
    }]
  };
}, KatLitElement);
function popperManager(content, arrow, modifyPopperOffset) {
  let inst;
  const hide = () => {
    inst?.destroy();
    inst = null;
  };
  const mobileModifier = {
    name: 'mobileModifier',
    enabled: true,
    phase: 'main',
    requires: ['computeStyles'],
    fn({
      state
    }) {
      modifyPopperOffset(state.modifiersData.popperOffsets);
    }
  };
  const show = el => {
    hide();
    inst = createPopper(el, content, {
      modifiers: [{
        name: 'arrow',
        options: {
          element: arrow,
          padding: 2
        }
      }, {
        name: 'offset',
        options: {
          offset: () => getPopperOffset(arrow)
        }
      }, mobileModifier]
    });
  };
  const setPlacement = placement => {
    inst?.setOptions({
      placement
    });
  };
  return {
    show,
    hide,
    setPlacement
  };
}
export function getPopperOffset(arrow) {
  const arrowWidth = arrow.offsetWidth;
  const borderWidth = window.getComputedStyle(arrow, '::before').getPropertyValue('border-width');
  if (borderWidth && typeof arrowWidth === 'number') {
    const arrowDiagonal = Math.sqrt(2) * arrow.offsetWidth;
    return [0, Math.round(arrowDiagonal / 2) + parseInt(borderWidth, 10)];
  }
  return [0, 9];
}
//# sourceMappingURL=popover.js.map