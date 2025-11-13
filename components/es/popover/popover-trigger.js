import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, css, property } from 'lit-element';
import { Keys, KatLitElement, register } from '../shared/base';
import { getFirstMatchingParent } from '../shared/utils';
import { createEventManager } from '../utils/event-utils';
const TRIGGER_TOGGLE = 'toggle';
const TRIGGER_DISPLAY = 'display';
const TRIGGER_HIDE = 'hide';
export let KatPopoverTrigger = _decorate([register('kat-popover-trigger')], function (_initialize, _KatLitElement) {
  class KatPopoverTrigger extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this.observeChildren(() => this.requestUpdate());
      this._eventManager = createEventManager([['focusin', this.onFocusPopover], ['focusout', this.onBlurPopover], ['mousedown', this.onClickPopover], ['keyup', this.onKeyPressPopover], ['mouseenter', this.onHoverPopover], ['mouseleave', this.onHoverOutPopover]]);
    }
  }
  return {
    F: KatPopoverTrigger,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "type",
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
      decorators: [property()],
      key: "for",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return css`:host{display:inline-block}`;
      }
    }, {
      kind: "field",
      key: "_eventManager",
      value: void 0
    }, {
      kind: "field",
      key: "_currentPopover",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_currentControl",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_currentContent",
      value() {
        return null;
      }
    }, {
      kind: "field",
      key: "_popoverFocused",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_persistPopover",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_wasKeyboardInit",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_popoverHovered",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_triggerHovered",
      value() {
        return false;
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.addEventListener('keydown', e => {
          if (Keys.Confirm.includes(e.keyCode)) {
            this._wasKeyboardInit = true;
          }
        }, true);
        this.createTriggerHandle('click', 'click', TRIGGER_TOGGLE, (evt, popover) => {
          if (!this._wasKeyboardInit) return;
          this._wasKeyboardInit = false;
          if (popover.katAriaBehavior === 'interactive') {
            setTimeout(() => {
              popover._content.focus();
            });
          }
        });
        this.createTriggerHandle('focus', 'focusin', TRIGGER_DISPLAY, () => {
          this._popoverFocused = true;
          this._persistPopover = false;
        });
        this.createTriggerHandle('focus', 'focusout', TRIGGER_HIDE, (e, popover) => popover.visible && !this._popoverFocused && !this._persistPopover);
        this.createTriggerHandle('hover', ['mouseenter', 'focusin'], TRIGGER_DISPLAY, () => {
          this._persistPopover = false;
          this._triggerHovered = true;
        });
        this.createTriggerHandle('hover', 'click', TRIGGER_TOGGLE, (e, popover) => {
          if (popover.visible && !this._persistPopover) {
            this.onClickPopover();
            return false;
          }
        });
        ['mouseleave', 'focusout'].forEach(event => {
          this.addEventListener(event, () => {
            this._triggerHovered = false;
            this.hoverOutBehaviour();
          });
        });
      }
    }, {
      kind: "method",
      key: "createTriggerHandle",
      value: function createTriggerHandle(type, eventName, behavior, behaviorHandlingCb) {
        const events = Array.isArray(eventName) ? eventName : [eventName];
        events.forEach(event => {
          this.addEventListener(event, e => {
            if (this.type !== type) return;
            const popover = this.getPopover();
            if (!popover) return;
            if (behaviorHandlingCb && behaviorHandlingCb(e, popover) === false) {
              return;
            }
            if (popover.visible && popover._currentTrigger === this) {
              if (behavior === TRIGGER_HIDE || behavior === TRIGGER_TOGGLE) {
                popover.hide();
                this.updateAriaWhenPopoverToggled();
              }
            } else {
              if (behavior === TRIGGER_DISPLAY || behavior === TRIGGER_TOGGLE) {
                this.displayPopover(popover);
              }
            }
          });
        });
      }
    }, {
      kind: "method",
      key: "getPopover",
      value: function getPopover() {
        if (this.for) {
          const popover = document.getElementById(this.for);
          if (popover?.tagName === 'KAT-POPOVER') {
            return popover;
          }
        }
        return getFirstMatchingParent(this, e => e.tagName === 'KAT-POPOVER');
      }
    }, {
      kind: "method",
      key: "displayPopover",
      value: function displayPopover(popover) {
        popover.show(this);
        Array.from(document.getElementsByTagName('kat-popover')).forEach(other => {
          if (other !== popover) {
            other.hide();
          }
        });
        this.updateAriaWhenPopoverToggled();
        if (this._currentPopover === popover) return;
        const lastContent = this._currentPopover?._content;
        if (lastContent) {
          this._eventManager.off(lastContent);
        }
        this._currentPopover = popover;
        const content = popover._content;
        if (content) {
          this._eventManager.on(content);
        }
      }
    }, {
      kind: "field",
      key: "onHoverPopover",
      value() {
        return () => {
          this._popoverHovered = true;
        };
      }
    }, {
      kind: "field",
      key: "onHoverOutPopover",
      value() {
        return () => {
          this._popoverHovered = false;
          this.hoverOutBehaviour();
        };
      }
    }, {
      kind: "field",
      key: "hoverOutBehaviour",
      value() {
        return () => {
          if (this.type !== 'hover') return;
          if (!this._persistPopover) {
            setTimeout(() => {
              const popover = this.getPopover();
              if (popover?.visible && !this._popoverHovered && !this._popoverFocused && !this._triggerHovered) {
                this._persistPopover = false;
                popover.hide();
                this.updateAriaWhenPopoverToggled();
              }
            }, 200);
          }
        };
      }
    }, {
      kind: "method",
      key: "hideIfNotFocused",
      value: function hideIfNotFocused() {
        if (this.type !== 'focus' && this.type !== 'hover') return;
        this._popoverFocused = false;
        setTimeout(() => {
          if (!this._popoverFocused && !this._persistPopover) {
            const popover = this.getPopover();
            if (popover?.visible) {
              popover.hide();
              this.updateAriaWhenPopoverToggled();
            }
          }
        });
      }
    }, {
      kind: "field",
      key: "onFocusPopover",
      value() {
        return () => {
          this._popoverFocused = true;
        };
      }
    }, {
      kind: "field",
      key: "onBlurPopover",
      value() {
        return () => {
          this.hideIfNotFocused();
        };
      }
    }, {
      kind: "field",
      key: "onClickPopover",
      value() {
        return () => {
          this._persistPopover = true;
        };
      }
    }, {
      kind: "field",
      key: "onKeyPressPopover",
      value() {
        return evt => {
          if (evt.keyCode === Keys.Escape) {
            const popover = this.getPopover();
            if (popover) {
              popover.hide();
              this.updateAriaWhenPopoverToggled();
            }
          }
        };
      }
    }, {
      kind: "method",
      key: "updateAriaAttributes",
      value: function updateAriaAttributes() {
        this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "updateAriaWhenPopoverToggled",
      value: function updateAriaWhenPopoverToggled() {
        const popover = this.getPopover();
        const target = this.children[0];
        if (!popover || !target) return;
        if (popover.katAriaBehavior === 'interactive') {
          target.setAttribute('aria-expanded', popover.visible);
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const slot = html`<slot></slot>`;
        const popover = this.getPopover();
        const control = this.children[0];
        if (!control || !popover || !this.for) {
          return slot;
        }
        if (this._currentControl === control && this._lastBehavior === popover.katAriaBehavior) {
          return slot;
        }
        if (this._currentControl && (this._currentControl !== control || this._lastBehavior !== popover.katAriaBehavior)) {
          this._currentControl.removeAttribute('aria-controls');
          this._currentControl.removeAttribute('aria-expanded');
          this._currentControl.removeAttribute('aria-flowto');
          this._currentControl.removeAttribute('aria-describedby');
        }
        this._lastBehavior = popover.katAriaBehavior;
        this._lastControl = control;
        const popoverId = popover._contentId;
        if (popover.katAriaBehavior === 'interactive') {
          control.setAttribute('aria-controls', popoverId);
          control.setAttribute('aria-expanded', !!popover.visible);
          control.setAttribute('aria-flowto', popoverId);
        } else if (popover.katAriaBehavior === 'tooltip') {
          control.setAttribute('aria-describedby', popoverId);
        }
        return slot;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=popover-trigger.js.map