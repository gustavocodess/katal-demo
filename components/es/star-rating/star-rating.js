import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, svg, property } from 'lit-element';
import { nothing } from 'lit-html';
import { ifDefined } from 'lit-html/directives/if-defined';
import { nextUniqueId } from '../shared/base/unique-id';
import { KatLitElement, Keys, register, event } from '../shared/base';
import { formInputMap } from '../utils/form-input-map';
import { getFirstMatchingParent, rangeMap } from '../shared/utils';
import baseStyles from "../shared/base/base.lit.css.js";
import formItemStyles from "../shared/base/form-item.base.lit.css.js";
import { roundStars } from './star-rating-calculator';
import _styles from "./star-rating.lit.css.js";
import getString from './strings';
const FULL_STAR = 'full';
const HALF_STAR = 'half';
const EMPTY_STAR = 'empty';
const MIN_STARS_VALUE = 1;
const MAX_STARS_VALUE = 10;
const DEFAULT_STARS_VALUE = 5;
const DEFAULT_RATING_VALUE = 0;
export let KatStarRating = _decorate([register('kat-star-rating')], function (_initialize, _KatLitElement) {
  class KatStarRating extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this.uniqueId = this.uniqueId || nextUniqueId();
      this._uniqueGradientId = this.uniqueId;
    }
  }
  return {
    F: KatStarRating,
    d: [{
      kind: "field",
      key: "uniqueId",
      value: void 0
    }, {
      kind: "field",
      key: "_uniqueGradientId",
      value: void 0
    }, {
      kind: "get",
      decorators: [property({
        type: Number
      })],
      key: "value",
      value: function value() {
        return this._value;
      }
    }, {
      kind: "set",
      key: "value",
      value: function value(_value) {
        this._processNumericUpdates(_value, 'value', DEFAULT_RATING_VALUE);
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "label",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "review",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'error-label'
      })],
      key: "errorLabel",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "href",
      value: void 0
    }, {
      kind: "get",
      decorators: [property({
        type: Number
      })],
      key: "stars",
      value: function stars() {
        return this._stars;
      }
    }, {
      kind: "set",
      key: "stars",
      value: function stars(value) {
        this._processNumericUpdates(value, 'stars', DEFAULT_STARS_VALUE, MIN_STARS_VALUE, MAX_STARS_VALUE);
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "field",
      key: "_value",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      key: "_stars",
      value() {
        return 5;
      }
    }, {
      kind: "field",
      decorators: [event('change', true)],
      key: "_change",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, formItemStyles, _styles];
      }
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'input',
        name: component => component.name,
        isNeeded: component => !!component.name,
        setup: (component, input) => component.setupFormInput(input)
      }])],
      key: "updated",
      value: function updated(changedProps) {
        _get(_getPrototypeOf(KatStarRating.prototype), "updated", this).call(this, changedProps);
        if (changedProps.has('variant') && this.variant === 'input') {
          const input = this.shadowRoot.querySelector(`input[value="${this.value}"]`);
          if (input !== null) {
            input.checked = true;
          }
        }
      }
    }, {
      kind: "method",
      key: "setupFormInput",
      value: function setupFormInput(input) {
        input.setAttribute('part', 'star-rating-input-hidden');
        input.value = `${this.value}`;
      }
    }, {
      kind: "method",
      key: "_processNumericUpdates",
      value: function _processNumericUpdates(value, prop, defaultValue, floor, ceiling) {
        const privateProp = `_${prop}`;
        const oldValue = this[privateProp];
        let newValue = typeof value === 'number' ? value : parseFloat(value);
        if (isNaN(newValue)) {
          newValue = defaultValue;
        }
        newValue = isNaN(floor) ? newValue : Math.max(floor, newValue);
        newValue = isNaN(ceiling) ? newValue : Math.min(newValue, ceiling);
        this[privateProp] = newValue;
        this.requestUpdate(prop, oldValue);
      }
    }, {
      kind: "method",
      key: "_handleEvent",
      value: async function _handleEvent(event) {
        if (this.variant === 'input') {
          const value = this._getRatingFromStarEvent(event);
          if (value != null && value !== this.value) {
            this.value = value;
            this.shadowRoot.querySelector(`input[value="${value}"]`)?.focus();
            await this.updateComplete;
            this._change.emit({
              value
            });
          }
        }
      }
    }, {
      kind: "method",
      key: "_onClick",
      value: function _onClick(event) {
        this._handleEvent(event);
      }
    }, {
      kind: "method",
      key: "_onKeyPress",
      value: function _onKeyPress(event) {
        if (Keys.Confirm.includes(event.keyCode)) {
          this._handleEvent(event);
        }
      }
    }, {
      kind: "method",
      key: "_starLabelText",
      value: function _starLabelText(numberOfStars) {
        return `${numberOfStars} ${numberOfStars === 1 ? getString('kat-star-rating-star', null, this.locale) : getString('kat-star-rating-stars', null, this.locale)}`;
      }
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this.attachShadow({
          mode: 'open',
          delegatesFocus: true
        });
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const starsElement = this._createStarsElement();
        const review = this.review ? html` <span class="review" part="star-rating-review">${this.review}</span> ` : nothing;
        const label = this.label ? html` <kat-label class="form-label" part="star-rating-label" for="${this.uniqueId}" text="${this.label}"></kat-label> ` : nothing;
        const firstLine = (() => {
          const ariaLabel = this.label ? this.label : this.variant !== 'input' ? this._starLabelText(this.value) : undefined;
          const getFirstLine = children => html` <div class="wrapper" aria-label="${ifDefined(ariaLabel)}"> ${children} </div> `;
          const getLink = (children, includeAriaLabel = false) => html` <a part="star-rating-link" class="wrapper link ${!this.review ? 'focus-ring' : ''}" href="${this.href}" aria-label="${ifDefined(includeAriaLabel ? ariaLabel : undefined)}" target="_blank">${children}</a> `;
          if (this.href) {
            if (this.variant === 'input') {
              return getFirstLine([starsElement, getLink(review)]);
            }
            return getLink([starsElement, review], true);
          }
          return getFirstLine([starsElement, review]);
        })();
        const error = this.errorLabel ? html` <div class="metadata"> <kat-label class="label--error" variant="constraint" text="${this.errorLabel}" state="error" for="${this.uniqueId}" part="star-rating-label-error"></kat-label> </div> ` : nothing;
        return html` ${label}${firstLine}${error} `;
      }
    }, {
      kind: "method",
      key: "_createStarsElement",
      value: function _createStarsElement() {
        const numStars = this.stars;
        const [fullStarCount, hasHalfStar] = roundStars(this.value);
        const icons = rangeMap(numStars, i => {
          const starType = i < fullStarCount ? FULL_STAR : hasHalfStar && i === fullStarCount ? HALF_STAR : EMPTY_STAR;
          return this._createStar(starType, i);
        });
        return html` <div class="stars" part="stars" @click="${this._onClick}" @keypress="${this._onKeyPress}"> ${icons} </div> `;
      }
    }, {
      kind: "method",
      key: "_createGradientDefinition",
      value: function _createGradientDefinition() {
        return svg`
      <defs>
        <linearGradient
          x1="50%"
          y1="0%"
          x2="50%"
          y2="100%"
          id="${this._uniqueGradientId}"
        >
          <stop offset="0%" stop-color="#FED007" />
          <stop offset="100%" stop-color="#FEB502" />
        </linearGradient>
      </defs>
    `;
      }
    }, {
      kind: "method",
      key: "_createStar",
      value: function _createStar(type, index) {
        const gradientFill = `url(#${this._uniqueGradientId})`;
        const halfPolygon = svg`
      <polygon
        class="polygon__partial"
        points="12,13.8 8.6,15.7 9.3,11.9 6.6,9.2 10.3,8.7 12,5.3"
        fill="${gradientFill}"
      />
    `;
        const children = [type === EMPTY_STAR ? nothing : this._createGradientDefinition(), svg`
        <g>
          <path
            d="M16,16.6l-0.8-4.5l3.3-3.2L14,8.2l-2-4.1l-2,4.1L5.5,8.9l3.3,3.2L8,16.6l4-2.1L16,16.6z"
            fill="${type === FULL_STAR ? gradientFill : '#FFFFFF'}"
          />
          ${type === HALF_STAR ? halfPolygon : nothing}
        </g>
      `];
        const input = this.variant === 'input' ? html` <input type="radio" value="${index + 1}" class="star-input visually-hidden" data-position="${index + 1}" aria-label="${this._starLabelText(index + 1)}" name="${ifDefined(this.name)}">` : nothing;
        return html` ${input} <div class="star" part="star" data-star-type="${type}" data-position="${index + 1}"> <svg focusable="false" class="star__svg" viewBox="5 4 14 14"> ${children} </svg> </div> `;
      }
    }, {
      kind: "method",
      key: "_getRatingFromStarEvent",
      value: function _getRatingFromStarEvent(evt) {
        const icon = getFirstMatchingParent(evt.target, el => el.dataset?.position, this);
        if (!icon) {
          return null;
        }
        return +icon.dataset.position;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=star-rating.js.map