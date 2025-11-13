import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintWorkflow } from './';
export let KatBlueprintWorkflowIdentify = _decorate([register(KatBlueprintWorkflow.slotMapping.identify.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintWorkflowIdentify extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintWorkflow.slotMapping.identify.name, KatBlueprintWorkflow.slotMapping.identify.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintWorkflowIdentify,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-workflow-identify.js.map