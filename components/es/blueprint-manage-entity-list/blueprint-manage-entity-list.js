import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./blueprint-manage-entity-list.lit.css.js";
export let KatBlueprintManageEntityList = _decorate([register('kat-blueprint-manage-entity-list')], function (_initialize, _KatLitElement) {
  class KatBlueprintManageEntityList extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatBlueprintManageEntityList,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      static: true,
      key: "slotMapping",
      value() {
        return {
          identify: {
            name: 'kat-blueprint-manage-entity-list-identify',
            allowed: []
          },
          overview: {
            name: 'kat-blueprint-manage-entity-list-overview',
            allowed: []
          },
          focus: {
            name: 'kat-blueprint-manage-entity-list-focus',
            allowed: []
          },
          action: {
            name: 'kat-blueprint-manage-entity-list-action',
            allowed: []
          }
        };
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <slot name="${KatBlueprintManageEntityList.slotMapping.identify.name}"></slot> <slot name="${KatBlueprintManageEntityList.slotMapping.overview.name}"></slot> <slot name="${KatBlueprintManageEntityList.slotMapping.focus.name}"></slot> <slot name="${KatBlueprintManageEntityList.slotMapping.action.name}"></slot> <slot></slot> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=blueprint-manage-entity-list.js.map