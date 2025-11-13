import { EventEmitter, KatLitElement } from '../shared/base';
import { KatFileItemUpdateState, KatFileItemUploadState, KatFileUploadState, KatFileUploadVariant, KatFileUploadView } from './file-upload-defs';
/**
 * @component {kat-file-upload} KatalFileUpload The File Upload component allows our users to upload a single or multiple files, with options for auto-upload and file preview. It can be used in forms or as a standalone component. Files may be added by clicking a button or dragging and dropping into the target area.
 * @guideline Do Provide clear and flexible file requirements. Overly restrictive requirements for file format and file size are frustrating for users.
 * @guideline Do Provide meaningful error messages, and allow users to attempt to fix failed uploads.
 * @guideline Do Use consistent language - users "upload" files when they are automatically uploaded. Use "select" when the files will not be uploaded until later (e.g., as part of a form).
 * @guideline Do Use “files” (plural) only when the other may select multiple files. Otherwise, use the singular "file".
 * @guideline Dont Avoid using in modals due to space constraints.
 * @guideline Dont Don’t display file previews or thumbnails if it does not help the end-user identify the file contents.
 * @status Production
 * @theme flo
 * @slot label Static slot. Content to be displayed on top of the component. Defaults to empty.
 * @slot hint Static slot. Blurb to display in the component. Defaults to "Drag file here to attach".
 * @slot error Static slot. Blurb to display as error message, when the component is set to error state. Defaults to "File upload was unsuccessful".
 * @slot constraints-message Static slot. Blurb to display as attachment constraints message (E.G. 500KB max). Defaults to empty.
 * @slot file-thumbnail-FILE_NAME Dynamic slot. Use to provide thumbnail content for the attached file that has the name FILE_NAME. Defaults to "insert_drive_file" icon.
 * @slot file-error-summary-FILE_NAME Dynamic slot. Use to provide a custom error summary message for the file’s upload process that has the name FILE_NAME. Defaults to generic "File not uploaded" message. The summary line will be ellipsised if too long.
 * @slot file-error-detail-FILE_NAME Dynamic slot. Use to provide a custom error detail message for the file’s upload process that has the name FILE_NAME. Defaults to generic "File not uploaded" message. The detail will be displayed in a popover.
 * @example SmallListSingle {"variant":"small","file-view":"list"}
 * @example SmallListPreviewSingle {"variant":"small","file-view":"list-preview"}
 * @example SmallGridMultiple {"variant":"small","file-view":"grid","multiple":"true"}
 * @example SmallGrid4ColumnsMultiple {"variant":"small","file-view":"grid", "max-files-per-grid-row":4,"multiple":"true"}
 * @example LargeList {"variant":"large","file-view":"list"}
 * @example LargeListPreview {"variant":"large","file-view":"list-preview"}
 * @example LargeGridMultiple {"variant":"large","file-view":"grid","multiple":"true"}
 * @example LargeGrid6ColumnsMultiple {"variant":"large","file-view":"grid", "max-files-per-grid-row":6,"multiple":"true"}
 * @example SmallListInFormMultiple {"variant":"small","file-view":"list","name":"form-attachment","multiple":"true"}
 * @example RequiredAndChecksMaxSize {"variant":"small","file-view":"list","required":"true","max-size":"512000"}
 * @example RequiredAndAcceptsPNG {"variant":"small","file-view":"list","required":"true","accept":"image/png"}
 * @example SmallListSingleDisabled {"variant":"small","file-view":"list","disabled":"true"}
 * @example SmallListSingleError {"variant":"small","file-view":"list","state":{"details": {"status":"error"}}}
 * @example UsingSlots {"variant":"small","file-view":"list", "content":"
 *    <div slot=\"hint\">This is a hint</div>
 *    <div slot=\"label\">File upload label</div>
 *    <div slot=\"error\">Generic error happened</div>
 *    <div slot=\"constraints-message\">
 *        Format: JPG, PNG, TGA, TIF, GIF<br />500kb max file size
 *    </div>
 * "}
 * @a11y {keyboard}
 * @a11y {contrast}
 * @a11y {sr}
 */
