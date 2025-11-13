import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintWorkflow } from './';
export let KatBlueprintWorkflowAction = _decorate([register(KatBlueprintWorkflow.slotMapping.action.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintWorkflowAction extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintWorkflow.slotMapping.action.name, KatBlueprintWorkflow.slotMapping.action.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintWorkflowAction,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-workflow-action.js.map