import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatTab = createReactWrapper('kat-tab', 'KatTab', {
    'overflowTabSelected': 'overflow-tab-selected',
    'secondaryLabel': 'secondary-label',
    'tabId': 'tab-id',
    'trendPolarity': 'trend-polarity',
}, {}, [
    'label',
    'status',
]);
