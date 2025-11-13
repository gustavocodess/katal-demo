import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatBlueprintManageEntityList } from './';
export let KatBlueprintManageEntityListFocus = _decorate([register(KatBlueprintManageEntityList.slotMapping.focus.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatBlueprintManageEntityListFocus extends _KatLitFilteredElemen {
    constructor() {
      super(KatBlueprintManageEntityList.slotMapping.focus.name, KatBlueprintManageEntityList.slotMapping.focus.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintManageEntityListFocus,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=blueprint-manage-entity-list-focus.js.map