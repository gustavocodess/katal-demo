import { KatalComponent } from '../shared/base';
/**
 * Subcomponent for the individual steps.
 * For now this is not exposed and devs should use the JSON attribute on the parent component to generate these.
 */
export declare class KatWorkflowtrackerStep extends KatalComponent {
    static get observedAttributes(): string[];
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    /**
     * @classprop {enum} state Show success message instead of form
     * @enum {value} todo Step that has not been completed yet (default)
     * @enum {value} in-progress Step currently being worked on or navigated to
     * @enum {value} complete Completed step
     * @enum {value} error Step that has resulted in an error
     * @required
     */
    get state(): string;
    set state(value: string);
    /**
     * @classprop {string} label Label that describes what the workflow step represents
     */
    get label(): string;
    set label(value: string);
    /**
     * @classprop {string} secondaryLabel Additional information about the workflow step
     */
    get secondaryLabel(): string;
    set secondaryLabel(value: string);
    /**
     * @classprop {boolean} clickable Allows step to be clickable
     */
    get clickable(): boolean;
    set clickable(value: boolean);
    render(): void;
    sanitizeAndAddSoftHyphensToLabel(label: any, num: any): string;
    connectedEvents(): void;
    attributeChangedCallback(): void;
}
