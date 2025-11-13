import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintWorkflow } from './';
export let KatBlueprintWorkflowFocus = _decorate([register(KatBlueprintWorkflow.slotMapping.focus.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintWorkflowFocus extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintWorkflow.slotMapping.focus.name, KatBlueprintWorkflow.slotMapping.focus.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintWorkflowFocus,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-workflow-focus.js.map