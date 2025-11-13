import { KatLitElement } from '../shared/base';
import { KatFileUploadStatus, KatFileUploadView } from './file-upload-defs';
/**
 * @component {kat-file-item} KatalFileItem Private. Used to render an attached file in list mode in KatalFileUpload component.
 * @status hidden
 * @theme flo
 */
export declare class KatFileItem extends KatLitElement {
    /**
     * The name of the file this file item represents
     * @type {string}
     */
    name: string;
    /**
     * Set to true to disable UI interaction with file upload component.
     * This flag has no effect on programmatic interaction.
     * @type {boolean}
     */
    disabled?: boolean;
    /**
     * Indicates the progression percent of the upload process. Valid range 0 - 100.
     * All other values will be treated as indeterminate progress
     */
    percent?: number;
    /**
     * The state of the file this file item represents.
     * One of KatFileUploadState.READY - literal value 'ready', KatFileUploadState.UPLOADING - literal value 'uploading',
     * KatFileUploadState.COMPLETE - literal value 'complete', KatFileUploadState.ERROR - literal value 'error'.
     * Defaults to KatFileUploadState.READY.
     * @enum {value} ready The file is attached and ready to be uploaded.
     * @enum {value} uploading The attached file is currently uploading.
     * @enum {value} complete The attached file is successfully uploaded.
     * @enum {value} error The file upload has failed.
     */
    fileStatus: KatFileUploadStatus;
    /**
     * Rendering mode of the attached file(s) list.
     * @enum {value} list Renders this file as a list item.
     * @enum {value} list-preview Renders this file as a list item with attachment preview.
     * @enum {value} grid Renders this file as a grid tile with attachment preview.
     */
    fileView?: KatFileUploadView;
    /**
     * Fires when user clicks on the trash/X button to remove this attachment.
     */
    private _fileRemoved;
    static get styles(): import("lit-element").CSSResult[];
    private _onFileItemDelete;
    /**
     * Call this at @slotchange on a slot tag
     * @private
     */
    private _childrenChanged;
    private get _fileItemClasses();
    private get _hasProgress();
    private get _statusIcon();
    private get _trashIconName();
    private get _trashButton();
    renderBottomContainer(): import("lit-element").TemplateResult;
    render(): import("lit-element").TemplateResult;
}
