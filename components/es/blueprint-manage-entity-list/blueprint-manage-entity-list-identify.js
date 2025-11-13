import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintManageEntityList } from './';
export let KatBlueprintManageEntityListIdentify = _decorate([register(KatBlueprintManageEntityList.slotMapping.identify.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintManageEntityListIdentify extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintManageEntityList.slotMapping.identify.name, KatBlueprintManageEntityList.slotMapping.identify.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintManageEntityListIdentify,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-manage-entity-list-identify.js.map