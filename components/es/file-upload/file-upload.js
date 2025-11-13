import _decorate from "@babel/runtime/helpers/esm/decorate";
import _get from "@babel/runtime/helpers/esm/get";
import _getPrototypeOf from "@babel/runtime/helpers/esm/getPrototypeOf";
import { html, internalProperty, property } from 'lit-element';
import { nothing } from 'lit-html';
import { classMap } from 'lit-html/directives/class-map';
import { ifDefined } from 'lit-html/directives/if-defined';
import { event, KatLitElement, Keys, register } from '../shared/base';
import baseStyles from "../shared/base/base.lit.css.js";
import { checkSlots } from '../shared/slot-utils';
import { isSafari } from '../shared/utils';
import { formInputMap } from '../utils/form-input-map';
import { KatFileUploadStatus, KatFileUploadVariant, KatFileUploadView } from './file-upload-defs';
import getString from './strings';
import _styles from "./file-upload.lit.css.js";
export let KatFileUpload = _decorate([register('kat-file-upload')], function (_initialize, _KatLitElement) {
  class KatFileUpload extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatFileUpload,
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
      key: "required",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Boolean
      })],
      key: "multiple",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'hide-clear-all',
        type: Boolean
      })],
      key: "hideClearAll",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'max-size',
        type: Number
      })],
      key: "maxSize",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "accept",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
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
      decorators: [property({
        attribute: 'max-files-per-grid-row',
        reflect: true,
        converter: {
          fromAttribute: value => Math.max(2, Math.min(parseInt(value), 6)),
          toAttribute: value => value
        },
        type: Number
      })],
      key: "maxFilesPerGridRow",
      value() {
        return 3;
      }
    }, {
      kind: "field",
      decorators: [property({
        reflect: true,
        converter: {
          fromAttribute: value => KatFileUploadVariant[value?.toUpperCase()] || KatFileUploadVariant.SMALL,
          toAttribute: value => value
        },
        type: Object
      })],
      key: "variant",
      value() {
        return KatFileUploadVariant.SMALL;
      }
    }, {
      kind: "field",
      decorators: [property({
        type: Object
      })],
      key: "state",
      value: void 0
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'file-states',
        type: Object
      })],
      key: "fileStates",
      value: void 0
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_state",
      value() {
        return {
          status: KatFileUploadStatus.READY
        };
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_fileItems",
      value() {
        return new Map();
      }
    }, {
      kind: "field",
      decorators: [internalProperty()],
      key: "_modalConfig",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('filesAttached', false)],
      key: "filesAttached",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('filesRemoved', false)],
      key: "filesRemoved",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('filesReplaced', false)],
      key: "filesReplaced",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('filesAttachedError', false)],
      key: "filesAttachedError",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "method",
      key: "_createDataTransfer",
      value: function _createDataTransfer() {
        return new DataTransfer();
      }
    }, {
      kind: "method",
      key: "update",
      value: function update(changedProperties) {
        if (changedProperties.has('state')) {
          this._state = {
            status: KatFileUploadStatus[this.state?.fileUploadState.status.toUpperCase()] ?? KatFileUploadStatus.READY,
            error: this.state?.fileUploadState.error
          };
        }
        if (changedProperties.has('fileStates')) {
          this.fileStates?.fileItemUpdateStates?.forEach(item => {
            const fileItem = this._fileItems.get(item.name);
            if (fileItem) {
              fileItem.status = item.status;
              fileItem.preview = item.preview;
              fileItem.percent = item.percent;
              fileItem.errorDetail = item.errorDetail;
              fileItem.errorSummary = item.errorSummary;
            }
          });
        }
        _get(_getPrototypeOf(KatFileUpload.prototype), "update", this).call(this, changedProperties);
      }
    }, {
      kind: "method",
      decorators: [formInputMap([{
        tag: 'input',
        name: component => component.name,
        isNeeded: component => component.isFormInputNeeded(),
        setup: (component, input) => component.setupFormInput(input)
      }])],
      key: "updated",
      value: function updated(changedProperties) {
        _get(_getPrototypeOf(KatFileUpload.prototype), "updated", this).call(this, changedProperties);
      }
    }, {
      kind: "method",
      key: "isFormInputNeeded",
      value: function isFormInputNeeded() {
        return !(this.disabled || !this.name);
      }
    }, {
      kind: "method",
      key: "setupFormInput",
      value: function setupFormInput(input) {
        try {
          input.setAttribute('type', 'file');
          this.multiple && input.setAttribute('multiple', 'true');
          const dataTransferAPI = this._createDataTransfer();
          this._fileItems.forEach(item => dataTransferAPI.items.add(item.file));
          input.files = dataTransferAPI.files;
        } catch (_) {}
      }
    }, {
      kind: "method",
      key: "_childrenChanged",
      value: function _childrenChanged() {
        this.requestUpdate();
      }
    }, {
      kind: "get",
      key: "_plurality",
      value: function _plurality() {
        return this.multiple ? 's' : '';
      }
    }, {
      kind: "get",
      key: "_uploadFileLabel",
      value: function _uploadFileLabel() {
        return getString(`kat_upload_file${this._plurality}`, null, this.locale);
      }
    }, {
      kind: "get",
      key: "_hintLabel",
      value: function _hintLabel() {
        return getString(`kat_drag_file${this._plurality}_here_to_upload`, null, this.locale);
      }
    }, {
      kind: "get",
      key: "_isRequiredViolated",
      value: function _isRequiredViolated() {
        return this.required && this._fileItems.size < 1;
      }
    }, {
      kind: "get",
      key: "_isMaxSizeViolated",
      value: function _isMaxSizeViolated() {
        return this.maxSize && this.maxSize > 0 && this._hasTooLargeFile;
      }
    }, {
      kind: "get",
      key: "_isFileFormatViolated",
      value: function _isFileFormatViolated() {
        if (!this.accept) {
          return false;
        }
        return [...this._fileItems.values()].some(item => this._doesFileViolateFormat(item.file));
      }
    }, {
      kind: "method",
      key: "_isDuplicateNameViolated",
      value: function _isDuplicateNameViolated(file) {
        return !!this._fileItems.get(file.name);
      }
    }, {
      kind: "get",
      key: "_hasTooLargeFile",
      value: function _hasTooLargeFile() {
        return Array.from(this._fileItems).some(item => item[1].file.size > this.maxSize);
      }
    }, {
      kind: "method",
      key: "_isFileTooLarge",
      value: function _isFileTooLarge(file) {
        return this.maxSize && this.maxSize > 0 && file.size > this.maxSize;
      }
    }, {
      kind: "method",
      key: "_doesFileViolateFormat",
      value: function _doesFileViolateFormat(file) {
        if (!this.accept) {
          return false;
        }
        const allowedFileFormats = this.accept.split(',').map(acceptOption => acceptOption.trim());
        const isFileMIMETypeAccepted = () => {
          const isExactMatch = allowedFileFormats.includes(file.type);
          const isWildcardMatch = allowedFileFormats.includes(`${file.type.split('/').shift()}/*`);
          return isExactMatch || isWildcardMatch;
        };
        const isFileExtensionAccepted = () => {
          const fileExtension = file.name.split('.').pop();
          const fileExtensionWithDot = `.${fileExtension}`;
          return allowedFileFormats.includes(fileExtension) || allowedFileFormats.includes(fileExtensionWithDot);
        };
        return !isFileMIMETypeAccepted() && !isFileExtensionAccepted();
      }
    }, {
      kind: "field",
      key: "_isButtonAction",
      value() {
        return event => !event.keyCode || Keys.Confirm.includes(event.keyCode);
      }
    }, {
      kind: "field",
      key: "_onFileDragOver",
      value() {
        return event => {
          event.preventDefault();
          this.__isDragging = true;
          const overlay = this.shadowRoot.querySelector('.file-upload-input-overlay');
          const selectFile = this.shadowRoot.querySelector('#select-file');
          overlay.classList.add('hover');
          selectFile.classList.add('standby');
        };
      }
    }, {
      kind: "field",
      key: "_onFileDragOut",
      value() {
        return event => {
          event.preventDefault();
          this.__isDragging = false;
          const overlay = this.shadowRoot.querySelector('.file-upload-input-overlay');
          const selectFile = this.shadowRoot.querySelector('#select-file');
          overlay.classList.remove('hover');
          selectFile.classList.remove('standby');
        };
      }
    }, {
      kind: "field",
      key: "__isDragging",
      value() {
        return false;
      }
    }, {
      kind: "field",
      key: "_setInputDisabled",
      value() {
        return (event, disabled) => {
          event.preventDefault();
          event.stopImmediatePropagation();
          const overlay = this.shadowRoot.querySelector('.file-upload-input-overlay');
          if (isSafari() && !this.disabled && !this.__isDragging) {
            overlay.style.pointerEvents = disabled ? 'all' : 'none';
          }
        };
      }
    }, {
      kind: "field",
      key: "_onBrowse",
      value() {
        return event => {
          event.preventDefault();
          if (this._isButtonAction(event)) {
            const input = this.shadowRoot.querySelector('#kat-file-attachment');
            input.click();
          }
        };
      }
    }, {
      kind: "field",
      key: "_onAllFilesRemoved",
      value() {
        return event => {
          event.preventDefault();
          this._onConfirm('delete', Array.from(this._fileItems).map(item => item[1].file));
        };
      }
    }, {
      kind: "field",
      key: "_onFilesRemoved",
      value() {
        return event => {
          event.preventDefault();
          this._onConfirm('delete', Array.from(this._fileItems).filter(item => item[0] === event.detail.name).map(item => item[1].file));
        };
      }
    }, {
      kind: "field",
      key: "_onFilesAttached",
      value() {
        return event => {
          event.preventDefault();
          this._onFileDragOut(event);
          const input = this.shadowRoot.querySelector('#kat-file-attachment');
          const {
            newFiles,
            duplicateFiles
          } = this._analyzeAttachments(Array.from(input.files));
          if (this.multiple) {
            if (newFiles.length > 0) {
              newFiles.forEach(file => this._fileItems.set(file.name, {
                file,
                status: KatFileUploadStatus.READY
              }));
              this._validate();
              this.filesAttached.emit({
                files: newFiles
              });
            }
            if (duplicateFiles.length > 0) {
              this._onConfirm('replace', duplicateFiles);
            }
          } else {
            const allFiles = [...newFiles, ...duplicateFiles];
            if (this._fileItems.size > 0) {
              this._onConfirm('replace', allFiles);
            } else {
              allFiles.forEach(file => this._fileItems.set(file.name, {
                file,
                status: KatFileUploadStatus.READY
              }));
              this._validate();
              this.filesAttached.emit({
                files: allFiles
              });
            }
          }
          input.value = '';
          this.requestUpdate();
        };
      }
    }, {
      kind: "field",
      key: "_onConfirm",
      value() {
        return (action, files) => {
          const count = files.length > 1 ? 'all' : 'this';
          const plural = files.length > 1 ? 's' : '';
          const title_key = `kat_title_${action}_${count}_file${plural}`;
          const message_key = `kat_file${plural}_will_be_${action}d`;
          const action_key = `kat_label_${action}`;
          this._modalConfig = {
            title_key,
            message_key,
            action_key,
            files,
            randomizer: Math.random()
          };
        };
      }
    }, {
      kind: "field",
      key: "_onModalCancel",
      value() {
        return event => {
          event.preventDefault();
          if (this._isButtonAction(event)) {
            this._modalConfig = null;
            this.requestUpdate();
          }
        };
      }
    }, {
      kind: "field",
      key: "_onModalConfirm",
      value() {
        return event => {
          event.preventDefault();
          if (!this._isButtonAction(event)) {
            return;
          }
          const input = this.shadowRoot.querySelector('#kat-file-attachment');
          const fileKeys = this._modalConfig.files.map(file => file.name);
          if (this._modalConfig.action_key === 'kat_label_delete') {
            this._modalConfig.files.forEach(file => this._fileItems.delete(file.name));
            this._validate();
            this.filesRemoved.emit({
              files: this._modalConfig.files
            });
            this._modalConfig.files.length > 1 && (input.value = '');
          } else {
            const oldFiles = Array.from(this._fileItems).filter(item => fileKeys.includes(item[0])).map(item => item[1].file);
            const newFiles = this._modalConfig.files;
            !this.multiple && this._fileItems.clear();
            this._modalConfig.files.forEach(file => this._fileItems.set(file.name, {
              file,
              status: KatFileUploadStatus.READY
            }));
            this._validate();
            this.filesReplaced.emit({
              oldFiles,
              newFiles
            });
          }
          this._onModalCancel(event);
        };
      }
    }, {
      kind: "method",
      key: "_analyzeAttachments",
      value: function _analyzeAttachments(files) {
        const newFiles = [];
        const duplicateFiles = [];
        files.forEach(file => {
          if (this._isDuplicateNameViolated(file)) {
            duplicateFiles.push(file);
          } else {
            newFiles.push(file);
          }
        });
        return {
          newFiles,
          duplicateFiles
        };
      }
    }, {
      kind: "method",
      key: "_validate",
      value: function _validate() {
        let error;
        const badFiles = [];
        const requiredViolated = this._isRequiredViolated;
        const maxSizeViolated = this._isMaxSizeViolated;
        const fileFormatViolated = this._isFileFormatViolated;
        requiredViolated && (error = 'kat_attachment_required');
        fileFormatViolated && (error = error || 'kat_unsupported_file_attached');
        maxSizeViolated && (error = error || 'kat_over_max_size');
        if (fileFormatViolated || maxSizeViolated) {
          const msgUnsupportedFile = getString('kat_unsupported_file_attached', null, this.locale);
          const msgTooBigFile = getString('kat_over_max_size', null, this.locale);
          this._fileItems.forEach(item => {
            const isTooLarge = this._isFileTooLarge(item.file);
            const isViolatedFormat = this._doesFileViolateFormat(item.file);
            if (isViolatedFormat || isTooLarge) {
              const errorSummary = isViolatedFormat ? msgUnsupportedFile : msgTooBigFile;
              const errorDetail = `${isViolatedFormat ? msgUnsupportedFile : ''}\n${isTooLarge ? msgTooBigFile : ''}`;
              item.status = KatFileUploadStatus.ERROR;
              item.errorSummary = errorSummary;
              item.errorDetail = errorDetail;
              badFiles.push(item);
            }
          });
        }
        if (error) {
          this._state = {
            status: KatFileUploadStatus.ERROR,
            error: getString(error, null, this.locale)
          };
          this.filesAttachedError.emit({
            error,
            files: badFiles
          });
        } else {
          this._state = {
            status: KatFileUploadStatus.READY
          };
        }
      }
    }, {
      kind: "method",
      key: "_renderUploadIcon",
      value: function _renderUploadIcon(variant) {
        const size = this.variant === KatFileUploadVariant.LARGE ? 'large' : 'small';
        return this.variant === variant ? html`<kat-icon part="file-upload-icon" name="file_upload" size="${size}"></kat-icon>` : nothing;
      }
    }, {
      kind: "method",
      key: "_renderFileInput",
      value: function _renderFileInput() {
        if (this.disabled) {
          return nothing;
        }
        return html` <input id="kat-file-attachment" part="file-upload-input" type="file" accept="${ifDefined(this.accept)}" ?multiple="${this.multiple}" @dragover="${this._onFileDragOver}" @dragleave="${this._onFileDragOut}" @change="${this._onFilesAttached}" @mouseenter="${e => this._setInputDisabled(e, true)}" aria-labelledby="select-file" title=""> `;
      }
    }, {
      kind: "method",
      key: "_renderFileUploadArea",
      value: function _renderFileUploadArea() {
        const overlayClasses = {
          large: this.variant === KatFileUploadVariant.LARGE,
          disabled: this.disabled
        };
        const uploadAreaClasses = {
          disabled: this.disabled,
          error: this._state.status === KatFileUploadStatus.ERROR
        };
        return html` <div class="file-upload-area ${classMap(uploadAreaClasses)}"> <div class="file-upload-input"> <div class="file-upload-input-scaler">${this._renderFileInput()}</div> </div> <div class="file-upload-input-overlay ${classMap(overlayClasses)}" @mouseleave="${e => this._setInputDisabled(e, false)}" @dragover="${this._discard}" @dragleave="${this._discard}" @drop="${this._discard}"> ${this._renderUploadIcon(KatFileUploadVariant.LARGE)} <kat-button id="select-file" variant="secondary" size="base" part="file-upload-select-button" ?disabled="${this.disabled}" @click="${this._onBrowse}"><div class="file-upload-button-label"> ${this._renderUploadIcon(KatFileUploadVariant.SMALL)} ${this._uploadFileLabel} </div></kat-button> <div class="file-upload-hint"> <slot name="hint" @slotchange="${this._childrenChanged}"> ${this._hintLabel} </slot> </div> </div> </div> `;
      }
    }, {
      kind: "field",
      key: "_discard",
      value() {
        return e => {
          e.preventDefault();
          e.stopImmediatePropagation();
        };
      }
    }, {
      kind: "method",
      key: "_renderFileView",
      value: function _renderFileView() {
        if (this._fileItems.size < 1) {
          return nothing;
        }
        const fileLayoutClasses = {
          ['two-column']: this.fileView === KatFileUploadView.GRID && this.maxFilesPerGridRow === 2,
          ['four-column']: this.fileView === KatFileUploadView.GRID && this.maxFilesPerGridRow === 4,
          ['five-column']: this.fileView === KatFileUploadView.GRID && this.maxFilesPerGridRow === 5,
          ['six-column']: this.fileView === KatFileUploadView.GRID && this.maxFilesPerGridRow === 6,
          ['file-upload-attachment-container']: true,
          [`file-upload-file-${this.fileView}`]: true
        };
        return html` <div class="${classMap(fileLayoutClasses)}"> ${Array.from(this._fileItems).map(fileItem => this._renderFileItem(fileItem[1]))} </div> `;
      }
    }, {
      kind: "method",
      key: "_renderFileItemImage",
      value: function _renderFileItemImage(src) {
        return src ? html`<img src="${src}">` : html`<kat-icon name="insert_drive_file" size="small"></kat-icon>`;
      }
    }, {
      kind: "method",
      key: "_renderFileItem",
      value: function _renderFileItem(fileItem) {
        const name = fileItem.file.name;
        const preview = this._renderFileItemImage(fileItem.preview);
        const errorSummary = fileItem.errorSummary || getString('kat_file_not_uploaded', null, this.locale);
        const errorDetail = fileItem.errorDetail || getString('kat_file_not_uploaded', null, this.locale);
        return html` <kat-file-item name="${name}" locale="${this.locale}" file-status="${fileItem.status}" percent="${fileItem.percent}" file-view="${this.fileView}" part="attachment-${name}" @fileRemoved="${this._onFilesRemoved}" ?disabled="${this.disabled}"> <slot slot="thumbnail" name="${`file-thumbnail-${name}`}" @slotchange="${this._childrenChanged}">${preview}</slot> <slot slot="error-summary" name="${`file-error-summary-${name}`}" @slotchange="${this._childrenChanged}">${errorSummary}</slot> <slot slot="error-detail" name="${`file-error-detail-${name}`}" @slotchange="${this._childrenChanged}">${errorDetail}</slot> </kat-file-item> `;
      }
    }, {
      kind: "method",
      key: "_renderClearAll",
      value: function _renderClearAll(variant) {
        if (variant !== this.variant || this.hideClearAll) {
          return nothing;
        }
        const disabled = this.disabled || this._fileItems.size === 0;
        const buttonState = {
          disabled,
          large: this.variant === KatFileUploadVariant.LARGE
        };
        return html` <button type="button" class="file-upload-clear-all ${classMap(buttonState)}" ?disabled="${disabled}" @click="${this._onAllFilesRemoved}"> ${getString('kat_clear_all_files', null, this.locale)} </button> `;
      }
    }, {
      kind: "method",
      key: "_renderConfirmModal",
      value: function _renderConfirmModal() {
        if (!this._modalConfig) {
          return nothing;
        }
        let fileNames;
        if (this._modalConfig.message_key === 'kat_file_will_be_replaced' && !this.multiple) {
          fileNames = Array.from(this._fileItems)[0][0];
        } else {
          fileNames = this._modalConfig.files.map(file => file.name).join(', ');
        }
        const title = getString(this._modalConfig.title_key, {
          number: `${this._modalConfig.files.length}`
        }, this.locale);
        const message = getString(this._modalConfig.message_key, {
          file: `${fileNames}`
        }, this.locale);
        const cancel = getString('kat_label_cancel', null, this.locale);
        const confirm = getString(this._modalConfig.action_key, null, this.locale);
        return html` <kat-modal id="kat-file-upload-confirm" @close="${this._onModalCancel}" visible> <span slot="title">${title}</span> <p>${message}</p> <div slot="footer" class="kat-group-horizontal file-upload-modal-buttons"> <kat-button id="kat-file-upload-action-cancel" variant="secondary" @click="${this._onModalCancel}" @keydown="${this._onModalCancel}">${cancel}</kat-button> <kat-button id="kat-file-upload-action-affirm" variant="primary" @click="${this._onModalConfirm}" @keydown="${this._onModalConfirm}">${confirm}</kat-button> </div> </kat-modal> `;
      }
    }, {
      kind: "method",
      key: "clearFile",
      value: async function clearFile(key) {
        const result = this._fileItems.delete(key);
        await this.requestUpdate();
        return result;
      }
    }, {
      kind: "method",
      key: "clearAllFiles",
      value: async function clearAllFiles() {
        this._fileItems.clear();
        await this.requestUpdate();
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        const slots = checkSlots(this);
        const labelCtaClasses = {
          hidden: !slots.label,
          disabled: this.disabled,
          error: this._state.status === KatFileUploadStatus.ERROR
        };
        const constraintsCtaClasses = {
          hidden: !slots['constraints-message'],
          disabled: this.disabled
        };
        const errorCtaClasses = {
          hidden: this._state.status !== KatFileUploadStatus.ERROR
        };
        return html` <div class="file-upload"> <div class="file-upload-label ${classMap(labelCtaClasses)}"> <slot name="label" @slotchange="${this._childrenChanged}"></slot> </div> ${this._renderFileUploadArea()} <div class="file-upload-blurbs-and-clear"> <div class="file-upload-blurbs"> <div class="file-upload-generic-error ${classMap(errorCtaClasses)}"> <slot name="error" @slotchange="${this._childrenChanged}"> ${this._state.error ?? getString('kat_file_upload_unsuccessful', null, this.locale)} </slot> </div> <div class="file-upload-constraints ${classMap(constraintsCtaClasses)}"> <slot name="constraints-message" @slotchange="${this._childrenChanged}"></slot> </div> </div> ${this._renderClearAll(KatFileUploadVariant.LARGE)} </div> ${this._renderClearAll(KatFileUploadVariant.SMALL)} ${this._renderFileView()} </div> ${this._renderConfirmModal()} `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=file-upload.js.map