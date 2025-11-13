export declare function loadCSS(url: any, metricsId: any): void;
export declare function loadScript(url: string, metricsId: string): void;
/**
 * Determine the asset loader domain by finding its script tag on the page and
 * extracting it from the src attribute.
 */
export declare function getAssetLoaderDomain(prefix: string): string;
export declare function loadElement(element: HTMLScriptElement | HTMLLinkElement, metricsId: string, onSuccess?: (e: Event) => void): void;
