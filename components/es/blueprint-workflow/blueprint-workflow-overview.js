import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintWorkflow } from './';
export let KatBlueprintWorkflowOverview = _decorate([register(KatBlueprintWorkflow.slotMapping.overview.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintWorkflowOverview extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintWorkflow.slotMapping.overview.name, KatBlueprintWorkflow.slotMapping.overview.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintWorkflowOverview,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-workflow-overview.js.map