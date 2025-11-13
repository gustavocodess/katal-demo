import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatCard = createReactWrapper('kat-card', 'KatCard', {
    'noBodyPadding': 'no-body-padding',
}, {}, [
    'title',
    'action',
    'subtitle',
    'footer',
]);
