import { KatLitElement } from '../shared/base';
/**
 * @component {kat-progress} KatalProgress The progress component shows users visual feedback on the status or progress of an operation, such as a file upload or processing of data. This component replaces the <a href="/components/progressbar/">Progressbar</a> and <a href="/components/spinner/">Spinner</a> components.
 * @guideline Do Use the appropriate type (circular or linear) and size based on the space within your design.
 * @guideline Do Use determinate mode when there is a finite, definable amount of work to be done.
 * @guideline Do Use indeterminate mode when the progress for an activity can not be determined, or is likely to take less than 250ms.
 * @guideline Do Include a label unless it is immediately and obviously clear what is happening from the surrounding context.
 * @guideline Do If some processing must occur before you are able to provide a progress estimate, you may transition between indeterminate and determinate modes.
 * @guideline Do Use a single Progress component as a loader in most cases, regardless of how much content you are loading. Only use multiple Progress components if you are waiting on multiple services or events, and expect a wide variance in response time.
 * @guideline Dont Don't mix linear and circular Progress components.
 * @guideline Dont Don't transition between linear and circular.
 * @guideline Dont Don't use for step-based experiences, such as registration or forms. Use the Workflow Tracker istead.
 * @status Production
 * @theme flo
 * @slot label Contents will be used as the label of the progress.
 * @example LinearSmallDeterminateWorking {"value":50,"size":"small"}
 * @example LinearDeterminateWorking {"value":50}
 * @example LinearLargeDeterminateWorking {"value":50,"size":"large"}
 * @example LinearSmallDeterminateWarning {"value":50,"size":"small","state":"warning"}
 * @example LinearWithLabel {"value":50,"content":"<div slot=\"label\">This is the label</div>"}
 * @example LinearIndeterminateWorking {"indeterminate":true}
 * @example CircularSmallDeterminateWorking {"value":50,"size":"small","type":"circular"}
 * @example CircularDeterminateWorking {"value":50,"type":"circular"}
 * @example CircularLargeDeterminateWorking {"value":50,"size":"large","type":"circular"}
 * @example CircularSmallDeterminateWarning {"value":50,"size":"small","state":"warning","type":"circular"}
 * @example CircularWithLabel {"value":50,"type":"circular","content":"<div slot=\"label\">This is the label</div>"}
 * @example CircularIndeterminateWorking {"indeterminate":true,"type":"circular"}
 * @a11y {keyboard}
 * @a11y {sr}
 * @a11y {contrast}
 */
export declare class KatProgress extends KatLitElement {
    /**
     * The starting value of a determinate progress.
     * Defaults to 0.
     * It is possible and valid that start value is greater than the end value, in which case the progress range is
     * considered reversed. Consider this the case of work remaining rather than work completed.
     * Ignored if progress is indeterminate.
     * @type {number}
     */
    startValue?: number;
    /**
     * The ending value of a determinate progress.
     * Defaults to startValue + 100. Typical use case is that either start and end values are both specified,
     * or they are both left to their defaults, in which case endValue would result to 100.
     * It is possible and valid that end value is lesser than the start value, in which case the progress range is
     * considered reversed. Consider this the case of work remaining rather than work completed.
     * Ignored if progress is indeterminate.
     * @type {number}
     */
    endValue?: number;
    /**
     * The current progression value in-between startValue and endValue.
     * Defaults to startValue.
     * @type {number}
     */
    value?: number;
    /**
     * The type of the progress. Defaults to linear.
     * @enum {value} linear Renders linear (horizontal) progress bar.
     * @enum {value} circular Renders circular (spinner) progress.
     */
    type: 'circular' | 'linear';
    /**
     * The size (the thickness of the line or the radial size of the circular type) of the progress. Defaults to medium.
     * @enum {value} small For circular progress the width/height of the spinner is 20px x 20px,
     *                     for linear progress the thickness of the progress line is 4px.
     * @enum {value} medium For circular progress the width/height of the spinner is 40px x 40px,
     *                      for linear progress the thickness of the progress line is 10px.
     * @enum {value} large For circular progress the width/height of the spinner is 80px x 80px,
     *                     for linear progress the thickness of the progress line is 14px.
     */
    size: 'small' | 'medium' | 'large';
    /**
     * The state of the progress. Defaults to working.
     * @enum {value} working Indicates that the process is in progression. The rendering colors are the default.
     * @enum {value} warning Indicates the process has had some warnings. The rendering colors are that of a warning.
     * @enum {value} error Indicates the process has errored. The rendering colors are that of an error.
     * @enum {value} success Indicates the process has succeeded. The rendering colors are that of a success.
     */
    state: 'working' | 'warning' | 'error' | 'success';
    /**
     * Specifies whether the process is indeterminate and the progress should cycle.
     */
    indeterminate: boolean;
    /**
     * Specifies whether the progress percentage value should be hidden for determinate process.
     */
    hideValue: boolean;
    /**
     * Label read by assistive technology.
     */
    katAriaLabel?: string;
    /**
     * Locale override for katal provided string translations.
     */
    locale?: string;
    static get styles(): import("lit-element").CSSResult[];
    private _svgBox;
    private _getStartValue;
    private _getEndValue;
    private _getValue;
    private get _isRangeReversed();
    private get _cssIndeterminate();
    private get _cssProgression();
    private get _isWorking();
    private get _cssValue();
    private get _cssIcon();
    private get _cssLabel();
    private get _iconName();
    private _childrenChanged;
    private get _size();
    private get _unroundedProgression();
    private get _circularPath();
    private get _circularSVG();
    private get _ariaLabel();
    /**
     * progress.value will return the user specified value
     * progress.progression will return the amount of work done translated within the range of [0..100]
     */
    get progression(): number;
    private _renderLinear;
    private _renderCircular;
    render(): import("lit-element").TemplateResult;
}
