import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import { KatToast } from './toast';
export class ToastManager {
  constructor() {
    _defineProperty(this, "head", void 0);
    _defineProperty(this, "tail", void 0);
    _defineProperty(this, "toastMap", void 0);
    this.head = null;
    this.tail = null;
    this.toastMap = new Map();
  }
  getToast(id) {
    return this.toastMap.get(id);
  }
  getToasts() {
    const orderedToasts = [];
    let currentToast = this.tail;
    while (currentToast) {
      orderedToasts.push(currentToast);
      currentToast = currentToast.prev;
    }
    return orderedToasts;
  }
  addToast(toast) {
    this.convertIdToString(toast);
    this._appendToTail(toast);
  }
  convertIdToString(toast) {
    if (toast.id !== null && toast.id !== undefined) {
      if (!(typeof toast.id === 'string')) {
        toast.id = String(toast.id);
      }
    }
  }
  _appendToTail(expandingDiv) {
    if (expandingDiv.id && !this.toastMap.get(expandingDiv.id)) {
      this.toastMap.set(expandingDiv.id, expandingDiv);
      if (!this.head) {
        this.head = expandingDiv;
        this.tail = expandingDiv;
      } else {
        expandingDiv.prev = this.tail;
        this.tail.next = expandingDiv;
        this.tail = expandingDiv;
      }
    }
  }
  swapToasts(originalId, replacement) {
    const original = this.toastMap.get(originalId);
    if (original) {
      replacement.prev = original.prev;
      replacement.next = original.next;
      this.head = this.head === original ? replacement : this.head;
      this.tail = this.tail === original ? replacement : this.tail;
      if (original?.prev?.next) {
        original.prev.next = replacement;
      }
      if (original?.next?.prev) {
        original.next.prev = replacement;
      }
      this.toastMap.set(originalId, replacement);
    }
  }
  _createLinkableDiv(clazzName, toastId) {
    const linkable = document.createElement('div');
    linkable.id = toastId + '-filler' + this.getToasts().length;
    linkable.classList.add(clazzName);
    return linkable;
  }
  removeToast(id) {
    const shrinkingToast = this._createLinkableDiv('shrinking-spacer', id);
    this.swapToasts(id, shrinkingToast);
    return new Promise(resolve => {
      requestAnimationFrame(() => {
        shrinkingToast.addEventListener('animationend', event => {
          if (event.animationName === 'shrink') {
            this._removeFiller(id);
            resolve(id);
          }
        }, {
          once: true
        });
      });
    });
  }
  _removeFiller(id) {
    const filler = this.toastMap.get(id);
    if (filler) {
      if (filler === this.head) {
        this.head = filler.next;
      }
      if (filler === this.tail) {
        this.tail = filler.prev;
      }
      if (filler.prev) {
        filler.prev.next = filler.next;
      }
      if (filler.next) {
        filler.next.prev = filler.prev;
      }
      this.toastMap.delete(id);
    }
  }
  hasToast(toast) {
    if (typeof toast === 'string') {
      return toast && toast in this.toastMap;
    }
    if (toast instanceof KatToast) {
      return toast.id && this.toastMap.has(toast.id);
    }
  }
}
//# sourceMappingURL=toast-manager.js.map