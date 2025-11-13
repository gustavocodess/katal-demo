import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatPanel = createReactWrapper('kat-panel', 'KatPanel', {
    'katAriaLabel': 'kat-aria-label',
}, {
    'onClose': 'close',
    'onOpen': 'open',
}, [
    'header',
]);
