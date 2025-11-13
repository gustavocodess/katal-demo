import { KatalComponent } from '../shared/base';
/**
 * @component {kat-workflowtracker} KatalWorkflowtracker The workflow tracker shows a user the number of steps, status, and their current location in a single workflow in which all the steps are required.
 * @guideline Do Use mode="linear" for step-by-step workflows
 * @guideline Do Use mode="custom" to define your own workflow. Custom is intended for workflows that don't have step dependencies.
 * @event click Click event fires when a user clicks on a clickable step. See event.detail.stepId (returns the id of the step clicked) and event.detail.steps for current steps state.
 * @example Simple {"mode":"linear", "steps": [{ "state":"complete", "label":"First Step" },{ "state":"complete", "label":"Second Step" },{ "state":"in-progress", "label":"Third Step" },{ "state":"todo", "label":"Fourth Step" }] }
 * @example Linear {"mode":"linear","steps": [{ "state":"complete", "label":"First Step","clickable":true,"id":"wt-first-step" },{ "state":"complete", "label":"Second Step","clickable":true,"id":"wt-second-step" },{ "state":"error", "label":"Third Step","clickable":false,"id":"wt-third-step" },{ "state":"todo", "label":"Fourth Step","clickable":false,"id":"wt-fourth-step" }] }
 * @example Vertical {"mode": "linear", "layout": "vertical", "steps": [{ "state":"complete", "label":"First Step", "secondaryLabel": "Additional details", "clickable":true,"id":"wt-first-step" },{ "state":"complete", "label":"Second Step","clickable":true,"id":"wt-second-step" },{ "state":"error", "label":"Third Step","clickable":false,"id":"wt-third-step" },{ "state":"todo", "label":"Fourth Step","clickable":false,"id":"wt-fourth-step" }] }
 * @example Responsive {"mode": "linear", "responsive": "true", "steps": [{ "state":"complete", "label":"First Step", "secondaryLabel": "Additional details", "clickable":true,"id":"wt-first-step" },{ "state":"complete", "label":"Second Step","clickable":true,"id":"wt-second-step" },{ "state":"error", "label":"Third Step","clickable":false,"id":"wt-third-step" },{ "state":"todo", "label":"Fourth Step","clickable":false,"id":"wt-fourth-step" }] }
 * @status Production
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatWorkflowtracker extends KatalComponent {
    static get observedAttributes(): string[];
    constructor();
    initialize(): void;
    connectedCallback(): void;
    /**
     * @classprop {enum} mode Set the mode of the workflow
     * @enum {value} linear The workflowtracker will only move forward, going back to a completed step will require the user to revisit previously completed steps
     * @enum {value} custom The workflowtracker will allow custom logic to control the progress
     */
    get mode(): string;
    set mode(value: string);
    /**
     * @classprop {enum} layout Set the orientation of the workflow
     * @enum {value} horizontal (default)
     * @enum {value} vertical
     */
    get layout(): string;
    set layout(value: string);
    /**
     * @classprop {boolean} responsive Setting to true will cause the workflow tracker to collapse on small width screens (720px)
     */
    get responsive(): boolean;
    set responsive(value: boolean);
    /**
     * @classprop {json} steps An array of states to display the linear steps, in desired order. Valid states are "todo", "in-progress", "complete", or "error". Defaults to "todo"
     * @required
     */
    get steps(): any;
    set steps(value: any);
    render(): void;
    connectedEvents(): void;
    attributeChangedCallback(): void;
}
