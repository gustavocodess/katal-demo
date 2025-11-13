import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatCheckbox = createReactWrapper('kat-checkbox', 'KatCheckbox', {
    'constraintLabel': 'constraint-label',
    'katAriaLabel': 'kat-aria-label',
    'katAriaLabelledby': 'kat-aria-labelledby',
}, {
    'onChange': 'change',
});
