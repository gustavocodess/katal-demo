import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, internalProperty, property } from 'lit-element';
import { nothing } from 'lit-html';
import { classMap } from 'lit-html/directives/class-map.js';
import { Keys, KatLitElement, register, event } from '../shared/base';
import { WEBLAB_IDS, VISUAL_REFRESH_CLASSNAME, onBodyWeblabClassChange, offBodyWeblabClassChange } from '../utils/weblab-helpers';
import getString from './strings';
const MAX_FEEDBACK_TEXT_LENGTH = 500;
const EMOJI_STRING_MAP = {
  1: 'very-unsatisfied-option',
  2: 'unsatisfied-option',
  3: 'neutral-option',
  4: 'satisfied-option',
  5: 'very-satisfied-option'
};
const RATING_SCORE = [1, 2, 3, 4, 5];
const RATING_TO_EMOJI_MAP = {
  1: 'sentiment_very_dissatisfied',
  2: 'sentiment_dissatisfied',
  3: 'sentiment_neutral',
  4: 'sentiment_satisfied',
  5: 'sentiment_very_satisfied'
};
export let KatHmd = _decorate([register('kat-hmd')], function (_initialize, _KatLitElement) {
  class KatHmd extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatHmd,
    d: [{
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "visible",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "error",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "warning",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "comment",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "title",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Number
      })],
      key: "rating",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value() {
        return 'en-US';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "state",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "subject",
      value() {
        return '';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "mode",
      value() {
        return 'modal';
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'rating-style'
      })],
      key: "ratingStyle",
      value() {
        return 'emoji';
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_remaining",
      value() {
        return MAX_FEEDBACK_TEXT_LENGTH;
      }
    }, {
      kind: "field",
      decorators: [event('submit')],
      key: "_submit",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('close', true)],
      key: "_close",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('open', true)],
      key: "_open",
      value: void 0
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatHmd.prototype), "connectedCallback", this).call(this);
        onBodyWeblabClassChange(() => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatHmd.prototype), "disconnectedCallback", this).call(this);
        offBodyWeblabClassChange(() => this.requestUpdate());
      }
    }, {
      kind: "method",
      key: "createRenderRoot",
      value: function createRenderRoot() {
        return this;
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProperties) {
        if (changedProperties.has('comment')) {
          this.handleRemaining(this.comment);
        }
      }
    }, {
      kind: "method",
      key: "handleRemaining",
      value: function handleRemaining(value) {
        this._remaining = MAX_FEEDBACK_TEXT_LENGTH - value.length;
      }
    }, {
      kind: "method",
      key: "close",
      value: async function close() {
        this.visible = false;
        await this.updateComplete;
        this._close.emit({
          visible: this.visible
        });
      }
    }, {
      kind: "method",
      key: "open",
      value: async function open() {
        this.visible = true;
        await this.updateComplete;
        this._open.emit({
          visible: this.visible
        });
      }
    }, {
      kind: "method",
      key: "reset",
      value: function reset() {
        this.comment = '';
        this.rating = 0;
        this.subject = '';
        this.state = 'normal';
        this.error = '';
      }
    }, {
      kind: "method",
      key: "succeed",
      value: function succeed() {
        this.state = 'success';
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const renderContent = this.getContent();
        return html` ${this.mode === 'modal' ? html` <kat-modal @open="${this.open}" @close="${this.close}" ?visible="${this.visible}" class="kat-hmd-container"> ${renderContent} </kat-modal> ` : html`<div class="kat-hmd-container">${renderContent}</div>`} `;
      }
    }, {
      kind: "method",
      key: "getContent",
      value: function getContent() {
        const rating = this.rating;
        const classes = {
          'kat-hmd-footer': true,
          'kat-hmd-show': this.state === 'normal',
          'kat-hmd-hide': this.state === 'success' || this.state === 'busy'
        };
        const cancelBtn = html` <kat-button class="katHmdCancelBtn" variant="secondary" label="${getString('cancel-label', null, this.locale)}" @click="${this.cancelBtnClick}"></kat-button> `;
        const submitBtn = html` <kat-button class="katHmdSubmitBtn" label="${getString('submit-label', null, this.locale)}" ?disabled="${rating === 0}" @click="${this.submitBtnClick}"></kat-button> `;
        return html` <div slot="title" class="kat-hmd-title"> ${this.title ? this.title : getString('modal-title', null, this.locale)} </div> <div class="kat-hmd-body kat-spacing-group"> ${this.getKatModalBody(this.state)} </div> <div slot="footer" class="${classMap(classes)}"> ${cancelBtn} ${submitBtn} </div> `;
      }
    }, {
      kind: "method",
      key: "getKatModalBody",
      value: function getKatModalBody(state) {
        const {
          error,
          rating
        } = this;
        if (state === 'success') {
          return html`<p class="khmdSuccess"> ${getString('thanks', null, this.locale)} </p>`;
        }
        if (state === 'busy') {
          return html` <div class="kat-hmd-spinner-container"> <kat-spinner></kat-spinner> </div> `;
        }
        if (state !== 'success' && this.state !== 'busy') {
          const getLabel = html` <kat-label class="kat-satisfaction-rating-label kat-hmd-label-spacing">${getString('rating-prompt', null, this.locale)}</kat-label> `;
          const getText = html` <div class="kat-text-right kat-charcount"> ${this._remaining} ${getString('chars-remaining', null, this.locale)} </div> `;
          const getAlert = error.length ? html` <kat-alert variant="danger" description="${error}"></kat-alert> ` : this.warning?.length ? html` <kat-alert variant="warning" description="${this.warning}"></kat-alert> ` : nothing;
          return html` ${getAlert} <div class="kat-hmd-satisfaction-rating-field kat-hmd-form-item-spacing"> ${getLabel} ${this.getSatisfactionRatingOptions(rating)} </div> <div class="kat-hmd-form-item-spacing">${this.getDropDown()}</div> <div class="kat-hmd-form-item-spacing"> ${this.getTextarea()} <div class="kat-hmd-textarea-metadata content kat-row kat-no-gutters"> <div class="kat-disclaimer"> <span>${getString('popup-prompt', null, this.locale)} <kat-tooltip trigger-icon="info-circle" size="small" label="${getString('disclaimer', null, this.locale)}" position="top"></kat-tooltip> </span> </div> ${getText} </div> </div> `;
        }
      }
    }, {
      kind: "method",
      key: "getTextarea",
      value: function getTextarea() {
        return html` <kat-textarea state="default" maxlength="${MAX_FEEDBACK_TEXT_LENGTH}" value="${this.comment}" label="${getString('comment-prompt', null, this.locale)}" placeholder="${getString('textarea-placeholder', null, this.locale)}" @input="${this.handleTextareaInput}" @change="${this.handleTextareaChange}"></kat-textarea> `;
      }
    }, {
      kind: "method",
      key: "getDropDown",
      value: function getDropDown() {
        const subject = this.subject;
        const options = JSON.stringify([{
          name: getString('subject-suggestion', null, this.locale),
          value: 'suggestion'
        }, {
          name: getString('subject-technical', null, this.locale),
          value: 'issue'
        }, {
          name: getString('subject-compliment', null, this.locale),
          value: 'compliment'
        }, {
          name: getString('subject-other', null, this.locale),
          value: 'other'
        }]);
        return html` <kat-dropdown class="kat-subject-dropdown" label="${getString('subject-prompt', null, this.locale)}" options="${options}" placeholder="${getString('subject-select', null, this.locale)}" value="${subject}" @change="${this.handleDropdownChange}"></kat-dropdown> `;
      }
    }, {
      kind: "method",
      key: "getSatisfactionRatingOptions",
      value: function getSatisfactionRatingOptions(rating) {
        if (this.ratingStyle === 'emoji') {
          return this.getEmojiRating(rating);
        }
        if (this.ratingStyle === 'numerical') {
          return this.getNumRating(rating);
        }
        if (this.ratingStyle === 'stars') {
          return this.getStarRating(rating);
        }
      }
    }, {
      kind: "method",
      key: "getStarRating",
      value: function getStarRating(rating) {
        return html` <ul class="kat-satisfaction-rating kat-hmd-form-item-spacing"> <kat-star-rating class="hmd-rating-item-icon hmd2-star" variant="input" name="starrating" value="${rating}" @change="${this.handleStarRatingChange}"></kat-star-rating> </ul> `;
      }
    }, {
      kind: "method",
      key: "getEmojiRatingIcons",
      value: function getEmojiRatingIcons(rating) {
        if (document.body?.classList.contains(WEBLAB_IDS.group5) || document.body?.classList.contains(VISUAL_REFRESH_CLASSNAME)) {
          return RATING_SCORE.map(num => {
            const classes = {
              'hmd-rating-item-icon': true,
              'hmd3-emoji': true,
              selected: Number(rating) === num
            };
            const key = 'hmd3-emoji-' + num;
            classes[key] = true;
            return html` <li class="${'rating-' + num}"> <a class="${classMap(classes)}" tabindex="0" data-rating="${num}" aria-label="${getString(EMOJI_STRING_MAP[num], null, this.locale)}"> <kat-icon class="hmd-emoji-icon" name="${RATING_TO_EMOJI_MAP[num]}" size="large"></kat-icon> </a> </li> `;
          });
        }
        return RATING_SCORE.map(num => {
          const classes = {
            'hmd-rating-item-icon': true,
            'hmd2-emoji': true,
            selected: Number(rating) === num
          };
          const key = 'hmd2-emoji-' + num;
          classes[key] = true;
          return html` <li class="${'rating-' + num}"> <a class="${classMap(classes)}" tabindex="0" data-rating="${num}" aria-label="${getString(EMOJI_STRING_MAP[num], null, this.locale)}"></a> </li> `;
        });
      }
    }, {
      kind: "method",
      key: "getEmojiRating",
      value: function getEmojiRating(rating) {
        return html` <ul class="kat-satisfaction-rating kat-hmd-form-item-spacing" @click="${this.handleRatingChangeEvents}" @keyup="${this.handleRatingChangeEvents}"> ${this.getEmojiRatingIcons(rating)} </ul> `;
      }
    }, {
      kind: "method",
      key: "getNumRating",
      value: function getNumRating(rating) {
        let ratingContent = [];
        ratingContent = RATING_SCORE.map(num => {
          const classes = {
            'hmd-rating-item-icon': true,
            'hmd2-number-rating': true,
            'hmd2-number': true,
            selected: rating == num
          };
          return html` <li class="${'numrating-' + num}"> <div class="${classMap(classes)}" tabindex="0" data-rating="${num}" aria-label="${getString(EMOJI_STRING_MAP[num], null, this.locale)}"> <span class="hmd2-number-rating" aria-hidden="true">${num}</span> </div> ${num === 1 || num === 3 || num === 5 ? html` <p class="hmd2-number-text" aria-hidden="true"> ${getString(EMOJI_STRING_MAP[num], null, this.locale)} </p> ` : nothing} </li> `;
        });
        return html` <ul @click="${this.handleRatingChangeEvents}" @keyup="${this.handleRatingChangeEvents}" class="kat-satisfaction-rating kat-form-item-spacing"> ${ratingContent} </ul> `;
      }
    }, {
      kind: "method",
      key: "cancelBtnClick",
      value: function cancelBtnClick() {
        this.reset();
        this.close();
      }
    }, {
      kind: "method",
      key: "submitBtnClick",
      value: function submitBtnClick() {
        this._submit.emit({
          rating: this.rating,
          comment: this.comment,
          subject: this.subject
        });
      }
    }, {
      kind: "method",
      key: "handleTextareaChange",
      value: function handleTextareaChange(event) {
        this.comment = event.target.value;
      }
    }, {
      kind: "method",
      key: "handleTextareaInput",
      value: function handleTextareaInput(event) {
        this.handleRemaining(event.target.value);
      }
    }, {
      kind: "method",
      key: "handleDropdownChange",
      value: function handleDropdownChange(event) {
        this.subject = event.target.value;
      }
    }, {
      kind: "method",
      key: "handleStarRatingChange",
      value: function handleStarRatingChange(event) {
        this.rating = event.target.value;
      }
    }, {
      kind: "method",
      key: "handleRatingChangeEvents",
      value: function handleRatingChangeEvents(event) {
        const ratingTarget = event.target.closest('[data-rating]');
        if (!ratingTarget) return;
        if (event.type === 'keyup' && !Keys.Confirm.includes(event.keyCode)) return;
        this.rating = ratingTarget.dataset.rating;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=hmd.js.map