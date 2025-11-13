import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatTile = createReactWrapper('kat-tile', 'KatTile', {
    'imageHeight': 'image-height',
}, {
    'onClick': 'click',
    'onSelected': 'selected',
});
