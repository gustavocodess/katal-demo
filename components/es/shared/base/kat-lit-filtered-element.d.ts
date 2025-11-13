import { KatLitElement } from './kat-lit-element';
export declare class KatLitFilteredElement extends KatLitElement {
    allowedTags?: string[];
    private _slot;
    private _allowedTags?;
    constructor(slot: string, allowedTags?: string[]);
    connectedCallback(): void;
    createRenderRoot(): Element | ShadowRoot;
    render(): import("lit-html").TemplateResult;
}
