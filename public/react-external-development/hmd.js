import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatHmd = createReactWrapper('kat-hmd', 'KatHmd', {
    'ratingStyle': 'rating-style',
}, {
    'onClose': 'close',
    'onOpen': 'open',
    'onSubmit': 'submit',
});
