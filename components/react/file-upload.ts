import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatFileUpload = createReactWrapper<
  KatFileUpload.Element,
  KatFileUpload.Props
>(
  'kat-file-upload',
  'KatFileUpload',
  {
    'fileStates': 'file-states',
    'fileView': 'file-view',
    'hideClearAll': 'hide-clear-all',
    'maxFilesPerGridRow': 'max-files-per-grid-row',
    'maxSize': 'max-size',
  },
  {
    'onFilesAttached': 'filesAttached',
    'onFilesAttachedError': 'filesAttachedError',
    'onFilesRemoved': 'filesRemoved',
    'onFilesReplaced': 'filesReplaced',
  },
  [
    'label',
    'hint',
    'error',
    'constraints-message',
    'file-thumbnail-FILE_NAME',
    'file-error-summary-FILE_NAME',
    'file-error-detail-FILE_NAME',
  ],
);

export namespace KatFileUpload {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/file-upload').KatFileUpload;

  export interface _OwnProps {
    /** This is the same attribute as per the accept attribute of HTML <input type=file> element. Specifies the types of files to allow for selection from the dialog or drag drop. */
    accept?: string;
    /** Static slot. Blurb to display as attachment constraints message (E.G. 500KB max). Defaults to empty. */
    constraintsMessage?: React.ReactNode;
    /** Set to true to disable UI interaction with file upload component. This flag has no effect on programmatic interaction. */
    disabled?: boolean;
    /** Static slot. Blurb to display as error message, when the component is set to error state. Defaults to "File upload was unsuccessful". */
    error?: React.ReactNode;
    /** Dynamic slot. Use to provide a custom error detail message for the file’s upload process that has the name FILE_NAME. Defaults to generic "File not uploaded" message. The detail will be displayed in a popover. */
    fileErrorDetailFileName?: React.ReactNode;
    /** Dynamic slot. Use to provide a custom error summary message for the file’s upload process that has the name FILE_NAME. Defaults to generic "File not uploaded" message. The summary line will be ellipsised if too long. */
    fileErrorSummaryFileName?: React.ReactNode;
    /** A set-only property to update individual file(s) when its(their) state(s) change(s). Has the format {items:[{name: string, status: KatFileUploadStatus, preview?: string, errorSummary?: string, errorDetail?: string}]}, where KatFileUploadStatus is enum of ready | uploading | complete | error */
    fileStates?: any;
    /** Dynamic slot. Use to provide thumbnail content for the attached file that has the name FILE_NAME. Defaults to "insert_drive_file" icon. */
    fileThumbnailFileName?: React.ReactNode;
    /** Rendering mode of the attached file(s) list. */
    fileView?: FileView;
    /** If true, hides the clear-all button. */
    hideClearAll?: boolean;
    /** Static slot. Blurb to display in the component. Defaults to "Drag file here to attach". */
    hint?: React.ReactNode;
    /** @hidden */
    katFileUploadStatus?: KatFileUploadStatus;
    /** Static slot. Content to be displayed on top of the component. Defaults to empty. */
    label?: React.ReactNode;
    /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
    locale?: string;
    /** The number of files per grid row when the file-view is set to grid. Valid range is from 2 to 6. Defaults to 3. */
    maxFilesPerGridRow?: number;
    /** The maximum size in bytes allowed to be attached/uploaded per file. Zero or negative values mean unlimited. */
    maxSize?: number;
    /** If true, sets the component to accept multiple files. */
    multiple?: boolean;
    /** If specified, this is the name assigned to the input that will hold attachment values to be submitted when this file upload is used in a HTML multipart form. */
    name?: string;
    /** If true, indicates that attaching file is required for the process to continue. Deleting all files triggers an error. */
    required?: boolean;
    /** A set-only property to update file upload state as upload process progresses. Has the format {details:{status:KatFileUploadStatus, error:string}}, where KatFileUploadStatus is enum of ready | uploading | complete | error */
    state?: any;
    /** Rendering mode of the attached file(s) list. */
    variant?: Variant;

    onFilesAttached?: (e: FilesAttachedEvent) => void;
    onFilesAttachedError?: (e: FilesAttachedErrorEvent) => void;
    onFilesRemoved?: (e: FilesRemovedEvent) => void;
    onFilesReplaced?: (e: FilesReplacedEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type FilesAttachedEvent = TypedCustomEvent<Element, { files: File[]; }>;
  export type FilesAttachedErrorEvent = TypedCustomEvent<Element, { error: string; files: KatFileItemUploadState[]; }>;
  export type FilesRemovedEvent = TypedCustomEvent<Element, { files: File[]; }>;
  export type FilesReplacedEvent = TypedCustomEvent<Element, { oldFiles: File[]; newFiles: File[]; }>;

  
  export interface KatFileItemUpdateState {
    /** Required. The current file status. */
    status?: KatFileUploadStatus;
    /** Required. The name of the file that's being updated. */
    name?: string;
    /** Optional. String representing the URL or base64 data of this file preview. */
    preview?: string;
    /** Optional. The error summary of the upload process if it errored. */
    errorSummary?: string;
    /** Optional. The error detail of the upload process if it errored. */
    errorDetail?: string;
  }

  
  export interface KatFileItemUploadState {
    /** Required. The current file status. */
    status?: KatFileUploadStatus;
    /** Required. The file object itself. */
    file?: File;
    /** Optional. String representing the URL or base64 data of this file preview. */
    preview?: string;
    /** Optional. Number between 0 and 100 indicating the file upload progress. */
    percent?: string;
    /** Optional. The error summary of the upload process if it errored. */
    errorSummary?: string;
    /** Optional. The error detail of the upload process if it errored. */
    errorDetail?: string;
  }

  
  export interface KatFileUploadState {
    /** Required. The overall file upload status. */
    status?: KatFileUploadStatus;
    /** Optional. The overall error message, if any. */
    error?: string;
  }

  export type FileView =
    /** Renders attached files as a grid below the attachment area with larger attachment preview. */
    | 'grid'
    /** Renders attached files in a list below the attachment area. */
    | 'list'
    /** Renders attached files in a list below the attachment area with attachment preview. */
    | 'list-preview';

  export type KatFileUploadStatus =
    /** File upload completed successfully. */
    | 'complete'
    /** File upload had errors. */
    | 'error'
    /** File is ready to be uploaded. */
    | 'ready'
    /** File is in the process of uploading. */
    | 'uploading';

  export type Variant =
    /** Renders large variant of the drag-drop zone. */
    | 'large'
    /** Renders small variant of the drag-drop zone. */
    | 'small';
}
