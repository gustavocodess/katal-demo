import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatAlert = createReactWrapper('kat-alert', 'KatAlert', {}, {
    'onDismiss': 'dismiss',
}, [
    'header',
    'cta',
]);
