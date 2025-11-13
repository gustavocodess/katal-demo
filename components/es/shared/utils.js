import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import { KatalComponent, KatLitElement } from './base';
const SHADOW_SENTINEL = {};
export function getFirstMatchingParent(start, predicate, stopParent = document) {
  const lookingForShadowRoot = predicate === SHADOW_SENTINEL;
  for (let el = start; el !== stopParent && el; el = el.parentNode) {
    if (el instanceof ShadowRoot) {
      if (lookingForShadowRoot) return el;
      el = el.host;
    }
    if (!lookingForShadowRoot && predicate(el)) {
      return el;
    }
  }
  return null;
}
export function getContainingShadowRoot(el) {
  return getFirstMatchingParent(el, SHADOW_SENTINEL);
}
export function createElement(tagName, attributes = {}, children = []) {
  const ele = document.createElement(tagName);
  for (const a in attributes) {
    if (a === '__text') {
      ele.innerText = attributes[a];
    } else {
      ele.setAttribute(a, attributes[a]);
    }
  }
  children.forEach(c => ele.appendChild(c));
  return ele;
}
export function prependChild(parent, child) {
  if (parent.firstChild) {
    parent.insertBefore(child, parent.firstChild);
  } else {
    parent.appendChild(child);
  }
}
export function rangeMap(steps, cb) {
  const items = [];
  for (let i = 0; i < steps; ++i) {
    items.push(cb(i));
  }
  return items;
}
export function has(obj, prop) {
  return Object.prototype.hasOwnProperty.call(obj, prop);
}
export function getContentOfFirstTextNode(ele) {
  const children = Array.from(ele.childNodes);
  for (let c = 0; c < children.length; c++) {
    const child = children[c];
    if (child.nodeType === child.TEXT_NODE) {
      if (child.textContent.trim() !== '') {
        return child.textContent;
      }
    }
    const result = getContentOfFirstTextNode(child);
    if (result !== null) {
      return result;
    }
  }
  return null;
}
export function getElementByIdThroughShadow(source, id) {
  const global = document.getElementById(id);
  if (global) return global;
  let parent = getContainingShadowRoot(source.parentNode);
  while (parent) {
    const local = parent.getElementById(id);
    if (local) return local;
    parent = getContainingShadowRoot(parent.host);
  }
  return null;
}
export function attemptToFocus(ele) {
  if (!ele) return false;
  try {
    ele.focus();
  } catch (_) {}
  if (document.activeElement === ele) return true;
  if (ele.shadowRoot?.activeElement) return true;
  if (isKatalComponent(ele) && ele.contains(document.activeElement)) {
    return true;
  }
  return false;
}
export function getActiveComponentOrElement(omit) {
  const active = document.activeElement;
  if (!active) return null;
  const comp = getFirstMatchingParent(active, par => {
    if (par === omit) return false;
    if (isKatalComponent(par)) {
      return !par.shadowRoot;
    }
    return false;
  });
  return comp ? comp : active;
}
export function visitChildrenDepthFirst(root, visitor, inReverse = false) {
  const children = Array.from(root.children);
  if (inReverse) {
    children.reverse();
  }
  for (const child of children) {
    if (visitor(child) || visitChildrenDepthFirst(child, visitor, inReverse)) {
      return true;
    }
  }
  return false;
}
export function isKatalComponent(ele) {
  return ele instanceof KatalComponent || ele instanceof KatLitElement;
}
export function hasChildren(el) {
  return el && !!el.children.length;
}
export function firstNonNull(fns) {
  let result;
  fns.some(fn => {
    result = fn();
    return result != null;
  });
  return result;
}
export function eventOriginatedInside(target, e) {
  if (e.composed) {
    return e.composedPath().some(el => el === target);
  }
  return target.contains(e.target);
}
export function eventToPromise(el, event) {
  return new Promise(resolve => {
    el.addEventListener(event, resolve);
  });
}
export class _Emitter {
  constructor() {
    _defineProperty(this, "listeners", new Set());
    _defineProperty(this, "emit", t => {
      for (const subscription of this.listeners.values()) subscription(t);
      return true;
    });
  }
  addListener(listener) {
    this.listeners.add(listener);
  }
  removeListener(listener) {
    this.listeners.delete(listener);
  }
}
export function truncateString(message, max, wordBreak = false) {
  if (message.length <= max) {
    return message;
  }
  const truncated = message.substr(0, max);
  if (wordBreak) {
    return truncated.substr(0, truncated.lastIndexOf('')) + '...';
  }
  return truncated + '...';
}
export function isSafari() {
  return navigator.vendor.includes('Apple');
}
export function isChrome() {
  return navigator.vendor.includes('Google');
}
export function isFirefox() {
  return navigator.vendor === '';
}
//# sourceMappingURL=utils.js.map