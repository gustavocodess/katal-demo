/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatButton: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/button").KatButton>, never> & KatButton._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/button").KatButton>>;
export declare namespace KatButton {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/button').KatButton;
    interface _OwnProps {
        /** Specifies whether button should have input focus when the page loads. Only one element in a document can have this attribute. */
        autofocus?: boolean;
        /** If present, the button is not clickable. Does not work on the link variant. */
        disabled?: boolean;
        /** The <form> element to associate the button with (its form owner). The value of this attribute must be the id of a <form> in the same document. */
        form?: string;
        /** The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner. Does nothing if there is no form owner. */
        formaction?: string;
        /** If the button is a submit button (it's inside/associated with a <form> and doesn't have type="button"), specifies how to encode the form data that is submitted. */
        formenctype?: Formenctype;
        /** If the button is a submit button (it's inside/associated with a <form> and doesn't have type="button"), this attribute specifies the HTTP method used to submit the form. */
        formmethod?: Formmethod;
        /** If the button is a submit button, this Boolean attribute specifies that the form is not to be validated when it is submitted. If this attribute is specified, it overrides the novalidate attribute of the button's form owner. */
        formnovalidate?: boolean;
        /** If the button is a submit button, this attribute is a author-defined name or standardized, underscore-prefixed keyword indicating where to display the response from submitting the form. This is the name of, or keyword for, a browsing context (a tab, window, or <iframe>). If this attribute is specified, it overrides the target attribute of the button's form owner. */
        formtarget?: Formtarget;
        /** Contents will be used as the icon of the button. Sets default alignment and margin. */
        icon?: React.ReactNode;
        /** The label used exclusively by screenreaders as a fallback if the regular label is not specified. */
        katAriaLabel?: string;
        /** The text of the button that will be displayed to the user. The default slot can also be used to set the label. */
        label?: string;
        /** Displays a spinning animation to indicate loading state - disables clicks. */
        loading?: boolean;
        /** The name of the button, submitted as a pair with the button’s value as part of the form data. */
        name?: string;
        /** Specifies the visual size of the button. Defaults to "base". */
        size?: Size;
        /** The action a button performs. Defaults to "button". */
        type?: Type;
        /** The value of the button */
        value?: string;
        /** Specifies the type of button to be displayed. Defaults to "primary". */
        variant?: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Formenctype = 
    /** The default if the attribute is not used. */
    'application/x-www-form-urlencoded'
    /** Used to submit <input> elements with their type attributes set to file. */
     | 'multipart/form-data'
    /** Specified as a debugging aid. Shouldn’t be used for real form submission. */
     | 'text/plain';
    type Formmethod = 
    /** The form data appends  to the form's action URL, with a ? as a separator, and the resulting URL is sent to the server. Use this method when the form has no side effects, like search forms. */
    'get'
    /** The data from the form is included in the body of the HTTP request when sent to the server. Use when the form contains information that shouldn’t be public, like login credentials. */
     | 'post';
    type Formtarget = 
    /** Load the response into a new unnamed browsing context — usually a new tab or window, depending on the user’s browser settings. */
    '_blank'
    /** Load the response into the parent browsing context of the current one. If there is no parent, this option behaves the same way as _self. */
     | '_parent'
    /** Load the response into the same browsing context as the current one. This is the default if the attribute is not specified. */
     | '_self'
    /** Load the response into the top-level browsing context (that is, the browsing context that is an ancestor of the current one, and has no parent). If there is no parent, this option behaves the same way as _self. */
     | '_top';
    type Size = 
    /** This is the default button size. */
    'base'
    /** This is a smaller button */
     | 'small';
    type Type = 
    /** Clickable button */
    'button'
    /** Clickable button the clears a form */
     | 'reset'
    /** Clickable button that submits form data */
     | 'submit';
    type Variant = 
    /** Button type indicating danger states/situations */
    'danger'
    /** Looks like a hyperlink but emits the same events as other kat-buttons. */
     | 'link'
    /** This is the default button type. */
     | 'primary'
    /** Button type for a secondary action. */
     | 'secondary'
    /** A lighter alternative button style. */
     | 'tertiary'
    /** Button type indicating warning states/situations */
     | 'warning';
}
