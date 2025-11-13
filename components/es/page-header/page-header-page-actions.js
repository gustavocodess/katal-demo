import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatPageHeader } from './';
export let KatPageHeaderPageActions = _decorate([register(KatPageHeader.slotMapping.pageActions.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatPageHeaderPageActions extends _KatLitFilteredElemen {
    constructor() {
      super(KatPageHeader.slotMapping.pageActions.name, KatPageHeader.slotMapping.pageActions.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatPageHeaderPageActions,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=page-header-page-actions.js.map