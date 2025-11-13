import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./blueprint-workflow.lit.css.js";
export let KatBlueprintWorkflow = _decorate([register('kat-blueprint-workflow')], function (_initialize, _KatLitElement) {
  class KatBlueprintWorkflow extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintWorkflow,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      static: true,
      key: "slotMapping",
      value() {
        return {
          identify: {
            name: 'kat-blueprint-workflow-identify',
            allowed: []
          },
          overview: {
            name: 'kat-blueprint-workflow-overview',
            allowed: []
          },
          focus: {
            name: 'kat-blueprint-workflow-focus',
            allowed: []
          },
          action: {
            name: 'kat-blueprint-workflow-action',
            allowed: []
          }
        };
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <slot name="${KatBlueprintWorkflow.slotMapping.identify.name}"></slot> <slot name="${KatBlueprintWorkflow.slotMapping.overview.name}"></slot> <slot name="${KatBlueprintWorkflow.slotMapping.focus.name}"></slot> <slot name="${KatBlueprintWorkflow.slotMapping.action.name}"></slot> <slot></slot> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=blueprint-workflow.js.map