import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatModal = createReactWrapper('kat-modal', 'KatModal', {
    'noCloseIcon': 'no-close-icon',
    'scrollAll': 'scroll-all',
}, {
    'onClose': 'close',
    'onOpen': 'open',
}, [
    'title',
    'footer',
]);
