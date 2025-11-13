import _decorate from "@babel/runtime/helpers/esm/decorate";
import { KatLitFilteredElement, register } from '../shared/base';
import { KatPageHeader } from './';
export let KatPageHeaderAlerts = _decorate([register(KatPageHeader.slotMapping.alerts.name)], function (_initialize, _KatLitFilteredElemen) {
  class KatPageHeaderAlerts extends _KatLitFilteredElemen {
    constructor() {
      super(KatPageHeader.slotMapping.alerts.name, KatPageHeader.slotMapping.alerts.allowed);
      _initialize(this);
    }
  }
  return {
    F: KatPageHeaderAlerts,
    d: []
  };
}, KatLitFilteredElement);
//# sourceMappingURL=page-header-alerts.js.map