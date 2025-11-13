import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatSectionHeader = createReactWrapper('kat-section-header', 'KatSectionHeader', {
    'actionIcon': 'action-icon',
    'actionLabel': 'action-label',
    'statusType': 'status-type',
}, {
    'onAction': 'action',
    'onCollapse': 'collapse',
    'onExpand': 'expand',
});
