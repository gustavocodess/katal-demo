declare type DirChangeCallback = (dir: string) => void;
/**
 * Register a callback that will be called whenever html's `dir` attribute
 * changes. Called with the new value of `dir`.
 * @param cb
 */
export declare function onHtmlDirChange(cb: DirChangeCallback): void;
export declare function offHtmlDirChange(cb: DirChangeCallback): void;
export declare function getHtmlDir(): string;
export declare function isPageDirectionRightToLeft(): boolean;
export {};
