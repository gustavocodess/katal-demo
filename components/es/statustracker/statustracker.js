import _decorate from "@babel/runtime/helpers/esm/decorate";
import { nothing } from 'lit-html';
import { html, svg, property } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import { rangeMap } from '../shared/utils';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./statustracker.lit.css.js";
const LINE_LENGTH = 20;
const STEP_DOT_RADIUS = 2.5;
const X_OFFSET = 5;
const Y_OFFSET = 5;
const COMPONENT_HEIGHT = 10;
function getClassForStepValue(stepValue) {
  switch (stepValue) {
    case 'complete':
    case 'error':
      return stepValue;
    default:
      return 'todo';
  }
}
export let KatStatustracker = _decorate([register('kat-statustracker')], function (_initialize, _KatLitElement) {
  class KatStatustracker extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatStatustracker,
    d: [{
      kind: "field",
      decorators: [property({
        type: Array
      })],
      key: "steps",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const steps = this.steps || [];
        const numLines = Math.max(steps.length - 1, 0);
        const componentWidth = steps.length ? X_OFFSET + numLines * LINE_LENGTH + X_OFFSET : 0;
        const lines = numLines ? rangeMap(numLines, i => {
          const lineOriginX = X_OFFSET + i * LINE_LENGTH;
          const lineDestinationX = X_OFFSET + (i + 1) * LINE_LENGTH;
          return svg`
            <line
              x1=${lineOriginX}
              y1=${Y_OFFSET}
              x2=${lineDestinationX}
              y2=${Y_OFFSET}
              class="edge ${getClassForStepValue(steps[i + 1])}"
            />
          `;
        }) : nothing;
        const points = steps.map((step, i) => {
          const stepX = X_OFFSET + i * LINE_LENGTH;
          return svg`
        <circle
          cx="${stepX}"
          cy="${Y_OFFSET}"
          r="${STEP_DOT_RADIUS}"
          class="step ${getClassForStepValue(step)}"
        />
      `;
        });
        return html` <svg height="${COMPONENT_HEIGHT}" width="${componentWidth}"> <g>${lines}</g> <g>${points}</g> </svg> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=statustracker.js.map