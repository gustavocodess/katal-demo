import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatKpiBarItem = createReactWrapper('kat-kpi-bar-item', 'KatKpiBarItem', {
    'secondaryLabel': 'secondary-label',
    'showControlIcon': 'show-control-icon',
    'trendPolarity': 'trend-polarity',
}, {
    'onControlClick': 'controlClick',
}, [
    'error',
]);
