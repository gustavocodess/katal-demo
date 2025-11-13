import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatSelectionCard = createReactWrapper('kat-selection-card', 'KatSelectionCard', {
    'imageAlt': 'image-alt',
    'imageSrc': 'image-src',
}, {
    'onChange': 'change',
}, [
    'subheader',
    'body',
    'footer',
    'image',
]);
