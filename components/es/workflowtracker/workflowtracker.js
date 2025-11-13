import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { KatalComponent, register } from '../shared/base';
export let KatWorkflowtracker = _decorate([register('kat-workflowtracker')], function (_initialize, _KatalComponent) {
  class KatWorkflowtracker extends _KatalComponent {
    constructor() {
      super(KatWorkflowtracker.observedAttributes);
      _initialize(this);
      this._steps = [];
      this.connectedEvents();
    }
  }
  return {
    F: KatWorkflowtracker,
    d: [{
      kind: "get",
      static: true,
      key: "observedAttributes",
      value: function observedAttributes() {
        return ['steps', 'layout', 'responsive'];
      }
    }, {
      kind: "method",
      key: "initialize",
      value: function initialize() {
        const stepsAttr = this.getAttribute('steps');
        if (stepsAttr) {
          this.steps = stepsAttr;
        }
      }
    }, {
      kind: "method",
      key: "connectedCallback",
      value: function connectedCallback() {
        _get(_getPrototypeOf(KatWorkflowtracker.prototype), "connectedCallback", this).call(this);
        this.initialize();
        this.render();
      }
    }, {
      kind: "get",
      key: "mode",
      value: function mode() {
        return this.getAttribute('mode') || 'linear';
      }
    }, {
      kind: "set",
      key: "mode",
      value: function mode(value) {
        ['linear', 'custom'].includes(value) ? this.setAttribute('mode', value) : this.removeAttribute('mode');
      }
    }, {
      kind: "get",
      key: "layout",
      value: function layout() {
        return this.getAttribute('layout') || 'horizontal';
      }
    }, {
      kind: "set",
      key: "layout",
      value: function layout(value) {
        ['horizontal', 'vertical'].includes(value) ? this.setAttribute('layout', value) : this.removeAttribute('layout');
      }
    }, {
      kind: "get",
      key: "responsive",
      value: function responsive() {
        return this.getBooleanAttribute('responsive');
      }
    }, {
      kind: "set",
      key: "responsive",
      value: function responsive(value) {
        this.setBooleanAttribute('responsive', value);
      }
    }, {
      kind: "get",
      key: "steps",
      value: function steps() {
        return this._steps;
      }
    }, {
      kind: "set",
      key: "steps",
      value: function steps(value) {
        if (Array.isArray(value)) {
          this._steps = value;
          this.render();
        } else if (typeof value === 'string') {
          try {
            this.steps = value === '' ? [] : JSON.parse(value);
          } catch (err) {
            throw new Error('KatalWorkflowtracker - Items must be set as valid JSON - ' + err);
          }
        } else if (!value) {
          this._steps = [];
        } else {
          throw new Error('KatalWorkflowtracker - unrecognized steps format provided.');
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const steps = this.steps;
        const createAndAppendElement = (parent, elementTag) => {
          const element = document.createElement(elementTag);
          parent.appendChild(element);
          return element;
        };
        this.innerHTML = '';
        const stepFragment = document.createDocumentFragment();
        for (let i = 0; i < steps.length; i++) {
          const step = steps[i];
          const element = createAndAppendElement(stepFragment, 'kat-workflowtracker-step');
          element.setAttribute('state', step.state);
          element.setAttribute('label', step.label);
          if (step.secondaryLabel) {
            element.setAttribute('secondary-label', step.secondaryLabel);
          }
          if (step.clickable) {
            element.setAttribute('clickable', step.clickable);
          }
          if (step.id) {
            element.setAttribute('id', step.id);
          }
        }
        this.appendChild(stepFragment);
      }
    }, {
      kind: "method",
      key: "connectedEvents",
      value: function connectedEvents() {
        this.addEventListener('step', function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (this.mode === 'linear') {
            const steps = this.steps;
            const step = steps.filter(item => item.id === e.detail.step)[0];
            const stepIndex = steps.indexOf(step);
            step.clickable = false;
            step.state = 'in-progress';
            for (let i = stepIndex + 1; i < steps.length; i++) {
              steps[i].clickable = false;
              steps[i].state = 'todo';
            }
            this.steps = steps;
          }
          this.dispatchCustomEvent('click', {
            stepId: e.detail.step,
            steps: this.steps
          }, false);
        });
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
//# sourceMappingURL=workflowtracker.js.map