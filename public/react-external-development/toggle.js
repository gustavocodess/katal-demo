import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatToggle = createReactWrapper('kat-toggle', 'KatToggle', {
    'textChecked': 'text-checked',
    'textUnchecked': 'text-unchecked',
    'uniqueId': 'unique-id',
}, {
    'onChange': 'change',
}, [
    'checked',
    'unchecked',
]);
