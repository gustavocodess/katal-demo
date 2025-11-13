import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintManageEntityList } from './';
export let KatBlueprintManageEntityListAction = _decorate([register(KatBlueprintManageEntityList.slotMapping.action.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintManageEntityListAction extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintManageEntityList.slotMapping.action.name, KatBlueprintManageEntityList.slotMapping.action.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintManageEntityListAction,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-manage-entity-list-action.js.map