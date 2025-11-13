import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatExpander = createReactWrapper('kat-expander', 'KatExpander', {
    'badgeLabel': 'badge-label',
    'badgeType': 'badge-type',
}, {
    'onCollapse': 'collapse',
    'onExpand': 'expand',
}, [
    'label',
    'badge',
    'toggle',
]);
