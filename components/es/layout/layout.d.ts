import { KatLitElement } from '../shared/base';
/**
 * @component {kat-layout} KatLayout The layout component provides several pre-built responsive layouts for web apps to standardize and simplify app creation. The layout divides the page into a set of columns that can contain any content.
 * @guideline Do Stack layouts to create more complex page layout.
 * @guideline Do Test your content at all viewport sizes to ensure it responds in an appropriate manner.
 * @guideline Don't Nest layouts inside each other. If need more detailed layout controls, use Katal’s built-in CSS grid.
 * @status Production
 * @theme flo
 * @slot main Main content area is always filled.
 * @slot right Add right column by adding content to the right slot.
 * @slot left Add left column by adding content to the left slot.
 * @example SingleColumn {"content":"<div slot=\"main\">This is the main</div>"}
 * @example TwoColumnLeft {"content":"<div slot=\"main\">This is the main</div> <div slot=\"left\">This is the left</div>"}
 * @example TwoColumnRight {"content":"<div slot=\"main\">This is the main</div> <div slot=\"right\">This is the right</div>"}
 * @example ThreeColumn {"content":"<div slot=\"main\">This is the main</div> <div slot=\"right\">This is the right</div>  <div slot=\"left\">This is the left</div>"}
 */
export declare class KatLayout extends KatLitElement {
    /** Specifies even or weighted. Defaults to false with weighted spacing 25% 50% 25% split. If set to true, the content areas will be split evenly 33% 33% 33%. */
    even?: boolean;
    static get styles(): import("lit-element").CSSResult[];
    render(): import("lit-element").TemplateResult;
}
