import { Decorator } from './decorators';
export interface FormInputMapConfig {
    /**
     * The form input tag to be created. E.G. input, select, etc. Can be anything really.
     * The created tag will be passed on to `setup` to post-process based on component's
     * business requirements and current state.
     * Required.
     */
    tag: string;
    /**
     * The value of the name attribute of the created form tag.
     * The created tag will be passed on to `setup` to post-process based on component's
     * business requirements and current state.
     * Required.
     */
    name: string | ((component: HTMLElement) => string);
    /**
     * Specify the conditions that indicate a form input is needed.
     * The form input will be created if and only if this resolves to true.
     * Required.
     */
    isNeeded: boolean | ((component: HTMLElement) => boolean);
    /**
     * Function to set up the required parameters and attributes
     * on the form input tag
     * Required.
     */
    setup: (component: HTMLElement, formInput: HTMLElement) => void;
}
/**
 * A decorator that can be placed on `updated` lifecycle method to perform
 * component mapping onto form inputs.
 *
 * @decorator
 * @param formInputMapConfigs The array of configurations to describe what needs to be mapped to form inputs.
 */
export declare const formInputMap: (formInputMapConfigs: FormInputMapConfig[]) => Decorator;
