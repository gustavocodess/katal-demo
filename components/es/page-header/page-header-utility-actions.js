import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatPageHeader } from './';
export let KatPageHeaderUtilityActions = _decorate([register(KatPageHeader.slotMapping.utilityActions.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatPageHeaderUtilityActions extends _KatLitFilteredElemen {
    constructor() {
      super(KatPageHeader.slotMapping.utilityActions.name, KatPageHeader.slotMapping.utilityActions.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatPageHeaderUtilityActions,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=page-header-utility-actions.js.map