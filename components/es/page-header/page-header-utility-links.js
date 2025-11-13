import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatPageHeader } from './';
export let KatPageHeaderUtilityLinks = _decorate([register(KatPageHeader.slotMapping.utilityLinks.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatPageHeaderUtilityLinks extends _KatLitFilteredElemen {
    constructor() {
      super(KatPageHeader.slotMapping.utilityLinks.name, KatPageHeader.slotMapping.utilityLinks.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatPageHeaderUtilityLinks,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=page-header-utility-links.js.map