import { KatLitElement } from '../shared/base';
/**
 * @component {kat-statustracker} KatalStatustracker Status tracker shows a user their progress through a linear set of steps.<br /> This component is deprecated, use <a href="/components/workflowtracker/">Workflowtracker component</a> instead.
 * @deprecated Use [Workflowtracker|https://katal.corp.amazon.com/#/component/developer/KatalWorkflowtracker]
 * @status Production
 * @guideline Do Use to track progress across a linear set of steps.
 * @guideline Dont Don't use for cases where there is a large, non-linear set of steps.
 * @example HealthyMix {"steps": ["complete", "complete", "error", "complete", "todo"]}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatStatustracker extends KatLitElement {
    /** An array of states to display the linear steps, in desired order. Valid states are "complete", "error", or "todo" */
    steps: ('complete' | 'error' | 'todo')[];
    static get styles(): import("lit-element").CSSResult[];
    render(): import("lit-html").TemplateResult;
}
