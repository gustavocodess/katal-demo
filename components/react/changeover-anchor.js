import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatChangeoverAnchor = createReactWrapper('kat-changeover-anchor', 'KatChangeoverAnchor', {
    'alignX': 'align-x',
    'alignY': 'align-y',
    'dismissDelay': 'dismiss-delay',
}, {
    'onChange': 'change',
    'onHide': 'hide',
    'onShow': 'show',
}, [
    'cta',
]);
