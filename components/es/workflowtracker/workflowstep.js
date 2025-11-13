import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, Keys, register } from '../shared/base';
import { WEBLAB_IDS, VISUAL_REFRESH_CLASSNAME, onBodyWeblabClassChange, offBodyWeblabClassChange } from '../utils/weblab-helpers';
export let KatWorkflowtrackerStep = _decorate([register('kat-workflowtracker-step')], function (_initialize, _KatalComponent) {
  class KatWorkflowtrackerStep extends _KatalComponent {
    constructor() {
      super(KatWorkflowtrackerStep.observedAttributes);
      _initialize(this);
      this.connectedEvents();
    }
  }
  return {
    F: KatWorkflowtrackerStep,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['state', 'label', 'secondary-label'];
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatWorkflowtrackerStep.prototype), "connectedCallback", this).call(this);
        this.render();
        onBodyWeblabClassChange(() => this.render());
      }
    }, {
      kind: "method",
      key: "disconnectedCallback",
      value: function disconnectedCallback() {
        _get(_getPrototypeOf(KatWorkflowtrackerStep.prototype), "disconnectedCallback", this).call(this);
        offBodyWeblabClassChange(() => this.render());
      }
    }, {
      kind: "get",
      key: "state",
      value: function state() {
        return this.getAttribute('state') || 'todo';
      }
    }, {
      kind: "set",
      key: "state",
      value: function state(value) {
        this.removeOrSetAttribute('state', value);
      }
    }, {
      kind: "get",
      key: "label",
      value: function label() {
        return this.getAttribute('label') || '';
      }
    }, {
      kind: "set",
      key: "label",
      value: function label(value) {
        this.setAttribute('label', value);
      }
    }, {
      kind: "get",
      key: "secondaryLabel",
      value: function secondaryLabel() {
        return this.getAttribute('secondary-label') || '';
      }
    }, {
      kind: "set",
      key: "secondaryLabel",
      value: function secondaryLabel(value) {
        this.setAttribute('secondary-label', value);
      }
    }, {
      kind: "get",
      key: "clickable",
      value: function clickable() {
        return this.getBooleanAttribute('clickable');
      }
    }, {
      kind: "set",
      key: "clickable",
      value: function clickable(value) {
        this.setBooleanAttribute('clickable', value);
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const createAndAppendElement = (parent, elementTag) => {
          const element = document.createElement(elementTag);
          parent.appendChild(element);
          return element;
        };
        const getStepMarkerIconName = () => {
          if (this.state === 'todo') {
            return 'radio_button_off';
          }
          if (this.state === 'error') {
            return 'danger';
          }
          if (this.state === 'in-progress') {
            return 'radio_button_on';
          }
          if (this.state === 'complete') {
            return 'check_circle';
          }
        };
        const createAndAppendStepMarkerIcon = parent => {
          const icon = document.body?.classList.contains(WEBLAB_IDS.group2) || document.body?.classList.contains(VISUAL_REFRESH_CLASSNAME) ? 'kat-icon' : 'span';
          const stepMarkerElement = createAndAppendElement(parent, icon);
          if (icon === 'kat-icon') {
            stepMarkerElement.setAttribute('name', getStepMarkerIconName());
            stepMarkerElement.setAttribute('size', 'small');
          } else {
            stepMarkerElement.setAttribute('class', 'step-marker-circle');
          }
        };
        this.innerHTML = '';
        this.tabIndex = this.clickable ? 0 : -1;
        const stepMarker = createAndAppendElement(this, 'span');
        stepMarker.setAttribute('class', 'step-marker');
        const stepText = createAndAppendElement(this, 'span');
        stepText.setAttribute('class', 'step-text');
        createAndAppendStepMarkerIcon(stepMarker);
        const stepLabel = createAndAppendElement(stepText, 'span');
        stepLabel.setAttribute('class', 'step-label');
        stepLabel.innerHTML = this.sanitizeAndAddSoftHyphensToLabel(this.label, 5);
        if (this.secondaryLabel) {
          const secondaryStepLabel = createAndAppendElement(stepText, 'span');
          secondaryStepLabel.setAttribute('class', 'secondary-step-label');
          secondaryStepLabel.innerHTML = this.sanitizeAndAddSoftHyphensToLabel(this.secondaryLabel, 5);
        }
      }
    }, {
      kind: "method",
      key: "sanitizeAndAddSoftHyphensToLabel",
      value: function sanitizeAndAddSoftHyphensToLabel(label, num) {
        const cleanDiv = document.createElement('div');
        cleanDiv.innerText = label;
        const sanitizedLabel = cleanDiv.innerHTML;
        return sanitizedLabel.replace(RegExp('(\\w{' + num + '})(\\w)', 'g'), (all, text, char) => text + '&shy;' + char);
      }
    }, {
      kind: "method",
      key: "connectedEvents",
      value: function connectedEvents() {
        const click = e => {
          e.preventDefault();
          e.stopPropagation();
          if (!this.clickable) {
            return;
          }
          this.dispatchCustomEvent('step', {
            step: this.getAttribute('id')
          });
        };
        const keypress = e => {
          if (Keys.Confirm.includes(e.keyCode)) {
            click(e);
          }
        };
        this.addEventListener('click', click);
        this.addEventListener('keydown', keypress);
      }
    }, {
      kind: "method",
      key: "attributeChangedCallback",
      value: function attributeChangedCallback() {
        this.render();
      }
    }]
  };
}, KatalComponent);
//# sourceMappingURL=workflowstep.js.map