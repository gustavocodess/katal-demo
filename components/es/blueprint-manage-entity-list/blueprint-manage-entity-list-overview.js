import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintManageEntityList } from './';
export let KatBlueprintManageEntityListOverview = _decorate([register(KatBlueprintManageEntityList.slotMapping.overview.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintManageEntityListOverview extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintManageEntityList.slotMapping.overview.name, KatBlueprintManageEntityList.slotMapping.overview.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintManageEntityListOverview,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-manage-entity-list-overview.js.map