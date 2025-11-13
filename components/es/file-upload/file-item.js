import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property } from 'lit-element';
import { nothing } from 'lit-html';
import { classMap } from 'lit-html/directives/class-map';
import { event, KatLitElement, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { KatFileUploadStatus, KatFileUploadView } from './file-upload-defs';
import _styles from "./file-item.lit.css.js";
export let KatFileItem = _decorate([register('kat-file-item')], function (_initialize, _KatLitElement) {
  class KatFileItem extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatFileItem,
    d: [{
      kind: "field",
      decorators: [property()],
      key: "name",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "disabled",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        type: Number
      })],
      key: "percent",
      value() {
        return -1;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'file-status',
        reflect: true,
        converter: {
          fromAttribute: value => KatFileUploadStatus[value?.toUpperCase()] || KatFileUploadStatus.READY,
          toAttribute: value => value
        },
        type: Object
      })],
      key: "fileStatus",
      value() {
        return KatFileUploadStatus.READY;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'file-view',
        reflect: true,
        converter: {
          fromAttribute: value => KatFileUploadView[value?.toUpperCase().replace('-', '_')] || KatFileUploadView.LIST,
          toAttribute: value => value
        },
        type: Object
      })],
      key: "fileView",
      value() {
        return KatFileUploadView.LIST;
      }
    }, {
      kind: "field",
      decorators: [event('fileRemoved', false)],
      key: "_fileRemoved",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      key: "_onFileItemDelete",
      value() {
        return event => {
          event.preventDefault();
          this._fileRemoved.emit({
            name: this.name
          });
        };
      }
    }, {
      kind: "method",
      key: "_childrenChanged",
      value: function _childrenChanged() {
        this.requestUpdate();
      }
    }, {
      kind: "get",
      key: "_fileItemClasses",
      value: function _fileItemClasses() {
        return {
          itemClasses: {
            error: this.fileStatus === KatFileUploadStatus.ERROR,
            grid: this.fileView === KatFileUploadView.GRID
          },
          iconClasses: {
            error: this.fileStatus === KatFileUploadStatus.ERROR,
            hidden: this.fileStatus === KatFileUploadStatus.READY
          },
          thumbClasses: {
            hidden: this.fileView === KatFileUploadView.LIST
          },
          errorClasses: {
            hidden: this.fileStatus !== KatFileUploadStatus.ERROR
          },
          titleClasses: {
            ['no-icon']: this.fileStatus === KatFileUploadStatus.READY
          }
        };
      }
    }, {
      kind: "get",
      key: "_hasProgress",
      value: function _hasProgress() {
        return !isNaN(this.percent) && this.percent >= 0 && this.percent <= 100;
      }
    }, {
      kind: "get",
      key: "_statusIcon",
      value: function _statusIcon() {
        switch (this.fileStatus) {
          case KatFileUploadStatus.ERROR:
            return html` <kat-icon name="error" size="small"></kat-icon> `;
          case KatFileUploadStatus.UPLOADING:
            return html` <kat-progress type="circular" size="small" ?indeterminate="${!this._hasProgress}" value="${this.percent}"></kat-progress> `;
          case KatFileUploadStatus.COMPLETE:
            return html` <kat-icon name="check_circle" size="small"></kat-icon> `;
          default:
            return nothing;
        }
      }
    }, {
      kind: "get",
      key: "_trashIconName",
      value: function _trashIconName() {
        switch (this.fileStatus) {
          case KatFileUploadStatus.READY:
          case KatFileUploadStatus.UPLOADING:
            return 'close';
          case KatFileUploadStatus.COMPLETE:
          case KatFileUploadStatus.ERROR:
          default:
            return 'trash';
        }
      }
    }, {
      kind: "get",
      key: "_trashButton",
      value: function _trashButton() {
        return html` <button class="file-upload-file-item-trash" @click="${this._onFileItemDelete}"> <kat-icon name="${this._trashIconName}" size="small"></kat-icon> </button> `;
      }
    }, {
      kind: "method",
      key: "renderBottomContainer",
      value: function renderBottomContainer() {
        const {
          iconClasses,
          errorClasses,
          titleClasses
        } = this._fileItemClasses;
        return html` <div class="file-upload-file-item-icon ${classMap(iconClasses)}"> ${this._statusIcon} </div> <div class="file-upload-file-item-title ${classMap(titleClasses)}"> <div class="file-upload-file-item-name">${this.name}</div> <div class="file-upload-file-item-error ${classMap(errorClasses)}"> <kat-popover kat-aria-behavior="tooltip" position="bottom" trigger-type="click"> <div slot="trigger" class="file-upload-file-item-error-summary"> <slot name="error-summary" @slotchange="${this._childrenChanged}"></slot> </div> <div class="file-upload-file-item-error-detail"> <slot name="error-detail" @slotchange="${this._childrenChanged}"></slot> </div> </kat-popover> </div> </div> ${this._trashButton} `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const {
          itemClasses,
          thumbClasses
        } = this._fileItemClasses;
        return html` <div class="file-upload-file-item ${classMap(itemClasses)}"> <div class="file-upload-file-item-thumbnail ${classMap(thumbClasses)}"> <slot name="thumbnail" @slotchange="${this._childrenChanged}"></slot> </div> ${itemClasses.grid ? html` <div class="bottom_grid_container"> ${this.renderBottomContainer()} </div> ` : this.renderBottomContainer()} </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=file-item.js.map