import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatRadiobuttonGroup = createReactWrapper('kat-radiobutton-group', 'KatRadiobuttonGroup', {
    'constraintLabel': 'constraint-label',
    'errorLabel': 'error-label',
}, {
    'onBlur': 'blur',
    'onChange': 'change',
    'onFocus': 'focus',
}, [
    'label',
]);
