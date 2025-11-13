import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatToastGroup = createReactWrapper('kat-toast-group', 'KatToastGroup', {}, {
    'onCtaClicked': 'ctaClicked',
    'onToastClosed': 'toastClosed',
    'onToastOpened': 'toastOpened',
});
