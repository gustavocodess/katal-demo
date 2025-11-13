import { EventEmitter, KatLitMobileElement } from '../shared/base';
/**
 * @component {kat-dropdown-button} KatalDropdownbutton A dropdown button provides a default primary action to users and offers a set of secondary actions behind a dropdown menu.
 * @example Basic {"variant": "primary", "size": "base", "disabled": false, "responsive": false, "options": [{"label":"Button text","action":"action1"},{"label":"Option 1","action":"action2"},{"label":"Option 2","action":"action3"}]}
 * @example Small {"variant": "primary", "size": "small", "disabled": false, "responsive": false, "options": [{"label":"Small","action":"action1"},{"label":"Option 1","action":"action2"},{"label":"Option 2","action":"action3"}]}
 * @example Disabled {"variant": "primary", "size": "small", "disabled": true, "responsive": false, "options": [{"label":"Disabled","action":"action1"},{"label":"Option 1","action":"action2"},{"label":"Option 2","action":"action3"}]}
 * @example Secondary {"variant": "secondary", "size": "base", "disabled": false, "responsive": false, "options": [{"label":"Secondary","action":"action1"},{"label":"Option 1","action":"action2"},{"label":"Option 2","action":"action3"}]}
 * @status Production
 * @a11y {keyboard}
 * @a11y {contrast}
 * @a11y {sr}
 */
export declare class KatDropdownButton extends KatLitMobileElement {
    static get styles(): import("lit-element").CSSResult[];
    /** Configuration for the buttons shown. The first option displayes as the main button. The rest will be within the dropdown. */
    options: {
        label: string;
        action: string;
        disabled?: boolean;
    }[];
    /** Whether the component is currently showing its dropdown options. */
    expanded?: boolean;
    /** Whether the first option is displayed in the dropdown. */
    singleTarget?: boolean;
    /** Optional label to use when in single-target mode. */
    singleTargetLabel?: string;
    /** Optional icon to use when in single-target mode. Default is more_horiz. */
    singleTargetIcon?: string;
    /**
     * Specifies the visual size of the button.  Defaults to "base"
     * @enum {value} base This is the default button size.
     * @enum {value} small This is a smaller button.
     */
    size: string;
    /** If present, the button is not clickable. */
    disabled?: boolean;
    /**
     * Specifies the type of button to be displayed.  Defaults to primary
     * @enum {value} primary This is the default button type.
     * @enum {value} secondary Some other kind button.
     */
    variant: string;
    /** If present, the button will adjust its appearance on smaller screens. */
    responsive?: boolean;
    /** Fires when a button is clicked with `action` set to the `action` property of the button. */
    _action: EventEmitter<{
        action: string;
    }>;
    /** Fires whenever the dropdown options expand open. */
    _expand: EventEmitter;
    /** Fires whenever the dropdown options are hidden. */
    _collapse: EventEmitter;
    constructor();
    updated(changedProps: any): void;
    render(): import("lit-html").TemplateResult;
    getFirstLabel(): string;
    getFirstAction(): string;
    getToggleLabel(): {};
    getToggleIconName(): string;
    _toggleClickHandler(): void;
    _toggleKeydownHandler(e: any): void;
    _firstOptionClickHandler(evt: any): void;
    _listKeydownHandler(e: any): void;
    _listItemTrapDisabledClickHandler(e: any): void;
    _listItemClickHandler(e: any): void;
    _moveMenuOption(increment: any, optionsElement: any): void;
    setOrUnsetOptionsContainerBottomOffset(): void;
    toggleExpanded(): void;
    triggerAction(element: any): void;
    handleMaskClick(e: MouseEvent): void;
}
