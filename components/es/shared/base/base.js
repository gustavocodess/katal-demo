import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import { has } from '../../shared/utils';
import '../../metrics/register-component-metrics';
import { coerceToBoolean } from './type-utils';
export class KatalComponent extends HTMLElement {
  constructor(_observedAttributes) {
    super();
    this._observedAttributes = _observedAttributes;
    _defineProperty(this, "_propertiesHaveBeenUpgraded", false);
    _defineProperty(this, "_observers", []);
    _defineProperty(this, "_pendingObserverCallbacks", []);
  }
  connectedCallback() {
    window.dispatchEvent(new CustomEvent('katal-component-connected', {
      detail: {
        element: this
      }
    }));
    this.upgradePropertiesToAttributesOnce(this._observedAttributes);
  }
  disconnectedCallback() {
    this._observers.forEach(ob => {
      ob.disconnect();
    });
  }
  normalizeAttributeName(attributeName) {
    const propertyName = attributeName.split('-').map((val, i) => i === 0 ? val : val.charAt(0).toUpperCase() + val.slice(1)).join('');
    return propertyName;
  }
  upgradePropertiesToAttributesOnce(attributeNames) {
    if (this.propertiesHaveBeenUpgraded) {
      return;
    }
    attributeNames.forEach(attributeName => {
      const propertyName = this.normalizeAttributeName(attributeName);
      if (has(this, propertyName)) {
        const value = this[propertyName];
        delete this[propertyName];
        this[propertyName] = value;
      }
    });
    this._propertiesHaveBeenUpgraded = true;
  }
  get propertiesHaveBeenUpgraded() {
    return this._propertiesHaveBeenUpgraded;
  }
  removeOrSetAttribute(attributeName, value) {
    if (value == null) {
      this.removeAttribute(attributeName);
    } else {
      this.setAttribute(attributeName, value);
    }
  }
  getBooleanAttribute(attributeName) {
    return coerceToBoolean(this.getAttribute(attributeName));
  }
  setBooleanAttribute(attributeName, value) {
    value = coerceToBoolean(value);
    if (value) {
      this.setAttribute(attributeName, '');
    } else {
      this.removeAttribute(attributeName);
    }
  }
  getAttributeOrDefault(attributeName, defaultValue) {
    return this.getAttribute(attributeName) || defaultValue;
  }
  dispatchCustomEvent(eventType, detail, bubbles = true) {
    const evt = new CustomEvent(eventType, {
      detail,
      ...(typeof bubbles === 'boolean' ? {
        bubbles
      } : bubbles)
    });
    this.dispatchEvent(evt);
  }
  observeChildren(parentElement, callback) {
    const observer = new MutationObserver(this._observerCalled.bind(this, parentElement, callback));
    observer.observe(parentElement, {
      childList: true
    });
    this._observers.push(observer);
    return observer;
  }
  _observerCalled(parentElement, callback) {
    if (this._pendingObserverCallbacks.length === 0) {
      window.requestAnimationFrame(() => {
        this._pendingObserverCallbacks.forEach(callback => callback.callback());
        this._pendingObserverCallbacks = [];
      });
      this._pendingObserverCallbacks.push({
        parentElement,
        callback
      });
    } else {
      const alreadyHasCallback = this._pendingObserverCallbacks.some(callback => callback.parentElement === parentElement);
      if (!alreadyHasCallback) {
        this._pendingObserverCallbacks.push({
          parentElement,
          callback
        });
      }
    }
  }
}
//# sourceMappingURL=base.js.map