export declare class KatFileUpload extends KatLitElement {
    /**
     * @typedef {Object} KatFileItemUploadState
     * @type {object}
     * @property {KatFileUploadStatus} status Required. The current file status.
     * @property {File} file Required. The file object itself.
     * @property {string} preview Optional. String representing the URL or base64 data of this file preview.
     * @property {string} percent Optional. Number between 0 and 100 indicating the file upload progress.
     * @property {string} errorSummary Optional. The error summary of the upload process if it errored.
     * @property {string} errorDetail Optional. The error detail of the upload process if it errored.
     */
    /**
     * @typedef {Object} KatFileItemUpdateState
     * @type {object}
     * @property {KatFileUploadStatus} status Required. The current file status.
     * @property {string} name Required. The name of the file that's being updated.
     * @property {string} preview Optional. String representing the URL or base64 data of this file preview.
     * @property {string} errorSummary Optional. The error summary of the upload process if it errored.
     * @property {string} errorDetail Optional. The error detail of the upload process if it errored.
     */
    /**
     * @typedef {Object} KatFileUploadState
     * @type {object}
     * @property {KatFileUploadStatus} status Required. The overall file upload status.
     * @property {string} error Optional. The overall error message, if any.
     */
    /**
     * @classprop {enum} katFileUploadStatus @hidden
     * @enum {value} ready File is ready to be uploaded.
     * @enum {value} uploading File is in the process of uploading.
     * @enum {value} complete File upload completed successfully.
     * @enum {value} error File upload had errors.
     * @private
     */
    /**
     * If specified, this is the name assigned to the input that will hold attachment
     * values to be submitted when this file upload is used in a HTML multipart form.
     * @type {string}
     */
    name?: string;
    /**
     * If true, indicates that attaching file is required for the process to continue.
     * Deleting all files triggers an error.
     */
    required?: boolean;
    /**
     * If true, sets the component to accept multiple files.
     */
    multiple?: boolean;
    /**
     * If true, hides the clear-all button.
     */
    hideClearAll?: boolean;
    /**
     * The maximum size in bytes allowed to be attached/uploaded per file. Zero or negative values mean unlimited.
     * @type {number}
     */
    maxSize?: number;
    /**
     * This is the same attribute as per the accept attribute of HTML <input type=file> element.
     * Specifies the types of files to allow for selection from the dialog or drag drop.
     * @type {string}
     */
    accept?: string;
    /**
     * Locale to identify the language used in fixed labels.
     * Use this property/attribute to override the automatic language detection.
     * @type {string}
     */
    locale?: string;
    /**
     * Set to true to disable UI interaction with file upload component.
     * This flag has no effect on programmatic interaction.
     * @type {boolean}
     */
    disabled?: boolean;
    /**
     * Rendering mode of the attached file(s) list.
     * @enum {value} list Renders attached files in a list below the attachment area.
     * @enum {value} list-preview Renders attached files in a list below the attachment area with attachment preview.
     * @enum {value} grid Renders attached files as a grid below the attachment area with larger attachment preview.
     */
    fileView?: KatFileUploadView;
    /**
     * The number of files per grid row when the file-view is set to grid.
     * Valid range is from 2 to 6.
     * Defaults to 3.
     * @type {number}
     */
    maxFilesPerGridRow?: number;
    /**
     * Rendering mode of the attached file(s) list.
     * @enum {value} small Renders small variant of the drag-drop zone.
     * @enum {value} large Renders large variant of the drag-drop zone.
     */
    variant?: KatFileUploadVariant;
    /**
     * A set-only property to update file upload state as upload process progresses.
     * Has the format {details:{status:KatFileUploadStatus, error:string}}, where KatFileUploadStatus is enum of ready | uploading | complete | error
     */
    state?: {
        fileUploadState: KatFileUploadState;
    };
    /**
     * A set-only property to update individual file(s) when its(their) state(s) change(s).
     * Has the format {items:[{name: string, status: KatFileUploadStatus, preview?: string, errorSummary?: string, errorDetail?: string}]},
     * where KatFileUploadStatus is enum of ready | uploading | complete | error
     */
    fileStates?: {
        fileItemUpdateStates: KatFileItemUpdateState[];
    };
    /**
     * Sets to true if there has been an error in the file uploading process.
     * @private
     */
    private _state;
    /**
     * Property to hold the list of currently attached files.
     * @private
     */
    private _fileItems;
    /**
     * Property to configure modal message when user attempts to delete or replace
     * one or more files.
     * @private
     */
    private _modalConfig?;
    /**
     * Fires when files are selected by the user.
     */
    filesAttached: EventEmitter<{
        files: File[];
    }>;
    /**
     * Fires when files are removed by the user.
     */
    filesRemoved: EventEmitter<{
        files: File[];
    }>;
    /**
     * Fires when files are removed by the user.
     */
    filesReplaced: EventEmitter<{
        oldFiles: File[];
        newFiles: File[];
    }>;
    /**
     * Fires when there is an error in newly attached files. E.G. duplicate file name
     */
    filesAttachedError: EventEmitter<{
        error: string;
        files: KatFileItemUploadState[];
    }>;
    static get styles(): import("lit-element").CSSResult[];
    private _createDataTransfer;
    update(changedProperties: any): void;
    updated(changedProperties: any): void;
    isFormInputNeeded(): boolean;
    setupFormInput(input: HTMLInputElement): void;
    /**
     * Call this at @slotchange on a slot tag
     * @private
     */
    private _childrenChanged;
    private get _plurality();
    private get _uploadFileLabel();
    private get _hintLabel();
    private get _isRequiredViolated();
    private get _isMaxSizeViolated();
    private get _isFileFormatViolated();
    private _isDuplicateNameViolated;
    private get _hasTooLargeFile();
    private _isFileTooLarge;
    private _doesFileViolateFormat;
    private _isButtonAction;
    private _onFileDragOver;
    private _onFileDragOut;
    private __isDragging;
    private _setInputDisabled;
    private _onBrowse;
    private _onAllFilesRemoved;
    private _onFilesRemoved;
    private _onFilesAttached;
    private _onConfirm;
    private _onModalCancel;
    private _onModalConfirm;
    private _analyzeAttachments;
    private _validate;
    private _renderUploadIcon;
    private _renderFileInput;
    private _renderFileUploadArea;
    private _discard;
    private _renderFileView;
    private _renderFileItemImage;
    private _renderFileItem;
    private _renderClearAll;
    private _renderConfirmModal;
    /**
     * Removes a single file from the upload list. Does not trigger a confirmation modal. Does not trigger validation.
     * @param {String} key The name of the file to be cleared.
     * @returns {Promise<boolean>} The result of the clear operation.
     * @katalmethod
     */
    clearFile(key: string): Promise<boolean>;
    /**
     * Clears all files from the upload list. Does not trigger a confirmation modal. Does not trigger validation.
     * @returns {Promise<void>}
     * @katalmethod
     */
    clearAllFiles(): Promise<void>;
    render(): import("lit-element").TemplateResult;
}
